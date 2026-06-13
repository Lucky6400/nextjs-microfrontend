import { FormEvent, useEffect, useRef, useState } from "react";
import { addChatMessage, generateId, getChatMessages } from "@repo/storage";
import type { ChatMessage } from "@repo/types";
import { Button, Card, CardContent, CardHeader, CardTitle, Input } from "@repo/ui";

const MOCK_REPLIES = [
  "Thanks for reaching out! A support specialist will be with you shortly.",
  "I can help with that. Could you share your order number?",
  "Let me look into this for you. One moment please.",
  "Based on your question, you may find our Help Center articles useful.",
  "Is there anything else I can assist you with today?",
];

function getMockReply(): string {
  return MOCK_REPLIES[Math.floor(Math.random() * MOCK_REPLIES.length)];
}

export default function SupportChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages(getChatMessages());
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;

    const userMessage: ChatMessage = {
      id: generateId("msg"),
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
    };
    addChatMessage(userMessage);
    setMessages(getChatMessages());
    setInput("");
    setTyping(true);

    window.setTimeout(() => {
      const assistantMessage: ChatMessage = {
        id: generateId("msg"),
        role: "assistant",
        content: getMockReply(),
        timestamp: new Date().toISOString(),
      };
      addChatMessage(assistantMessage);
      setMessages(getChatMessages());
      setTyping(false);
    }, 1200);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <Card className="mb-3 w-80 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-sm font-semibold">Meridian Support</CardTitle>
            <Button type="button" variant="ghost" size="sm" onClick={() => setOpen(false)}>
              ✕
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="h-64 space-y-3 overflow-y-auto rounded-md border bg-muted/30 p-3">
              {messages.length === 0 ? (
                <p className="text-center text-xs text-muted-foreground">
                  Hi! How can we help you today?
                </p>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-lg px-3 py-2 text-xs ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-background border"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))
              )}
              {typing ? (
                <p className="text-xs text-muted-foreground">Support is typing…</p>
              ) : null}
              <div ref={bottomRef} />
            </div>
            <form onSubmit={handleSend} className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                className="text-sm"
              />
              <Button type="submit" size="sm">
                Send
              </Button>
            </form>
          </CardContent>
        </Card>
      ) : null}
      <Button
        type="button"
        size="lg"
        className="rounded-full shadow-lg"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "Close Chat" : "Chat with Us"}
      </Button>
    </div>
  );
}
