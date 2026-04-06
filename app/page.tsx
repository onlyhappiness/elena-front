import ChatWindow from "@/components/chat/chat-window";

export default function Home() {
  return (
    <div className="flex h-full justify-center bg-zinc-50">
      <div className="w-full max-w-xl bg-background flex flex-col h-full shadow-sm">
        <ChatWindow />
      </div>
    </div>
  );
}
