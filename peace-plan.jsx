import { useState, useEffect, useRef } from "react";

const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, isVisible];
};

const FadeSection = ({ children, delay = 0, direction = "up" }) => {
  const [ref, isVisible] = useInView(0.1);
  const transforms = {
    up: "translateY(60px)",
    left: "translateX(-60px)",
    right: "translateX(60px)",
    none: "translateY(30px)",
  };
  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translate(0,0)" : transforms[direction],
        transition: `all 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

const phases = [
  {
    num: "01",
    title: "Ceasefire",
    subtitle: "Year 0–1",
    desc: "UN takes over contested territories. BRICS supplies peacekeepers — Brazil and India lead. Russia withdraws heavy weapons. The guns go silent.",
    icon: "🕊️",
    color: "#4ECDC4",
  },
  {
    num: "02",
    title: "Referendum",
    subtitle: "Year 1–2",
    desc: "Oblast by oblast, the people decide: rejoin Ukraine, join Russia, or form the new neutral state. International observers guarantee integrity.",
    icon: "🗳️",
    color: "#FFE66D",
  },
  {
    num: "03",
    title: "State Formation",
    subtitle: "Year 2–4",
    desc: "Territories that vote for neutrality form a new country. Permanent neutrality in the constitution. Demilitarized. Dual language. A fresh start.",
    icon: "🏛️",
    color: "#FF6B6B",
  },
  {
    num: "04",
    title: "The Hub Goes Live",
    subtitle: "Year 3–10+",
    desc: "A tax-free innovation zone rises. Land sales fund Ukraine's reconstruction. The world's first geopolitically neutral tech ecosystem is born.",
    icon: "🚀",
    color: "#C4B5FD",
  },
];

const stakeholders = [
  {
    flag: "🇺🇦",
    name: "Ukraine",
    gets: "EU membership. Reconstruction fully funded. The war ends.",
    color: "#3B82F6",
  },
  {
    flag: "🇷🇺",
    name: "Russia",
    gets: "Sanctions relief. Hub access. Black Sea ports. A face-saving exit.",
    color: "#EF4444",
  },
  {
    flag: "🌍",
    name: "BRICS",
    gets: "Proves it can broker peace, not just trade. Europe/Asia foothold.",
    color: "#10B981",
  },
  {
    flag: "🇪🇺",
    name: "Europe",
    gets: "War ends. Refugees return. Energy stabilizes. Tech hub next door.",
    color: "#8B5CF6",
  },
];

const hardProblems = [
  { q: "Crimea?", a: "50-year Russian lease on Sevastopol — like Guantánamo, but consensual." },
  { q: "Rewarding aggression?", a: "The people themselves choose in a free vote. Russia gets nothing — a third party does." },
  { q: "Nuclear umbrella?", a: "France extends its deterrent to European NATO. The conversation is already happening." },
  { q: "Who brokers it?", a: "Brazil + India + Turkey troika. Non-aligned, credible, no military skin in the game." },
];

export default function PeacePlan() {
  const [scrollY, setScrollY] = useState(0);
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setHeroLoaded(true), 300);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{
      fontFamily: "'Playfair Display', Georgia, serif",
      background: "#0a0a0f",
      color: "#e8e6e1",
      minHeight: "100vh",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Space+Mono:wght@400;700&family=Sora:wght@300;400;600;700&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { background: #0a0a0f; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
        @keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        @keyframes scanline { 0% { top: -10%; } 100% { top: 110%; } }
        @keyframes grain { 0%, 100% { transform: translate(0, 0); } 10% { transform: translate(-2%, -2%); } 30% { transform: translate(1%, -1%); } 50% { transform: translate(-1%, 2%); } 70% { transform: translate(3%, 1%); } 90% { transform: translate(2%, -3%); } }
      `}</style>

      {/* Grain overlay */}
      <div style={{
        position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
        background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
        pointerEvents: "none", zIndex: 9999, opacity: 0.5,
      }} />

      {/* HERO */}
      <section style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        padding: "0 24px",
      }}>
        {/* Animated grid bg */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `
            linear-gradient(rgba(78,205,196,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(78,205,196,0.05) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          transform: `translateY(${scrollY * 0.15}px)`,
        }} />

        {/* Scanline */}
        <div style={{
          position: "absolute", left: 0, width: "100%", height: "2px",
          background: "linear-gradient(90deg, transparent, rgba(78,205,196,0.15), transparent)",
          animation: "scanline 4s linear infinite",
        }} />

        <div style={{
          opacity: heroLoaded ? 1 : 0,
          transform: heroLoaded ? "translateY(0)" : "translateY(40px)",
          transition: "all 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
          textAlign: "center",
          position: "relative",
          zIndex: 2,
        }}>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "11px",
            letterSpacing: "6px",
            textTransform: "uppercase",
            color: "#4ECDC4",
            marginBottom: "32px",
            animation: "pulse 3s infinite",
          }}>
            A Thought Experiment
          </div>

          <h1 style={{
            fontSize: "clamp(36px, 8vw, 80px)",
            fontWeight: 900,
            lineHeight: 1.05,
            maxWidth: "800px",
            background: "linear-gradient(135deg, #e8e6e1 0%, #4ECDC4 50%, #FFE66D 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: "28px",
          }}>
            What if we could engineer peace?
          </h1>

          <p style={{
            fontFamily: "'Sora', sans-serif",
            fontSize: "clamp(15px, 2.5vw, 19px)",
            fontWeight: 300,
            color: "#999",
            maxWidth: "520px",
            lineHeight: 1.7,
            margin: "0 auto 40px",
          }}>
            A plan to end the war in Ukraine by building the world's first geopolitically neutral innovation hub.
          </p>

          <div style={{
            width: "1px", height: "80px",
            background: "linear-gradient(to bottom, #4ECDC4, transparent)",
            margin: "0 auto",
            animation: "float 3s ease-in-out infinite",
          }} />
        </div>

        <div style={{
          position: "absolute", bottom: "30px",
          fontFamily: "'Space Mono', monospace",
          fontSize: "10px",
          letterSpacing: "3px",
          color: "#444",
          textTransform: "uppercase",
        }}>
          Scroll to explore ↓
        </div>
      </section>

      {/* THE IDEA */}
      <section style={{ padding: "120px 24px", maxWidth: "700px", margin: "0 auto" }}>
        <FadeSection>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "10px",
            letterSpacing: "5px",
            color: "#4ECDC4",
            textTransform: "uppercase",
            marginBottom: "24px",
          }}>The Idea</div>
          <h2 style={{ fontSize: "clamp(26px, 5vw, 42px)", fontWeight: 700, lineHeight: 1.2, marginBottom: "28px" }}>
            Create a new country from the contested territories.
          </h2>
          <p style={{
            fontFamily: "'Sora', sans-serif",
            fontSize: "16px",
            fontWeight: 300,
            color: "#888",
            lineHeight: 1.8,
          }}>
            A UN-governed, BRICS-backed, permanently neutral buffer state — with a Silicon Valley × Singapore tech hub at its center. Companies buy land to build there. The revenue rebuilds Ukraine. Innovation replaces destruction. Everyone wins something. Nobody wins everything.
          </p>
        </FadeSection>
      </section>

      {/* DIVIDER */}
      <div style={{
        height: "1px", maxWidth: "200px", margin: "0 auto",
        background: "linear-gradient(90deg, transparent, #4ECDC4, transparent)",
      }} />

      {/* 4 PHASES */}
      <section style={{ padding: "120px 24px", maxWidth: "800px", margin: "0 auto" }}>
        <FadeSection>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "10px",
            letterSpacing: "5px",
            color: "#4ECDC4",
            textTransform: "uppercase",
            marginBottom: "16px",
          }}>The Roadmap</div>
          <h2 style={{ fontSize: "clamp(26px, 5vw, 42px)", fontWeight: 700, marginBottom: "64px" }}>
            Four phases to peace.
          </h2>
        </FadeSection>

        <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          {phases.map((phase, i) => (
            <FadeSection key={i} delay={i * 0.1} direction={i % 2 === 0 ? "left" : "right"}>
              <div style={{
                display: "flex",
                gap: "24px",
                padding: "32px",
                borderRadius: "16px",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                backdropFilter: "blur(10px)",
                position: "relative",
                overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute", top: 0, left: 0, width: "3px", height: "100%",
                  background: phase.color,
                  borderRadius: "3px",
                }} />
                <div style={{
                  minWidth: "60px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "8px",
                }}>
                  <span style={{ fontSize: "32px" }}>{phase.icon}</span>
                  <span style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "28px",
                    fontWeight: 700,
                    color: phase.color,
                    opacity: 0.3,
                  }}>{phase.num}</span>
                </div>
                <div>
                  <h3 style={{
                    fontFamily: "'Sora', sans-serif",
                    fontSize: "20px",
                    fontWeight: 700,
                    marginBottom: "4px",
                    color: phase.color,
                  }}>{phase.title}</h3>
                  <div style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "10px",
                    letterSpacing: "2px",
                    color: "#555",
                    textTransform: "uppercase",
                    marginBottom: "12px",
                  }}>{phase.subtitle}</div>
                  <p style={{
                    fontFamily: "'Sora', sans-serif",
                    fontSize: "14px",
                    fontWeight: 300,
                    color: "#999",
                    lineHeight: 1.7,
                  }}>{phase.desc}</p>
                </div>
              </div>
            </FadeSection>
          ))}
        </div>
      </section>

      {/* THE HUB */}
      <section style={{
        padding: "120px 24px",
        background: "linear-gradient(180deg, transparent, rgba(78,205,196,0.03), transparent)",
        position: "relative",
      }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
          <FadeSection>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "10px",
              letterSpacing: "5px",
              color: "#C4B5FD",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}>The Killer Feature</div>
            <h2 style={{
              fontSize: "clamp(26px, 5vw, 42px)",
              fontWeight: 700,
              marginBottom: "28px",
              background: "linear-gradient(135deg, #C4B5FD, #4ECDC4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              A DMZ for Innovation
            </h2>
          </FadeSection>

          <FadeSection delay={0.15}>
            <p style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: "16px",
              fontWeight: 300,
              color: "#888",
              lineHeight: 1.8,
              marginBottom: "48px",
            }}>
              The only place on Earth where American, Chinese, European, Indian, and Brazilian tech companies can co-locate and build — without geopolitical friction.
            </p>
          </FadeSection>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "16px",
            textAlign: "left",
          }}>
            {[
              { label: "Corporate Tax", value: "0%", sub: "for 10 years" },
              { label: "Hiring Rule", value: "30%+", sub: "local or regional hires" },
              { label: "Sandbox", value: "AI · Bio · Fin", sub: "Singapore-style regulation" },
              { label: "University", value: "New", sub: "KAUST-scale, land-sale funded" },
            ].map((item, i) => (
              <FadeSection key={i} delay={0.1 + i * 0.1}>
                <div style={{
                  padding: "24px",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}>
                  <div style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "10px",
                    letterSpacing: "2px",
                    color: "#555",
                    textTransform: "uppercase",
                    marginBottom: "8px",
                  }}>{item.label}</div>
                  <div style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "28px",
                    fontWeight: 900,
                    color: "#4ECDC4",
                    marginBottom: "4px",
                  }}>{item.value}</div>
                  <div style={{
                    fontFamily: "'Sora', sans-serif",
                    fontSize: "12px",
                    color: "#666",
                  }}>{item.sub}</div>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT EACH SIDE GETS */}
      <section style={{ padding: "120px 24px", maxWidth: "800px", margin: "0 auto" }}>
        <FadeSection>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "10px",
            letterSpacing: "5px",
            color: "#FFE66D",
            textTransform: "uppercase",
            marginBottom: "16px",
          }}>The Exchange</div>
          <h2 style={{ fontSize: "clamp(26px, 5vw, 42px)", fontWeight: 700, marginBottom: "20px" }}>
            Nobody wins everything.
          </h2>
          <p style={{
            fontFamily: "'Sora', sans-serif",
            fontSize: "22px",
            fontWeight: 300,
            color: "#FFE66D",
            marginBottom: "64px",
            opacity: 0.8,
          }}>
            Everybody wins something.
          </p>
        </FadeSection>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {stakeholders.map((s, i) => (
            <FadeSection key={i} delay={i * 0.1}>
              <div style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "20px",
                padding: "28px",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${s.color}15`,
                borderLeft: `3px solid ${s.color}`,
              }}>
                <span style={{ fontSize: "32px", lineHeight: 1 }}>{s.flag}</span>
                <div>
                  <h3 style={{
                    fontFamily: "'Sora', sans-serif",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: s.color,
                    marginBottom: "6px",
                  }}>{s.name}</h3>
                  <p style={{
                    fontFamily: "'Sora', sans-serif",
                    fontSize: "14px",
                    fontWeight: 300,
                    color: "#999",
                    lineHeight: 1.6,
                  }}>{s.gets}</p>
                </div>
              </div>
            </FadeSection>
          ))}
        </div>
      </section>

      {/* HARD PROBLEMS */}
      <section style={{
        padding: "120px 24px",
        background: "linear-gradient(180deg, transparent, rgba(255,107,107,0.03), transparent)",
      }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <FadeSection>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "10px",
              letterSpacing: "5px",
              color: "#FF6B6B",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}>The Hard Part</div>
            <h2 style={{ fontSize: "clamp(26px, 5vw, 42px)", fontWeight: 700, marginBottom: "16px" }}>
              This breaks on four things.
            </h2>
            <p style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: "15px",
              fontWeight: 300,
              color: "#666",
              marginBottom: "56px",
              lineHeight: 1.7,
            }}>
              I'm not naive. Here are the problems — and possible answers.
            </p>
          </FadeSection>

          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {hardProblems.map((hp, i) => (
              <FadeSection key={i} delay={i * 0.12}>
                <div style={{
                  padding: "28px",
                  borderRadius: "14px",
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,107,107,0.1)",
                }}>
                  <h4 style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#FF6B6B",
                    marginBottom: "10px",
                  }}>{hp.q}</h4>
                  <p style={{
                    fontFamily: "'Sora', sans-serif",
                    fontSize: "14px",
                    fontWeight: 300,
                    color: "#999",
                    lineHeight: 1.7,
                  }}>{hp.a}</p>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / CLOSING */}
      <section style={{
        padding: "160px 24px",
        textAlign: "center",
        position: "relative",
      }}>
        <FadeSection>
          <h2 style={{
            fontSize: "clamp(28px, 6vw, 56px)",
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: "28px",
            background: "linear-gradient(135deg, #FFE66D, #FF6B6B, #C4B5FD, #4ECDC4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
            Naive fantasy — or the only exit left?
          </h2>
          <p style={{
            fontFamily: "'Sora', sans-serif",
            fontSize: "16px",
            fontWeight: 300,
            color: "#555",
            maxWidth: "400px",
            margin: "0 auto 40px",
            lineHeight: 1.7,
          }}>
            The world won't get peace by doing the same things that started the war.
          </p>
          <div style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "11px",
            letterSpacing: "4px",
            color: "#333",
            textTransform: "uppercase",
          }}>
            What are we missing? Let's talk.
          </div>
        </FadeSection>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "40px 24px",
        textAlign: "center",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}>
        <p style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "10px",
          letterSpacing: "3px",
          color: "#333",
          textTransform: "uppercase",
        }}>
          A thought experiment · 2026
        </p>
      </footer>
    </div>
  );
}
