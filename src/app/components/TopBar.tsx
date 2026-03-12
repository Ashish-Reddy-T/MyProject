import { Globe, Settings } from 'lucide-react';

interface TopBarProps {
  currentAgent: string;
}

export function TopBar({ currentAgent }: TopBarProps) {
  return (
    <div className="h-16 bg-[#0a1628] border-b border-[#1e3a5f] flex items-center justify-between px-6">
      <h2 className="text-base text-[#9ca3af]">
        In Conversation with <span className="text-white font-medium">{currentAgent}</span>
      </h2>
      <div className="flex items-center gap-3">
        <button className="p-2 hover:bg-[#1e3a5f] rounded-lg transition-colors">
          <Globe className="w-5 h-5 text-[#9ca3af]" />
        </button>
        <button className="p-2 hover:bg-[#1e3a5f] rounded-lg transition-colors">
          <Settings className="w-5 h-5 text-[#9ca3af]" />
        </button>
      </div>
    </div>
  );
}
