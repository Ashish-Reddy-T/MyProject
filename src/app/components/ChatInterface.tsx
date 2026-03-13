import { useRef, useEffect } from 'react';

const SERIF = "'Libre Baskerville', Georgia, 'Times New Roman', serif";
const SANS = "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif";
const EASE = 'cubic-bezier(0.16,1,0.3,1)';

// Design tokens — single source of truth for chat
const C = {
  bg: '#080f1e',              // deep page bg
  surface: '#0c1628',         // chat area
  msgAssistant: '#0d1e35',    // assistant bubble bg
  msgUser: '#0f2d4a',         // user bubble bg — clearly distinct teal-navy
  borderPrimary: '#1b3455',
  borderFaint: '#0e1e30',
  lime: '#a3e635',
  limeText: '#82c41f',        // lime on dark for labels
  text: '#e8ecf1',            // primary content text
  textMid: '#8aabca',         // secondary text
  textFaint: '#3d6080',       // metadata / faint
  textUser: '#c8dce9',        // user bubble text — slightly cooler
  labelUser: '#607d90',       // "You" label
};

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
}

interface ChatInterfaceProps {
  messages: Message[];
}

function AssistantMessage({ content, isNew }: { content: string; isNew?: boolean }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: '14px',
        alignItems: 'flex-start',
        animation: isNew ? `slideUp 0.52s ${EASE} both` : undefined,
      }}
    >
      {/* Agent icon — lime square with navy square inside */}
      <div
        style={{
          width: '30px',
          height: '30px',
          backgroundColor: C.lime,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          marginTop: '3px',
        }}
      >
        <div style={{ width: '9px', height: '9px', backgroundColor: C.bg }} />
      </div>

      {/* Bubble */}
      <div
        style={{
          flex: 1,
          backgroundColor: C.msgAssistant,
          border: `1px solid ${C.borderPrimary}`,
          padding: '14px 18px 16px',
        }}
      >
        {/* Label */}
        <div
          style={{
            fontSize: '8px',
            fontWeight: 700,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: C.limeText,
            marginBottom: '9px',
            fontFamily: SANS,
          }}
        >
          iMasons Intelligence
        </div>
        <p
          style={{
            fontFamily: SANS,
            fontSize: '14px',
            lineHeight: 1.75,
            color: C.text,
            margin: 0,
          }}
        >
          {content}
        </p>
      </div>
    </div>
  );
}

function UserMessage({ content, isNew }: { content: string; isNew?: boolean }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'flex-end',
        animation: isNew ? `slideUp 0.48s ${EASE} both` : undefined,
      }}
    >
      <div style={{ maxWidth: '68%' }}>
        {/* "You" label */}
        <div
          style={{
            fontSize: '8px',
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: C.labelUser,
            marginBottom: '7px',
            textAlign: 'right',
            fontFamily: SANS,
          }}
        >
          You
        </div>
        <div
          style={{
            backgroundColor: C.msgUser,
            border: `1px solid ${C.borderPrimary}`,
            padding: '12px 16px 14px',
            // Accent: subtle left border highlight
            borderLeft: `2px solid #1e4a6e`,
          }}
        >
          <p
            style={{
              fontFamily: SANS,
              fontSize: '14px',
              lineHeight: 1.68,
              color: C.textUser,
              margin: 0,
            }}
          >
            {content}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ChatInterface({ messages }: ChatInterfaceProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <>
      {/* Keyframes injected via a style tag */}
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes slideUp { from { opacity: 0; } to { opacity: 1; } }
        }
      `}</style>

      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          backgroundColor: C.surface,
          fontFamily: SANS,
          // Subtle top gradient to signal scroll area
          background: `linear-gradient(to bottom, ${C.bg} 0px, ${C.surface} 60px)`,
        }}
      >
        {messages.length === 0 ? (
          <div
            style={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ textAlign: 'center', animation: `slideUp 0.6s ${EASE} both` }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  backgroundColor: C.lime,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                }}
              >
                <div style={{ width: '13px', height: '13px', backgroundColor: C.bg }} />
              </div>
              <div
                style={{
                  fontFamily: SERIF,
                  fontSize: '18px',
                  fontWeight: 700,
                  color: C.textMid,
                  letterSpacing: '-0.02em',
                  marginBottom: '8px',
                }}
              >
                Begin your query.
              </div>
              <p
                style={{
                  fontSize: '12px',
                  color: C.textFaint,
                  letterSpacing: '0.02em',
                }}
              >
                Ask the iMasons Intelligence Agent anything about data center infrastructure.
              </p>
            </div>
          </div>
        ) : (
          <div
            style={{
              maxWidth: '780px',
              margin: '0 auto',
              padding: '36px 24px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            {messages.map((message, i) =>
              message.role === 'assistant' ? (
                <AssistantMessage
                  key={message.id}
                  content={message.content}
                  isNew={i === messages.length - 1}
                />
              ) : (
                <UserMessage
                  key={message.id}
                  content={message.content}
                  isNew={i === messages.length - 1}
                />
              )
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </div>
    </>
  );
}
