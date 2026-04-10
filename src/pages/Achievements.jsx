import { useEffect, useRef } from "react";
import { achievements, hackathons, extracurricular, hobbies } from "../data/content";
import { Link } from "react-router-dom";

function AnimBox({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transition = `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`;
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return (
    <div ref={ref} style={{ opacity: 0, transform: "translateY(24px)" }} className={className}>
      {children}
    </div>
  );
}

const typeMeta = {
  hackathon: { label: "Hackathon", bg: "bg-gold/10", text: "text-gold-dark", border: "border-gold/30" },
  academic:  { label: "Academic",  bg: "bg-purple/10", text: "text-purple", border: "border-purple/30" },
  sports:    { label: "Sports",    bg: "bg-[#2E9E74]/10", text: "text-[#2E9E74]", border: "border-[#2E9E74]/30" },
  coding:    { label: "Coding",    bg: "bg-[#1A7EC8]/10", text: "text-[#1A7EC8]", border: "border-[#1A7EC8]/30" },
  competition: { label: "Competition", bg: "bg-[#E05A3A]/10", text: "text-[#E05A3A]", border: "border-[#E05A3A]/30" },
};

export default function Achievements() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-8">

      {/* Breadcrumb */}
      <p className="text-sm text-muted font-mono">
        <Link to="/" className="hover:text-ink">Home</Link> › Achievements
      </p>

      {/* Header */}
      <AnimBox>
        <div className="section-card p-8 md:p-12">
          <span className="text-xs font-mono text-muted">🏆 Achievements</span>
          <h1 className="font-display font-black text-4xl md:text-5xl text-ink mt-2 mb-4">
            Things I've earned,<br />
            <span className="text-gold">built for, and won.</span>
          </h1>
          <p className="text-ink-light max-w-2xl">
            A record of recognitions, badges, rankings, and competitions that mark my journey as a student engineer.
          </p>
          {/* Quick stats */}
          <div className="flex flex-wrap gap-8 mt-8">
            {[
              { num: "1", label: "Google Finalist" },
              { num: "🥉", label: "Academic Rank" },
              { num: "🥈", label: "Sports Win" },
              { num: "🔥", label: "LeetCode Badge" },
              { num: "8+", label: "Hackathons" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display font-black text-3xl text-gold">{s.num}</p>
                <p className="text-xs text-muted mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimBox>

      {/* Achievements — wins & badges only */}
      <AnimBox delay={100}>
        <div className="section-card p-8">
          <p className="text-xs font-mono text-muted mb-2">✦ Recognition</p>
          <h2 className="font-display font-bold text-2xl text-ink mb-6">Awards &amp; Badges</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((a, i) => {
              const meta = typeMeta[a.type] || typeMeta.competition;
              return (
                <AnimBox key={i} delay={i * 60}>
                  <div className={`p-5 rounded-2xl border card-hover flex flex-col gap-3 h-full
                    ${a.highlight
                      ? "border-gold bg-gold/5 ring-1 ring-gold/20"
                      : `${meta.bg} ${meta.border}`
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-2xl">{a.icon}</span>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${meta.bg} ${meta.text} border ${meta.border}`}>
                        {meta.label}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-ink text-sm leading-snug mb-1">{a.title}</h3>
                      <p className="text-xs text-ink-light leading-relaxed">{a.desc}</p>
                    </div>
                  </div>
                </AnimBox>
              );
            })}
          </div>
        </div>
      </AnimBox>

      {/* Hackathon Participations */}
      <AnimBox delay={200}>
        <div className="section-card p-8">
          <p className="text-xs font-mono text-muted mb-2">⚡ Hackathons</p>
          <h2 className="font-display font-bold text-2xl text-ink mb-6">Hackathons I've competed in</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {hackathons.map((h, i) => (
              <AnimBox key={i} delay={i * 40}>
                <div className={`flex items-center justify-between gap-4 px-5 py-4 rounded-xl border
                  ${h.highlight
                    ? "bg-gold/5 border-gold/40"
                    : "bg-lavender/40 border-lavender-dark"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full shrink-0 ${h.highlight ? "bg-gold" : "bg-muted/40"}`} />
                    <span className={`text-sm font-medium ${h.highlight ? "text-ink" : "text-ink-light"}`}>
                      {h.name}
                    </span>
                  </div>
                  <span className={`text-xs font-semibold shrink-0 px-3 py-1 rounded-full
                    ${h.highlight
                      ? "bg-gold text-ink"
                      : "bg-lavender-dark text-muted"
                    }`}
                  >
                    {h.result}
                  </span>
                </div>
              </AnimBox>
            ))}
          </div>
        </div>
      </AnimBox>

      {/* Extracurricular */}
      <AnimBox delay={280}>
        <div className="section-card p-8">
          <p className="text-xs font-mono text-muted mb-2">🎓 Leadership &amp; Co-curricular</p>
          <h2 className="font-display font-bold text-2xl text-ink mb-6">Beyond the keyboard</h2>
          <div className="space-y-4">
            {extracurricular.map((e, i) => (
              <AnimBox key={i} delay={i * 60}>
                <div className={`flex gap-4 p-5 rounded-2xl border
                  ${e.highlight
                    ? "border-gold bg-gold/5"
                    : "border-lavender-dark bg-lavender/30"
                  }`}
                >
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-lavender flex items-center justify-center text-xl font-black text-purple border border-lavender-dark">
                    {e.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-ink">{e.role}</p>
                    <p className="text-xs text-purple font-medium mb-1.5">{e.org}</p>
                    <p className="text-sm text-ink-light leading-relaxed">{e.desc}</p>
                  </div>
                </div>
              </AnimBox>
            ))}
          </div>
        </div>
      </AnimBox>

      {/* Hobbies */}
      <AnimBox delay={340}>
        <div className="section-card p-8">
          <p className="text-xs font-mono text-muted mb-2">☀️ Personal</p>
          <h2 className="font-display font-bold text-2xl text-ink mb-6">Hobbies &amp; Passions</h2>
          <div className="flex flex-wrap gap-4">
            {hobbies.map((h) => (
              <div
                key={h.label}
                className="flex items-center gap-3 bg-lavender px-5 py-3 rounded-2xl border border-lavender-dark card-hover cursor-default"
              >
                <span className="text-2xl">{h.emoji}</span>
                <span className="font-medium text-ink text-sm">{h.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 p-5 rounded-2xl bg-purple/5 border border-purple/20">
            <p className="text-sm text-ink-light">
              ✍️ I write <span className="text-purple font-semibold">poetry</span> in my free time — reflective, romantic, raw.{" "}
              <Link to="/poems" className="text-gold font-semibold underline underline-offset-2 hover:text-gold-dark transition-colors">
                Read my poems →
              </Link>
            </p>
          </div>
        </div>
      </AnimBox>

    </div>
  );
}
