"use client";

import useSSE from "@/hooks/use-sse";
import usersSse from "@/sse/users.sse";

type SSEProviderProps = {
  userId: number;
};

const SSEProvider = ({ userId }: SSEProviderProps) => {
  useSSE({
    ...usersSse(userId),
  });

  return null;
};

export default SSEProvider;
