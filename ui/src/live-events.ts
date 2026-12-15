import type { ServerEvent } from "../../schema/event.js";

export interface LiveCallbacks {
  receive(event: ServerEvent): void;
  polling(enabled: boolean): void;
  poll(): void;
}

/** The browser owns the cursor and sends Last-Event-ID on a reconnect.
 * HTTP refusals close EventSource permanently. In that case a new instance
 * starts with a snapshot. A transport interruption keeps native replay. */
export function listenToEvents(callbacks: LiveCallbacks): () => void {
  let source: EventSource | null = null;
  let retry: number | undefined;
  let poll: number | undefined;
  let stable: number | undefined;
  let failures = 0;
  let stopped = false;

  function connected(): void {
    window.clearTimeout(stable);
    failures = 0;
    if (poll !== undefined) {
      window.clearInterval(poll);
      poll = undefined;
      callbacks.polling(false);
    }
  }

  function failed(): void {
    window.clearTimeout(stable);
    failures++;
    if (failures >= 3 && poll === undefined) {
      callbacks.polling(true);
      poll = window.setInterval(callbacks.poll, 1500);
      callbacks.poll();
    }
    if (!source || source.readyState === EventSource.CLOSED) {
      window.clearTimeout(retry);
      retry = window.setTimeout(connect, poll === undefined ? 1000 : 5000);
    }
  }

  function connect(): void {
    if (stopped) return;
    try {
      source = new EventSource("/api/events");
    } catch {
      failed();
      return;
    }
    const stream = source;
    stream.onopen = () => {
      if (stream !== source) return;
      // Some proxies accept the connection and immediately drop it. A
      // silent resume with nothing to replay is also valid, once stable.
      window.clearTimeout(stable);
      stable = window.setTimeout(connected, 3000);
    };
    stream.onerror = () => {
      if (stream === source) failed();
    };
    stream.onmessage = ({ data }) => {
      if (stream !== source) return;
      let event: ServerEvent;
      try {
        event = JSON.parse(data);
      } catch {
        return;
      }
      // A newer server may add events. Consumers must ignore unknown types.
      switch (event?.type) {
        case "snapshot":
        case "agents":
        case "project":
        case "workspace":
        case "assets":
          connected();
          callbacks.receive(event);
      }
    };
  }

  connect();
  return () => {
    stopped = true;
    window.clearTimeout(retry);
    window.clearTimeout(stable);
    window.clearInterval(poll);
    source?.close();
    source = null;
  };
}
