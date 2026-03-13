import { Lock } from 'lucide-react';

const SERIF = "'Libre Baskerville', Georgia, 'Times New Roman', serif";
const SANS = "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif";

const C = {
  bg: '#080f1e',              // page bg
  sidebar: '#0a1420',         // sidebar bg — slightly distinct from page
  surface: '#0d1b2e',         // logo area
  border: '#172a40',
  borderFaint: '#0e1e2e',
  lime: '#a3e635',
  limeText: '#82c41f',
  text: '#dde8f0',
  textMid: '#7a9ab5',
  textFaint: '#3d5e78',
  activeRow: '#0c2035',       // selected agent row bg
  hoverRow: '#0b1c2e',
  avatarActive: '#1b3a58',
  avatarInactive: '#0f1e2e',
};

interface Agent {
  id: string;
  name: string;
  title: string;
  isOnline: boolean;
}

interface SidebarProps {
  agents: Agent[];
  selectedAgent: string;
  onSelectAgent: (id: string) => void;
}

function getInitials(name: string) {
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const AGENT_NUMBERS: Record<string, string> = {
  'dean-nelson': '01',
  'industry-a': '02',
  'industry-b': '03',
  'mining-specialist': '04',
};

export function Sidebar({ agents, selectedAgent, onSelectAgent }: SidebarProps) {
  return (
    <div
      style={{
        width: '232px',
        minWidth: '232px',
        backgroundColor: C.sidebar,
        borderRight: `1px solid ${C.border}`,
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        fontFamily: SANS,
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: '20px 20px 18px',
          borderBottom: `1px solid ${C.border}`,
          backgroundColor: C.surface,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              backgroundColor: C.bg,
              border: `1px solid ${C.border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <div style={{ width: '11px', height: '11px', backgroundColor: C.lime }} />
          </div>
          <div>
            <div
              style={{
                fontFamily: SERIF,
                fontSize: '14px',
                fontWeight: 700,
                color: C.text,
                letterSpacing: '-0.01em',
                lineHeight: 1.2,
              }}
            >
              iMasons GPT
            </div>
            <div
              style={{
                fontSize: '8px',
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: C.limeText,
                marginTop: '3px',
              }}
            >
              Postgrad Edition
            </div>
          </div>
        </div>
      </div>

      {/* Agents section */}
      <div style={{ flex: 1, overflowY: 'auto', paddingTop: '12px' }}>
        <div
          style={{
            fontSize: '8px',
            fontWeight: 700,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: C.textFaint,
            padding: '0 20px 10px',
          }}
        >
          Active Agents
        </div>

        {agents.map((agent) => {
          const isSelected = selectedAgent === agent.id;
          const num = AGENT_NUMBERS[agent.id] ?? '—';

          return (
            <button
              key={agent.id}
              onClick={() => onSelectAgent(agent.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '11px',
                padding: '11px 20px',
                backgroundColor: isSelected ? C.activeRow : 'transparent',
                border: 'none',
                borderLeft: isSelected ? `2px solid ${C.lime}` : '2px solid transparent',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'background-color 0.14s, border-color 0.14s',
                borderBottom: `1px solid ${C.borderFaint}`,
              }}
              onMouseEnter={(e) => {
                if (!isSelected) e.currentTarget.style.backgroundColor = C.hoverRow;
              }}
              onMouseLeave={(e) => {
                if (!isSelected) e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              {/* Avatar */}
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    backgroundColor: isSelected ? C.avatarActive : C.avatarInactive,
                    border: `1px solid ${isSelected ? '#1e3a5f' : C.borderFaint}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background-color 0.14s',
                  }}
                >
                  <span
                    style={{
                      fontSize: '9px',
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                      color: isSelected ? C.text : C.textMid,
                      fontFamily: SANS,
                    }}
                  >
                    {getInitials(agent.name)}
                  </span>
                </div>
                {/* Online dot */}
                {agent.isOnline && (
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '-1px',
                      right: '-1px',
                      width: '7px',
                      height: '7px',
                      backgroundColor: C.lime,
                      border: `1.5px solid ${C.sidebar}`,
                      borderRadius: '50%',
                    }}
                  />
                )}
              </div>

              {/* Name / title */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: isSelected ? 600 : 500,
                    color: isSelected ? C.text : C.textMid,
                    letterSpacing: '-0.005em',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    marginBottom: '2px',
                    transition: 'color 0.14s',
                  }}
                >
                  {agent.name}
                </div>
                <div
                  style={{
                    fontSize: '10px',
                    color: C.textFaint,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    letterSpacing: '0.01em',
                  }}
                >
                  {agent.title}
                </div>
              </div>

              {/* Agent number — now actually visible */}
              <span
                style={{
                  fontFamily: SERIF,
                  fontSize: '11px',
                  color: isSelected ? C.textMid : C.textFaint,
                  letterSpacing: '0.02em',
                  flexShrink: 0,
                  transition: 'color 0.14s',
                }}
              >
                {num}
              </span>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: '13px 20px',
          borderTop: `1px solid ${C.border}`,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <Lock style={{ width: '11px', height: '11px', color: C.textFaint, flexShrink: 0 }} />
        <span
          style={{
            fontSize: '8px',
            color: C.textFaint,
            letterSpacing: '0.10em',
            textTransform: 'uppercase',
          }}
        >
          Private SOTA · Encrypted
        </span>
      </div>
    </div>
  );
}
