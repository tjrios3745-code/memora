"use client";

import { useEffect, useRef } from "react";

import Message from "@/components/ai/Message";
import TypingIndicator from "@/components/ai/TypingIndicator";

import type { ChatMessage } from "@/types/chat";

type MessageListProps = {
  messages: ChatMessage[];
  loading?: boolean;
};

export default function MessageList({
  messages,
  loading = false,
}: MessageListProps) {
  const endRef = useRef<HTMLDivElement | null>(
    null
  );

  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [loading, messages]);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="mx-auto w-full max-w-5xl px-6 py-8">
        <div className="space-y-7">
          {messages.map((message) => (
            <Message
              key={message.id}
              message={message}
            />
          ))}

          {loading && <TypingIndicator />}

          <div ref={endRef} />
        </div>
      </div>
    </div>
  );
}