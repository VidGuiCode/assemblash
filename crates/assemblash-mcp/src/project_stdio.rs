//! Standard input and output for the server of one project.
//!
//! The reader of `rmcp` parses a line and keeps only the last one of two
//! equal names, so each line is checked here before that reader gets it; see
//! [`crate::messages`]. An accepted line goes on byte for byte.
//!
//! Each answer goes out through one writer, one complete line after the
//! other. A refusal is written here and not by `rmcp`, which leaves out an id
//! that it cannot use. Then the client could not find its request.

use std::pin::Pin;
use std::sync::Arc;
use std::task::{ready, Context, Poll};

use rmcp::service::{RoleServer, RxJsonRpcMessage, TxJsonRpcMessage};
use rmcp::transport::async_rw::{AsyncRwTransport, DEFAULT_MAX_LINE_LENGTH};
use rmcp::transport::Transport;
use tokio::io::{AsyncBufRead as _, AsyncRead, AsyncWrite, AsyncWriteExt as _, BufReader, ReadBuf};
use tokio::sync::{mpsc, Mutex};
use tokio::task::JoinSet;

use crate::messages::{self, Holds, Text};

/// The bytes of a client without the messages that no tool may get.
pub(crate) struct Checked<R> {
    read: BufReader<R>,
    /// The project of the server.
    project: String,
    /// The line that is not complete yet.
    line: Vec<u8>,
    /// Bytes that the reader behind this one can have, from `given` on.
    out: Vec<u8>,
    given: usize,
    /// In a line that is too long for the reader behind this one. It discards
    /// such a line, so nothing has to check it.
    too_long: bool,
    ended: bool,
    answers: mpsc::UnboundedSender<Vec<u8>>,
}

impl<R: AsyncRead + Unpin> Checked<R> {
    fn new(read: R, project: String, answers: mpsc::UnboundedSender<Vec<u8>>) -> Self {
        Self {
            read: BufReader::new(read),
            project,
            line: Vec::new(),
            out: Vec::new(),
            given: 0,
            too_long: false,
            ended: false,
            answers,
        }
    }

    /// Whether the line can go on.
    fn accepts(&self) -> bool {
        // The reader behind this one permits one byte order mark, and it is
        // the first thing in the line. The other signs before and after a
        // message are the matter of the JSON reader, as they are there.
        let text = self
            .line
            .strip_prefix(b"\xef\xbb\xbf")
            .unwrap_or(&self.line);
        if text.trim_ascii().is_empty() {
            return true;
        }
        let refusal = match messages::read(text) {
            Text::Message(message) => messages::misplaced(&message, Holds::One(&self.project)),
            Text::Refused(refusal) => Some(refusal),
            Text::Unreadable(error) => {
                eprintln!("assemblash mcp: ignored a line that is not JSON: {error}");
                return false;
            }
        };
        let Some(refusal) = refusal else {
            return true;
        };
        eprintln!("assemblash mcp: {}", refusal.reason);
        if let Some(answer) = refusal.answer() {
            // The other end lives as long as the server.
            let _ = self.answers.send(format!("{answer}\n").into_bytes());
        }
        false
    }
}

impl<R: AsyncRead + Unpin> AsyncRead for Checked<R> {
    fn poll_read(
        self: Pin<&mut Self>,
        cx: &mut Context<'_>,
        buffer: &mut ReadBuf<'_>,
    ) -> Poll<std::io::Result<()>> {
        let this = self.get_mut();
        loop {
            if this.given < this.out.len() {
                let rest = &this.out[this.given..];
                let part = rest.len().min(buffer.remaining());
                buffer.put_slice(&rest[..part]);
                this.given += part;
                return Poll::Ready(Ok(()));
            }
            this.out = Vec::new();
            this.given = 0;
            if this.ended {
                return Poll::Ready(Ok(()));
            }
            let available = ready!(Pin::new(&mut this.read).poll_fill_buf(cx))?;
            if available.is_empty() {
                // A last part without a line break stays without one. The
                // reader behind this one drops it.
                this.ended = true;
                this.out = std::mem::take(&mut this.line);
                continue;
            }
            let end = available.iter().position(|byte| *byte == b'\n');
            let part = end.map_or(available.len(), |end| end + 1);
            this.line.extend_from_slice(&available[..part]);
            Pin::new(&mut this.read).consume(part);
            this.too_long |= this.line.len() > DEFAULT_MAX_LINE_LENGTH;
            if this.too_long {
                this.out = std::mem::take(&mut this.line);
                this.too_long = end.is_none();
            } else if end.is_some() {
                if this.accepts() {
                    this.out = std::mem::take(&mut this.line);
                } else {
                    this.line.clear();
                }
            }
        }
    }
}

/// The writer of the reader of `rmcp`. That reader answers a message that is
/// JSON and no request. It writes each answer whole.
struct Answers(mpsc::UnboundedSender<Vec<u8>>);

impl AsyncWrite for Answers {
    fn poll_write(
        self: Pin<&mut Self>,
        _: &mut Context<'_>,
        line: &[u8],
    ) -> Poll<std::io::Result<usize>> {
        // The other end lives as long as the server.
        let _ = self.0.send(line.to_vec());
        Poll::Ready(Ok(line.len()))
    }

    fn poll_flush(self: Pin<&mut Self>, _: &mut Context<'_>) -> Poll<std::io::Result<()>> {
        Poll::Ready(Ok(()))
    }

    fn poll_shutdown(self: Pin<&mut Self>, _: &mut Context<'_>) -> Poll<std::io::Result<()>> {
        Poll::Ready(Ok(()))
    }
}

/// Writes one line, and no other line can come between its parts. There is no
/// writer when the transport is closed.
async fn write_line<W: AsyncWrite + Unpin>(
    writer: &Mutex<Option<W>>,
    line: &[u8],
) -> std::io::Result<()> {
    let mut writer = writer.lock().await;
    let Some(writer) = writer.as_mut() else {
        return Err(std::io::ErrorKind::NotConnected.into());
    };
    writer.write_all(line).await?;
    writer.flush().await
}

/// The transport of `rmcp`, with the check before its reader and one writer
/// for all answers.
pub(crate) struct ProjectStdio<R: AsyncRead + Unpin, W> {
    reader: AsyncRwTransport<RoleServer, Checked<R>, Answers>,
    writer: Arc<Mutex<Option<W>>>,
    /// The lines that are no answer of the server: refusals.
    answers: mpsc::UnboundedReceiver<Vec<u8>>,
    /// These lines on their way out.
    sending: JoinSet<()>,
}

impl<R, W> ProjectStdio<R, W>
where
    R: AsyncRead + Send + Unpin,
    W: AsyncWrite + Send + Unpin + 'static,
{
    pub(crate) fn new(read: R, write: W, project: String) -> Self {
        let (send, answers) = mpsc::unbounded_channel();
        let checked = Checked::new(read, project, send.clone());
        Self {
            reader: AsyncRwTransport::new(checked, Answers(send)),
            writer: Arc::new(Mutex::new(Some(write))),
            answers,
            sending: JoinSet::new(),
        }
    }

    /// A task of its own: `receive` can be stopped at each `await`, and an
    /// answer must not be lost or sent two times.
    fn answer(&mut self, line: Vec<u8>) {
        while self.sending.try_join_next().is_some() {}
        let writer = self.writer.clone();
        self.sending.spawn(async move {
            // A client that is gone needs no answer.
            let _ = write_line(&writer, &line).await;
        });
    }
}

impl<R, W> Transport<RoleServer> for ProjectStdio<R, W>
where
    R: AsyncRead + Send + Unpin,
    W: AsyncWrite + Send + Unpin + 'static,
{
    type Error = std::io::Error;

    fn send(
        &mut self,
        item: TxJsonRpcMessage<RoleServer>,
    ) -> impl std::future::Future<Output = Result<(), Self::Error>> + Send + 'static {
        let writer = self.writer.clone();
        async move {
            let mut line = serde_json::to_vec(&item)?;
            line.push(b'\n');
            write_line(&writer, &line).await
        }
    }

    async fn receive(&mut self) -> Option<RxJsonRpcMessage<RoleServer>> {
        loop {
            let message = tokio::select! {
                Some(line) = self.answers.recv() => {
                    self.answer(line);
                    continue;
                }
                message = self.reader.receive() => message,
            };
            if message.is_none() {
                // The client can close its end and still read each answer.
                while let Ok(line) = self.answers.try_recv() {
                    self.answer(line);
                }
                while self.sending.join_next().await.is_some() {}
            }
            return message;
        }
    }

    async fn close(&mut self) -> Result<(), Self::Error> {
        drop(self.writer.lock().await.take());
        self.reader.close().await
    }
}
