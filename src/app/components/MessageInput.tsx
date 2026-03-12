import { useState } from 'react';
import { Grid3x3, Maximize2 } from 'lucide-react';

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  placeholder: string;
}

export function MessageInput({ onSendMessage, placeholder }: MessageInputProps) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  return (
    <div className="border-t border-[#1e3a5f] bg-[#0a1628]">
      <div className="p-6">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          <div className="relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-[#0f1f38] border border-[#1e3a5f] rounded-lg px-5 py-3.5 text-[#e5e7eb] placeholder:text-[#6b7280] focus:outline-none focus:border-[#a3e635] focus:ring-1 focus:ring-[#a3e635] transition-colors"
            />
          </div>
        </form>
      </div>
      
      {/* Footer */}
      <div className="border-t border-[#1e3a5f] px-6 py-3 flex items-center justify-between">
        <p className="text-xs text-[#6b7280] uppercase tracking-wider">
          iMasons Private Research Interface | Version 1.0.4-Alpha
        </p>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-[#1e3a5f] rounded transition-colors">
            <Grid3x3 className="w-4 h-4 text-[#6b7280]" />
          </button>
          <button className="p-2 hover:bg-[#1e3a5f] rounded transition-colors">
            <Maximize2 className="w-4 h-4 text-[#6b7280]" />
          </button>
        </div>
      </div>
    </div>
  );
}
