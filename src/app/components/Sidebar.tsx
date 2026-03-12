import { Lock, Cpu } from 'lucide-react';

interface Agent {
  id: string;
  name: string;
  title: string;
  isOnline: boolean;
  isSelected?: boolean;
}

interface SidebarProps {
  agents: Agent[];
  selectedAgent: string;
  onSelectAgent: (id: string) => void;
}

export function Sidebar({ agents, selectedAgent, onSelectAgent }: SidebarProps) {
  return (
    <div className="w-64 bg-[#0f1f38] border-r border-[#1e3a5f] flex flex-col h-screen">
      {/* Logo */}
      <div className="p-6 border-b border-[#1e3a5f]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#a3e635] rounded-lg flex items-center justify-center">
            <Cpu className="w-6 h-6 text-[#0a1628]" />
          </div>
          <div>
            <h1 className="text-base font-semibold text-white">iMasons GPT</h1>
            <p className="text-xs text-[#a3e635] uppercase tracking-wider">Postgrad Edition</p>
          </div>
        </div>
      </div>

      {/* Active Agents */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <h2 className="text-xs uppercase tracking-wider text-[#6b7280] mb-3 px-2">
            Active Agents
          </h2>
          <div className="space-y-1">
            {agents.map((agent) => (
              <button
                key={agent.id}
                onClick={() => onSelectAgent(agent.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all ${
                  selectedAgent === agent.id
                    ? 'bg-[#1e3a5f] text-white'
                    : 'text-[#9ca3af] hover:bg-[#1e3a5f]/50 hover:text-white'
                }`}
              >
                <div className="relative flex-shrink-0">
                  <div className="w-8 h-8 bg-[#1e3a5f] rounded-full flex items-center justify-center border border-[#2d4a6f]">
                    <span className="text-xs text-[#9ca3af]">👤</span>
                  </div>
                  {agent.isOnline && (
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#a3e635] rounded-full border-2 border-[#0f1f38]"></div>
                  )}
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="text-sm font-medium truncate">{agent.name}</div>
                  <div className="text-xs text-[#6b7280] truncate">{agent.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-[#1e3a5f]">
        <div className="flex items-center gap-2 text-xs text-[#6b7280]">
          <Lock className="w-3.5 h-3.5" />
          <span>Private SOTA Data Access Encrypted</span>
        </div>
      </div>
    </div>
  );
}
