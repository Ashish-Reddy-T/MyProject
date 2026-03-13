import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';

// ── palette (landing-specific light theme) ─────────────────
const C = {
  cream: '#f8f6f0',
  creamer: '#f0ede5',
  ink: '#0d1a2d',
  inkMid: '#4a5a6a',
  inkMuted: '#8a9ab0',
  rule: '#ddd8ce',
  ruleNumber: '#e2ddd5',
  navy: '#0a1628',
  navyDeep: '#070f1e',
  navyMid: '#1e3a5f',
  navyFaint: '#0f1f38',
  lime: '#a3e635',
  limeDark: '#6b8f0f',
  navyText: '#e5e7eb',
  navyMuted: '#4a6a8a',
  navyFaintText: '#3a5a7a',
};

const SERIF = "'Libre Baskerville', Georgia, 'Times New Roman', serif";
const SANS = "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif";
const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

// ── data ───────────────────────────────────────────────────
const AGENTS = [
  {
    number: '01',
    name: 'Dean Nelson',
    domain: 'Founder, iMasons',
    specialty: 'Data center infrastructure, industry governance, and strategic leadership',
    isLive: true,
    chatId: 'dean-nelson',
  },
  {
    number: '02',
    name: 'Industry Incumbent A',
    domain: 'Data Center Architecture',
    specialty: 'Enterprise-scale facility design, power systems, and thermal engineering',
    isLive: false,
    chatId: 'industry-a',
  },
  {
    number: '03',
    name: 'Industry Incumbent B',
    domain: 'Sustainability Director',
    specialty: 'Carbon footprint management, PUE optimization, and green operations strategy',
    isLive: true,
    chatId: 'industry-b',
  },
  {
    number: '04',
    name: 'Mining Specialist',
    domain: 'Ops Engineering',
    specialty: 'Crypto mining infrastructure, high-density compute, and ops management',
    isLive: true,
    chatId: 'mining-specialist',
  },
];

const STATS = [
  { value: '42+', label: 'Expert Interviews' },
  { value: '17', label: 'Proprietary Datasets' },
  { value: '4', label: 'Active Agents' },
  { value: '2026', label: 'Research Vintage' },
];

const DIFFERENTIATORS = [
  {
    index: 'I',
    headline: 'Not trained on the internet.',
    body: 'Every insight is sourced from direct interviews with data center architects, operators, and founders — not scraped web content or public datasets. When you ask a question, the answer traces back to a real person who built real infrastructure.',
  },
  {
    index: 'II',
    headline: 'Domain-specific agents, not generalists.',
    body: "Each agent is trained on a specific expert's knowledge and perspective. The answers you receive reflect real industry intuition grounded in decades of operational experience — not a statistical average of the public web.",
  },
  {
    index: 'III',
    headline: 'Built for research rigor.',
    body: "Designed for graduate-level research and professional use. Citable. Traceable. Every agent response is grounded in the iMasons proprietary knowledge corpus — the data center industry's most comprehensive intelligence base.",
  },
];

// ── animation helpers ──────────────────────────────────────
function FadeIn({
  children,
  delay = 0,
  className,
  style,
  direction = 'up',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  direction?: 'up' | 'left';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } },
      { rootMargin: '-32px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const initialTransform = direction === 'left'
    ? 'translateX(-20px)'
    : 'translateY(22px)';

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate(0,0)' : initialTransform,
        transition: `opacity 0.72s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.72s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const navH = 60;
  const top = el.getBoundingClientRect().top + window.scrollY - navH - 24;
  window.scrollTo({ top, behavior: 'smooth' });
}

// ── component ──────────────────────────────────────────────
export function Landing() {
  return (
    <div style={{ fontFamily: SANS, backgroundColor: C.cream, color: C.ink, minHeight: '100vh' }}>
      {/* ══════════════════════════════════════════════════ */}
      {/* NAV                                               */}
      {/* ══════════════════════════════════════════════════ */}
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backgroundColor: C.cream,
          borderBottom: `1px solid ${C.rule}`,
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 32px',
            height: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Wordmark */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Logo mark: navy square with lime inner square */}
            <div
              style={{
                width: '30px',
                height: '30px',
                backgroundColor: C.navy,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <div style={{ width: '11px', height: '11px', backgroundColor: C.lime }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span
                style={{
                  fontFamily: SERIF,
                  fontSize: '15px',
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  color: C.ink,
                }}
              >
                iMasons GPT
              </span>
              <span
                style={{
                  fontSize: '9px',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: C.inkMuted,
                }}
              >
                Postgrad
              </span>
            </div>
          </div>

          {/* Nav items */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '36px' }}>
            <button
              onClick={() => scrollTo('agents')}
              style={{
                fontSize: '13px', color: C.inkMid, background: 'none', border: 'none',
                cursor: 'pointer', letterSpacing: '0.01em', padding: 0,
                transition: 'color 0.15s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = C.ink)}
              onMouseLeave={(e) => (e.currentTarget.style.color = C.inkMid)}
            >
              Agents
            </button>
            <button
              onClick={() => scrollTo('platform')}
              style={{
                fontSize: '13px', color: C.inkMid, background: 'none', border: 'none',
                cursor: 'pointer', letterSpacing: '0.01em', padding: 0,
                transition: 'color 0.15s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = C.ink)}
              onMouseLeave={(e) => (e.currentTarget.style.color = C.inkMid)}
            >
              Platform
            </button>
            <Link
              to="/chat"
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
                color: C.ink,
                textDecoration: 'none',
                padding: '9px 22px',
                border: `1.5px solid ${C.ink}`,
                display: 'inline-block',
                transition: 'background-color 0.15s, color 0.15s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = C.ink;
                e.currentTarget.style.color = C.cream;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = C.ink;
              }}
            >
              Enter Platform
            </Link>
          </div>
        </div>
      </nav>

      {/* ══════════════════════════════════════════════════ */}
      {/* HERO                                              */}
      {/* ══════════════════════════════════════════════════ */}
      <section
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: 'clamp(56px, 8vw, 96px) 32px clamp(64px, 9vw, 112px)',
          display: 'grid',
          gridTemplateColumns: '1fr minmax(320px, 400px)',
          gap: 'clamp(48px, 6vw, 80px)',
          alignItems: 'start',
        }}
      >
        {/* Left: editorial headline */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
            style={{
              fontSize: '10px',
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: C.inkMuted,
              marginBottom: '28px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span
              style={{ display: 'inline-block', width: '28px', height: '1.5px', backgroundColor: C.lime }}
            />
            Intelligence Infrastructure
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: EASE_EXPO }}
            style={{
              fontFamily: SERIF,
              fontSize: 'clamp(44px, 5.5vw, 72px)',
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
              color: C.ink,
              marginBottom: '28px',
            }}
          >
            Ask the architects
            <br />
            who built it.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: EASE_EXPO }}
            style={{
              fontSize: 'clamp(15px, 1.4vw, 17px)',
              lineHeight: 1.75,
              color: C.inkMid,
              maxWidth: '460px',
              marginBottom: '52px',
            }}
          >
            iMasons GPT gives researchers and industry insiders direct access to
            intelligence trained on proprietary data center expertise — executive
            interviews, operational datasets, and domain knowledge you can't find
            anywhere else.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: EASE_EXPO }}
            style={{ display: 'flex', alignItems: 'center', gap: '28px', flexWrap: 'wrap' }}
          >
            <Link
              to="/chat"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                padding: '15px 36px',
                backgroundColor: C.navy,
                color: C.cream,
                textDecoration: 'none',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
                transition: 'background-color 0.15s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#142340')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = C.navy)}
            >
              Enter the Platform
              <span style={{ fontSize: '17px', fontWeight: 400 }}>→</span>
            </Link>
            <button
              onClick={() => scrollTo('agents')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: 500,
                color: C.inkMid,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                letterSpacing: '0.01em',
                padding: 0,
                transition: 'color 0.15s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = C.ink)}
              onMouseLeave={(e) => (e.currentTarget.style.color = C.inkMid)}
            >
              Meet the agents
              <span style={{ fontSize: '14px' }}>↓</span>
            </button>
          </motion.div>
        </div>

        {/* Right: agent intelligence panel */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.16, ease: EASE_EXPO }}
          style={{
            backgroundColor: C.navy,
            padding: '28px 28px 24px',
            marginTop: '8px',
          }}
        >
          {/* Panel header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '24px',
            }}
          >
            <span style={{ flex: 1, height: '1px', backgroundColor: C.navyMid }} />
            <span
              style={{
                fontSize: '8px',
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: C.navyFaintText,
              }}
            >
              Active Intelligence
            </span>
            <span style={{ flex: 1, height: '1px', backgroundColor: C.navyMid }} />
          </div>

          {/* Agent entries */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {AGENTS.map((agent, i) => (
              <motion.div
                key={agent.number}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.36 + i * 0.09, ease: EASE_EXPO }}
              >
                <div
                  style={{
                    padding: '16px 0',
                    borderBottom: i < AGENTS.length - 1 ? `1px solid ${C.navyMid}` : 'none',
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '8px',
                        fontWeight: 700,
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: C.navyFaintText,
                        marginBottom: '5px',
                      }}
                    >
                      {agent.number}
                    </div>
                    <div
                      style={{
                        fontSize: '13px',
                        fontWeight: 600,
                        color: C.navyText,
                        letterSpacing: '-0.005em',
                        marginBottom: '2px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {agent.name}
                    </div>
                    <div
                      style={{
                        fontSize: '10px',
                        color: C.navyMuted,
                        letterSpacing: '0.02em',
                      }}
                    >
                      {agent.domain}
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      marginTop: '16px',
                      flexShrink: 0,
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        width: '5px',
                        height: '5px',
                        borderRadius: '50%',
                        backgroundColor: agent.isLive ? C.lime : C.navyMid,
                      }}
                    />
                    <span
                      style={{
                        fontSize: '8px',
                        fontWeight: 700,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: agent.isLive ? C.lime : C.navyFaintText,
                      }}
                    >
                      {agent.isLive ? 'Live' : 'Offline'}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Panel footer */}
          <div
            style={{
              marginTop: '20px',
              paddingTop: '16px',
              borderTop: `1px solid ${C.navyMid}`,
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                width: '5px',
                height: '5px',
                backgroundColor: C.lime,
                borderRadius: '50%',
              }}
            />
            <span
              style={{
                fontSize: '9px',
                color: C.navyFaintText,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Encrypted · Private SOTA Access
            </span>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════ */}
      {/* STATS BAND                                        */}
      {/* ══════════════════════════════════════════════════ */}
      <div style={{ backgroundColor: C.navyDeep }}>
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            borderLeft: `1px solid ${C.navyMid}`,
          }}
        >
          {STATS.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.06}>
              <div
                style={{
                  padding: '40px 32px',
                  borderRight: `1px solid ${C.navyMid}`,
                  borderTop: `1px solid ${C.navyMid}`,
                  borderBottom: `1px solid ${C.navyMid}`,
                }}
              >
                <div
                  style={{
                    fontFamily: SERIF,
                    fontSize: '40px',
                    fontWeight: 700,
                    color: C.navyText,
                    lineHeight: 1,
                    letterSpacing: '-0.03em',
                    marginBottom: '10px',
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: C.navyMuted,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════ */}
      {/* AGENTS ROSTER                                     */}
      {/* ══════════════════════════════════════════════════ */}
      <section
        id="agents"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: 'clamp(72px, 9vw, 112px) 32px',
        }}
      >
        <FadeIn style={{ marginBottom: '52px' }}>
          <p
            style={{
              fontSize: '10px',
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: C.inkMuted,
              marginBottom: '14px',
            }}
          >
            Intelligence Roster
          </p>
          <h2
            style={{
              fontFamily: SERIF,
              fontSize: 'clamp(28px, 3.2vw, 46px)',
              fontWeight: 700,
              letterSpacing: '-0.025em',
              lineHeight: 1.12,
              color: C.ink,
              maxWidth: '520px',
            }}
          >
            Four agents. Decades of industry knowledge.
          </h2>
        </FadeIn>

        <div style={{ borderTop: `1px solid ${C.rule}` }}>
          {AGENTS.map((agent, i) => (
            <FadeIn key={agent.number} delay={i * 0.08} direction="left">
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '88px 1fr auto',
                  gap: '24px',
                  padding: '36px 0',
                  borderBottom: `1px solid ${C.rule}`,
                  alignItems: 'center',
                }}
              >
                {/* Number */}
                <span
                  style={{
                    fontFamily: SERIF,
                    fontSize: '52px',
                    fontWeight: 700,
                    color: C.ruleNumber,
                    lineHeight: 1,
                    letterSpacing: '-0.04em',
                    userSelect: 'none',
                  }}
                >
                  {agent.number}
                </span>

                {/* Content */}
                <div>
                  <h3
                    style={{
                      fontSize: 'clamp(17px, 2vw, 22px)',
                      fontWeight: 600,
                      color: C.ink,
                      letterSpacing: '-0.015em',
                      marginBottom: '4px',
                      lineHeight: 1.25,
                    }}
                  >
                    {agent.name}
                  </h3>
                  <p
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: C.inkMuted,
                      marginBottom: '10px',
                    }}
                  >
                    {agent.domain}
                  </p>
                  <p
                    style={{
                      fontSize: '14px',
                      color: C.inkMid,
                      lineHeight: 1.6,
                      maxWidth: '520px',
                    }}
                  >
                    {agent.specialty}
                  </p>
                </div>

                {/* Status + CTA */}
                <div style={{ textAlign: 'right', minWidth: '120px' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      marginBottom: '14px',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        width: '7px',
                        height: '7px',
                        borderRadius: '50%',
                        backgroundColor: agent.isLive ? C.lime : C.rule,
                      }}
                    />
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: agent.isLive ? C.limeDark : C.inkMuted,
                      }}
                    >
                      {agent.isLive ? 'Available' : 'Offline'}
                    </span>
                  </div>
                  <div>
                    <Link
                      to="/chat"
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        color: agent.isLive ? C.ink : C.inkMuted,
                        textDecoration: 'none',
                        borderBottom: agent.isLive ? `1.5px solid ${C.ink}` : `1.5px solid transparent`,
                        paddingBottom: '1px',
                      }}
                    >
                      Query agent →
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════ */}
      {/* PLATFORM DIFFERENTIATORS                          */}
      {/* ══════════════════════════════════════════════════ */}
      <section
        id="platform"
        style={{
          backgroundColor: C.creamer,
          borderTop: `1px solid ${C.rule}`,
          borderBottom: `1px solid ${C.rule}`,
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: 'clamp(72px, 9vw, 112px) 32px',
          }}
        >
          <FadeIn style={{ marginBottom: '64px' }}>
            <p
              style={{
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: C.inkMuted,
                marginBottom: '14px',
              }}
            >
              Why iMasons GPT
            </p>
            <h2
              style={{
                fontFamily: SERIF,
                fontSize: 'clamp(26px, 3vw, 42px)',
                fontWeight: 700,
                letterSpacing: '-0.025em',
                lineHeight: 1.14,
                color: C.ink,
                maxWidth: '420px',
              }}
            >
              The intelligence no search engine can give you.
            </h2>
          </FadeIn>

          {/* Editorial list — NOT a card grid */}
          <div style={{ borderTop: `1px solid ${C.rule}` }}>
            {DIFFERENTIATORS.map((item, i) => (
              <FadeIn key={item.index} delay={i * 0.08}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '80px 1fr',
                    gap: '40px',
                    padding: 'clamp(36px, 4vw, 52px) 0',
                    borderBottom: `1px solid ${C.rule}`,
                    alignItems: 'start',
                  }}
                >
                  <span
                    style={{
                      fontFamily: SERIF,
                      fontSize: '13px',
                      fontWeight: 700,
                      color: C.ruleNumber,
                      letterSpacing: '0.04em',
                      paddingTop: '4px',
                    }}
                  >
                    {item.index}
                  </span>
                  <div>
                    <h3
                      style={{
                        fontSize: 'clamp(17px, 1.8vw, 22px)',
                        fontWeight: 600,
                        color: C.ink,
                        letterSpacing: '-0.015em',
                        lineHeight: 1.25,
                        marginBottom: '14px',
                      }}
                    >
                      {item.headline}
                    </h3>
                    <p
                      style={{
                        fontSize: '15px',
                        color: C.inkMid,
                        lineHeight: 1.75,
                        maxWidth: '600px',
                      }}
                    >
                      {item.body}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════ */}
      {/* CTA BAND                                          */}
      {/* ══════════════════════════════════════════════════ */}
      <section
        style={{
          backgroundColor: C.navy,
          padding: 'clamp(80px, 10vw, 120px) 32px',
        }}
      >
        <div
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <FadeIn>
            <p
              style={{
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: C.navyMuted,
                marginBottom: '20px',
              }}
            >
              Ready to query the industry's most guarded knowledge?
            </p>
            <h2
              style={{
                fontFamily: SERIF,
                fontSize: 'clamp(34px, 5vw, 58px)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.07,
                color: C.navyText,
                marginBottom: '44px',
              }}
            >
              Enter the platform.
            </h2>
            <Link
              to="/chat"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                padding: '17px 44px',
                backgroundColor: C.lime,
                color: C.navy,
                textDecoration: 'none',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                transition: 'opacity 0.15s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.88')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              Launch iMasons GPT
              <span style={{ fontSize: '17px', fontWeight: 400 }}>→</span>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════ */}
      {/* FOOTER                                            */}
      {/* ══════════════════════════════════════════════════ */}
      <footer
        style={{
          backgroundColor: C.navyDeep,
          padding: '36px 32px',
          borderTop: `1px solid ${C.navyMid}`,
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '22px',
                height: '22px',
                backgroundColor: C.navyMid,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div style={{ width: '8px', height: '8px', backgroundColor: C.lime }} />
            </div>
            <span
              style={{
                fontFamily: SERIF,
                fontSize: '13px',
                color: C.navyMuted,
                letterSpacing: '-0.01em',
              }}
            >
              iMasons GPT · Postgrad Edition
            </span>
          </div>
          <p style={{ fontSize: '11px', color: '#2a4a6a', letterSpacing: '0.02em' }}>
            Built on proprietary iMasons research. For academic and professional use only.
          </p>
        </div>
      </footer>
    </div>
  );
}
