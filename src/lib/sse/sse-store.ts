import "server-only";
import { SSEEvent, SSEEventType } from "./sse-types";

type SSEController = ReadableStreamDefaultController<Uint8Array>;

const g = globalThis as typeof globalThis & {
  _sseClients?: Map<number, SSEController>;
};

const clients: Map<number, SSEController> = g._sseClients ?? (g._sseClients = new Map());

const encoder = new TextEncoder();

const encodeEvent = (event: SSEEvent): Uint8Array => encoder.encode(`data: ${JSON.stringify(event)}\n\n`);

export const sseStore = {
  encoder,

  register(userId: number, controller: SSEController): void {
    clients.set(userId, controller);
  },

  unregister(userId: number): void {
    clients.delete(userId);
  },

  send<T extends SSEEventType>(userId: number, event: SSEEvent<T>): void {
    const controller = clients.get(userId);
    if (!controller) return;
    try {
      controller.enqueue(encodeEvent(event));
    } catch {
      clients.delete(userId);
    }
  },

  broadcast<T extends SSEEventType>(event: SSEEvent<T>): void {
    const data = encodeEvent(event);
    for (const [userId, controller] of clients) {
      try {
        controller.enqueue(data);
      } catch {
        clients.delete(userId);
      }
    }
  },

  get size(): number {
    return clients.size;
  },
};
