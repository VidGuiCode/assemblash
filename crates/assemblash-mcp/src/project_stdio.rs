//! Standard input and output for the server of one project.
//!
//! The reader of `rmcp` parses a line and keeps only the last one of two
//! equal names, so each line is checked here before that reader gets it; see
//! [`crate::messages`]. An accepted line goes on byte for byte. A refusal
//! goes out through the same writer as each answer, which writes one message
//! after the other.

use std::pin::Pin;
use std::task::{ready, Context, Poll};

use rmcp::model::{ErrorCode, ErrorData, RequestId};
use rmcp::service::{RoleServer, RxJsonRpcMessage, TxJsonRpcMessage};
use rmcp::transport::async_rw::{AsyncRwTransport, DEFAULT_MAX_LINE_LENGTH};
use rmcp::transport::Transport;
use tokio::io::{AsyncBufRead as _, AsyncRead, AsyncWrite, BufReader, ReadBuf};
use tokio::sync::mpsc;
use tokio::task::JoinSet;

use crate::messages::{self, Holds, Refusal, Text};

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
    refused: mpsc::UnboundedSender<Refusal>,
}

impl<R: AsyncRead + Unpin> Checked<R> {
    fn new(read: R, project: String, refused: mpsc::UnboundedSender<Refusal>) -> Self {
        Self {
            read: BufReader::new(read),
            project,
            line: Vec::new(),
            out: Vec::new(),
            given: 0,
            too_long: false,
            ended: false,
            refused,
        }
    }

    /// Whether the line can go on.
    fn accepts(&self) -> bool {
        let text = self.line.trim_ascii();
        // The reader behind this one permits one byte order mark.
        let text = text.strip_prefix(b"\xef\xbb\xbf").unwrap_or(text);
        if text.is_empty() {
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
        // The other end lives as long as the server.
        let _ = self.refused.send(refusal);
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

/// The transport of `rmcp`, with the check before its reader.
pub(crate) struct ProjectStdio<R: AsyncRead + Unpin, W: AsyncWrite> {
    inner: AsyncRwTransport<RoleServer, Checked<R>, W>,
    refused: mpsc::UnboundedReceiver<Refusal>,
    /// The refusals on their way out.
    sending: JoinSet<()>,
}

impl<R, W> ProjectStdio<R, W>
where
    R: AsyncRead + Send + Unpin,
    W: AsyncWrite + Send + Unpin + 'static,
{
    pub(crate) fn new(read: R, write: W, project: String) -> Self {
        let (send, refused) = mpsc::unbounded_channel();
        Self {
            inner: AsyncRwTransport::new(Checked::new(read, project, send), write),
            refused,
            sending: JoinSet::new(),
        }
    }

    /// A task of its own: `receive` can be stopped at each `await`, and an
    /// answer must not be lost or sent two times.
    fn answer(&mut self, refusal: Refusal) {
        while self.sending.try_join_next().is_some() {}
        eprintln!("assemblash mcp: {}", refusal.reason);
        let Some(id) = refusal.id else {
            return;
        };
        let error = ErrorData::new(
            ErrorCode(i32::try_from(refusal.code).unwrap_or(ErrorCode::INVALID_REQUEST.0)),
            refusal.reason,
            refusal.data,
        );
        let id = serde_json::from_value::<RequestId>(id).ok();
        let sent = self
            .inner
            .send(TxJsonRpcMessage::<RoleServer>::error(error, id));
        self.sending.spawn(async move {
            // A client that is gone needs no answer.
            let _ = sent.await;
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
        self.inner.send(item)
    }

    async fn receive(&mut self) -> Option<RxJsonRpcMessage<RoleServer>> {
        loop {
            let message = tokio::select! {
                Some(refusal) = self.refused.recv() => {
                    self.answer(refusal);
                    continue;
                }
                message = self.inner.receive() => message,
            };
            if message.is_none() {
                // The client can close its end and still read each answer.
                while let Ok(refusal) = self.refused.try_recv() {
                    self.answer(refusal);
                }
                while self.sending.join_next().await.is_some() {}
            }
            return message;
        }
    }

    async fn close(&mut self) -> Result<(), Self::Error> {
        self.inner.close().await
    }
}
