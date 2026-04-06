import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { Message } from "@/types/chat";

const bubble = cva(
  "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
  {
    variants: {
      role: {
        user: "bg-zinc-100 text-zinc-900 self-end ml-auto",
        assistant: "bg-white border border-zinc-200 self-start",
      },
    },
  }
);

interface MessageBubbleProps extends VariantProps<typeof bubble> {
  message: Message;
  className?: string;
}

export default function MessageBubble({ message, className }: MessageBubbleProps) {
  return (
    <div className={cn(bubble({ role: message.role }), className)}>
      {message.image_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={message.image_url}
          alt="윤슬의 셀카"
          className="rounded-xl mb-2 w-full object-cover"
        />
      )}
      <p className="whitespace-pre-wrap break-words">{message.content}</p>
    </div>
  );
}
