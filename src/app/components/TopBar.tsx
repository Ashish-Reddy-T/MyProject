import { Link } from 'react-router';
import { Settings } from 'lucide-react';

const SERIF = "'Libre Baskerville', Georgia, 'Times New Roman', serif";
const SANS = "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif";

const C = {
  bg: '#080f1e',
  surface: '#0a1420',
  border: '#172a40',
  lime: '#a3e635',
  limeText: '#82c41f',
  text: '#dde8f0',
  textMid: '#7a9ab5',
  textFaint: '#3d5e78',
  hoverBg: '#0f2035',
};

interface TopBarProps {
  currentAgent: string;
  agentIsOnline?: boolean;
}

export function TopBar({ currentAgent, agentIsOnline = true }: TopBarProps) {
  return (
    <div
      style={{
        height: '52px',
        backgroundColor: C.surface,
        borderBottom: `1px solid ${C.border}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        fontFamily: SANS,
        flexShrink: 0,
      }}
    >
      {/* Left: back + agent context */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: C.textFaint,
            textDecoration: 'none',
            transition: 'color 0.15s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = C.textMid)}
          onMouseLeave={(e) => (e.currentTarget.style.color = C.textFaint)}
        >
          <span style={{ fontSize: '15px', fontWeight: 300 }}>←</span>
          Home
        </Link>

        {/* Divider */}
        <div style={{ width: '1px', height: '16px', backgroundColor: C.border }} />

        {/* Agent context */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Online indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <div
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: agentIsOnline ? C.lime : C.textFaint,
                boxShadow: agentIsOnline ? `0 0 6px ${C.lime}55` : 'none',
              }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 400,
                color: C.textFaint,
                letterSpacing: '0.02em',
              }}
            >
              In conversation with
            </span>
            <span
              style={{
                fontFamily: SERIF,
                fontSize: '14px',
                fontWeight: 700,
                color: C.text,
                letterSpacing: '-0.01em',
              }}
            >
              {currentAgent}
            </span>
          </div>
        </div>
      </div>

      {/* Right: controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        {/* New session button */}
        <button
          style={{
            padding: '6px 12px',
            fontSize: '9px',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: C.textFaint,
            backgroundColor: 'transparent',
            border: `1px solid ${C.border}`,
            cursor: 'pointer',
            fontFamily: SANS,
            transition: 'color 0.12s, border-color 0.12s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = C.textMid;
            e.currentTarget.style.borderColor = C.textFaint;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = C.textFaint;
            e.currentTarget.style.borderColor = C.border;
          }}
        >
          New Session
        </button>
        <button
          style={{
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'transparent',
            border: 'none',
            cursor: 'pointer',
            transition: 'background-color 0.12s',
            marginLeft: '4px',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = C.hoverBg)}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
        >
          <Settings style={{ width: '14px', height: '14px', color: C.textFaint }} />
        </button>
      </div>
    </div>
  );
}
