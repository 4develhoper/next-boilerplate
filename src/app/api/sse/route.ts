import { auth } from "@/lib/auth";
import { sseStore } from "@/lib/sse/sse-store";

const HEARTBEAT_INTERVAL_MS = 25_000;

export async function GET() {
  const session = await auth();
  const userId = Number(session?.user.id);
  if (!userId) return new Response("Non autorisé", { status: 401 });

  const encoder = sseStore.encoder;
  let heartbeat: ReturnType<typeof setInterval> | null = null;

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      sseStore.register(userId, controller);

      controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: "ping", payload: {} })}\n\n`));

      heartbeat = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: "ping", payload: {} })}\n\n`));
        } catch {
          if (heartbeat) clearInterval(heartbeat);
          sseStore.unregister(userId);
        }
      }, HEARTBEAT_INTERVAL_MS);
    },

    cancel() {
      if (heartbeat) clearInterval(heartbeat);
      sseStore.unregister(userId);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
