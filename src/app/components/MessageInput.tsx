import { useState, useRef } from 'react';

const SANS = "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif";

const C = {
  bg: '#080f1e',
  surface: '#0a1420',
  inputBg: '#0d1c2e',
  border: '#172a40',
  borderFaint: '#0e1e2e',
  borderFocus: '#a3e635',
  lime: '#a3e635',
  limeDark: '#7cb82b',
  limeNavy: '#0a1628',
  text: '#dde8f0',
  textMid: '#7a9ab5',
  textFaint: '#3d5e78',
  placeholder: '#3a5a78',
};

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  placeholder: string;
}

export function MessageInput({ onSendMessage, placeholder }: MessageInputProps) {
  const [message, setMessage] = useState('');
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasContent = message.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (trimmed) {
      onSendMessage(trimmed);
      setMessage('');
    }
  };

  return (
    <div
      style={{
        backgroundColor: C.surface,
        borderTop: `1px solid ${C.border}`,
        fontFamily: SANS,
        flexShrink: 0,
      }}
    >
      {/* Input */}
      <div
        style={{
          padding: '16px 24px',
          maxWidth: '780px',
          margin: '0 auto',
        }}
      >
        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: 'flex',
              border: `1px solid ${focused ? C.borderFocus : C.border}`,
              transition: 'border-color 0.18s',
              boxShadow: focused ? `0 0 0 3px ${C.lime}18` : 'none',
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder={placeholder}
              style={{
                flex: 1,
                backgroundColor: C.inputBg,
                border: 'none',
                outline: 'none',
                padding: '14px 18px',
                fontSize: '14px',
                color: C.text,
                fontFamily: SANS,
                lineHeight: 1.5,
              }}
            />
            <button
              type="submit"
              disabled={!hasContent}
              style={{
                padding: '0 22px',
                backgroundColor: hasContent ? C.lime : C.border,
                color: hasContent ? C.limeNavy : C.textFaint,
                border: 'none',
                cursor: hasContent ? 'pointer' : 'default',
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                transition: 'background-color 0.15s, color 0.15s',
                flexShrink: 0,
                fontFamily: SANS,
              }}
              onMouseEnter={(e) => {
                if (hasContent) e.currentTarget.style.backgroundColor = C.limeDark;
              }}
              onMouseLeave={(e) => {
                if (hasContent) e.currentTarget.style.backgroundColor = C.lime;
              }}
            >
              Send →
            </button>
          </div>

          {/* Hint below input */}
          <p
            style={{
              fontSize: '10px',
              color: C.placeholder,
              letterSpacing: '0.02em',
              margin: '8px 0 0',
              fontFamily: SANS,
            }}
          >
            Ask about data center infrastructure, sustainability, architecture, or operations.
          </p>
        </form>
      </div>

      {/* Status bar */}
      <div
        style={{
          borderTop: `1px solid ${C.borderFaint}`,
          padding: '6px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <p
          style={{
            fontSize: '9px',
            fontWeight: 600,
            color: C.textFaint,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            margin: 0,
          }}
        >
          iMasons Private Research Interface&ensp;·&ensp;v1.0.4-alpha
        </p>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
          }}
        >
          <div
            style={{
              width: '5px',
              height: '5px',
              borderRadius: '50%',
              backgroundColor: C.lime,
              boxShadow: `0 0 4px ${C.lime}88`,
            }}
          />
          <span
            style={{
              fontSize: '8px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#82c41f',
            }}
          >
            Encrypted
          </span>
        </div>
      </div>
    </div>
  );
}
