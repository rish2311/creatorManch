"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";

type ChatMessage = {
  id: string;
  author: string;
  role: "Brand" | "Creator";
  time: string;
  body: string;
  avatar: "brand" | "creator";
};

const initialMessages: ChatMessage[] = [
  {
    id: "1",
    author: "Bunaai",
    role: "Brand",
    time: "1:35 PM",
    body: "Hi Ananya, draft v2 looks much better! Just check the caption",
    avatar: "brand",
  },
  {
    id: "2",
    author: "Ananya",
    role: "Creator",
    time: "1:35 PM",
    body: "Awesome! Caption updated in the shared brief above.",
    avatar: "creator",
  },
];

export function LiveChat() {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        author: "Ananya",
        role: "Creator",
        time: new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        }),
        body: text,
        avatar: "creator",
      },
    ]);
    setDraft("");
  }

  return (
    <section className="flex h-full min-h-[260px] flex-col rounded-[10px] border border-[#E5E1DC] bg-white shadow-[0_1px_2px_rgba(29,29,75,0.04)]">
      <div className="border-b border-[#E5E1DC] px-3 py-2">
        <h2 className="text-[13px] font-bold text-[#1D1D4B]">Live Chat</h2>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto px-3 py-2.5">
        {messages.map((msg) => (
          <div key={msg.id} className="flex gap-2">
            {msg.avatar === "brand" ? (
              <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#3B389C] text-[7px] font-semibold text-white">
                Bunaai
              </div>
            ) : (
              <div className="relative size-7 shrink-0 overflow-hidden rounded-full">
                <Image
                  src="/avatar-ananya.jpg"
                  alt="Ananya"
                  fill
                  className="object-cover"
                  sizes="28px"
                />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="mb-0.5 flex items-baseline justify-between gap-2">
                <p className="text-[11px] font-semibold text-[#1D1D4B]">
                  {msg.author}{" "}
                  <span className="font-medium text-[#6B7280]">
                    ({msg.role})
                  </span>
                </p>
                <span className="shrink-0 text-[9px] text-[#9CA3AF]">
                  {msg.time}
                </span>
              </div>
              <div
                className={
                  msg.avatar === "brand"
                    ? "rounded-md bg-[#ECEAF7] px-2.5 py-1.5 text-[11px] leading-snug text-[#1D1D4B]"
                    : "rounded-md bg-[#F3F1EB] px-2.5 py-1.5 text-[11px] leading-snug text-[#1D1D4B]"
                }
              >
                {msg.body}
              </div>
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={onSubmit}
        className="flex items-center gap-1.5 border-t border-[#E5E1DC] px-2.5 py-2"
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message..."
          className="h-8 flex-1 rounded-md border border-[#E5E7EB] bg-white px-2.5 text-[11px] text-[#1D1D4B] outline-none placeholder:text-[#9CA3AF] focus:border-[#3B389C]"
        />
        <button
          type="submit"
          className="inline-flex h-8 items-center justify-center rounded-md bg-[#E8E6F0] px-3 text-[11px] font-semibold text-[#3B389C] transition-colors hover:bg-[#ddd9f5]"
        >
          Send
        </button>
      </form>
    </section>
  );
}
