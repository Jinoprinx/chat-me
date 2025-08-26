// components/MessageBubble.tsx
type Props = {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export default function MessageBubble({ role, content }: Props) {
  const isUser = role === 'user'
  const align = isUser ? 'chat-end' : 'chat-start'
  const bubbleClass = isUser ? 'chat-bubble chat-bubble-primary' : 'chat-bubble'

  return (
    <div className={`chat ${align}`}>
      <div className="chat-image avatar">
        <div className="w-10 rounded-full bg-base-300 flex items-center justify-center">
          <span className="text-xs">{isUser ? 'U' : 'AI'}</span>
        </div>
      </div>
      <div className="chat-header text-xs opacity-70 mb-1">
        {isUser ? 'You' : 'Assistant'}
      </div>
      <div className={bubbleClass}>{content}</div>
    </div>
  )
}