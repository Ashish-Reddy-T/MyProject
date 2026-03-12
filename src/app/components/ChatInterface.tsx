import { Cpu } from 'lucide-react';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
}

interface ChatInterfaceProps {
  messages: Message[];
}

export function ChatInterface({ messages }: ChatInterfaceProps) {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      {messages.length === 0 ? (
        <div className="h-full flex items-center justify-center">
          <div className="text-center text-[#6b7280] max-w-md">
            <p className="text-sm">Start a conversation with the iMasons Intelligence Agent</p>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((message) => (
            <div key={message.id} className="flex gap-4">
              {message.role === 'assistant' && (
                <div className="w-10 h-10 bg-[#a3e635] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Cpu className="w-6 h-6 text-[#0a1628]" />
                </div>
              )}
              <div className="flex-1">
                <div
                  className={`${
                    message.role === 'assistant'
                      ? 'bg-[#0f1f38] border border-[#1e3a5f] rounded-2xl p-5'
                      : 'bg-[#1e3a5f] rounded-2xl p-5 ml-12'
                  }`}
                >
                  <p className="text-[#e5e7eb] leading-relaxed">{message.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
