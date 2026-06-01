"use client";

import { useEffect, useRef } from "react";
import { SSEHandlerMap } from "@/lib/sse/sse-types";

const useSSE = (handlers: SSEHandlerMap): void => {
  const handlersRef = useRef<SSEHandlerMap>(handlers);

  useEffect(() => {
    handlersRef.current = handlers;
  });

  useEffect(() => {
    const eventsource = new EventSource("/api/sse");

    eventsource.onmessage = (ev: MessageEvent<string>) => {
      try {
        const event = JSON.parse(ev.data) as { type: string; payload: unknown };
        if (event.type === "ping") return;

        const handler = handlersRef.current[event.type as keyof SSEHandlerMap];
        if (handler) {
          (handler as (p: unknown) => void)(event.payload);
        }
      } catch {
        // Payload malformé — on ignore
      }
    };

    eventsource.onerror = () => {
      // L'EventSource gère la reconnexion automatiquement.
    };

    return () => {
      eventsource.close();
    };
  }, []);
};

export default useSSE;
