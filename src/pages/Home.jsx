import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { profile, projects, hobbies, extracurricular } from "../data/content";
import ProjectCard from "../components/ProjectCard";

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

const catLabels = {
  languages: "Languages",
  frameworks: "Frameworks",
  ai_ml: "AI / ML",
  tools: "Tools & DevOps",
};

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-8">

      {/* Breadcrumb */}
      <p className="text-sm text-muted font-mono">Home</p>

      {/* Hero Card */}
      <AnimBox>
        <div className="section-card p-8 md:p-12 flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <span className="inline-flex items-center gap-2 text-xs font-mono text-muted mb-4">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M8 1L10 6H15L11 9.5L12.5 15L8 11.5L3.5 15L5 9.5L1 6H6L8 1Z" fill="#F5A623" />
              </svg>
              Software Engineer · AI &amp; Systems Builder
            </span>
            <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-ink leading-tight mb-4">
              I build AI systems,<br />
              engineer products,<br />
              <span className="text-gold">and ship things.</span>
            </h1>
            <p className="text-ink-light leading-relaxed max-w-xl mb-6 text-base">
              {profile.bio}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {["Full-Stack Dev", "ML / AI", "Open Source", "Hackathons"].map((t) => (
                <span key={t} className="tag-pill border-gold text-gold-dark bg-gold/10 text-xs">{t}</span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/projects" className="btn-gold">View Projects →</Link>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn-outline">GitHub ↗</a>
              <Link to="/contact" className="btn-outline">Contact me</Link>
            </div>
          </div>

          {/* Profile card */}
          <div className="w-full md:w-56 shrink-0">
            <div className="bg-lavender rounded-2xl p-4 border border-lavender-dark">
              <div className="w-full aspect-square rounded-xl bg-gold/20 flex items-center justify-center mb-4 border-2 border-gold/40">
                <span className="font-display font-black text-6xl text-gold">SD</span>
              </div>
              <p className="font-semibold text-ink text-sm">{profile.name}</p>
              <p className="text-xs text-muted mt-0.5">{profile.tagline}</p>
              <hr className="my-3 border-lavender-dark" />
              <div className="space-y-1.5">
                {profile.stats.map((s) => (
                  <div key={s.label} className="flex justify-between text-xs">
                    <span className="text-muted">{s.label}</span>
                    <span className="font-medium text-ink">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AnimBox>

      {/* Social Links */}
      <AnimBox delay={100}>
        <div className="section-card p-5 flex flex-wrap gap-3 items-center">
          <span className="text-xs font-mono text-muted mr-2">Find me on →</span>
          {[
            { label: "GitHub", href: profile.links.github, cls: "bg-ink text-cream" },
            { label: "LinkedIn", href: profile.links.linkedin, cls: "bg-[#0077B5] text-white" },
            { label: "LeetCode", href: profile.links.leetcode, cls: "bg-[#FFA116] text-ink" },
            { label: "GeeksforGeeks", href: profile.links.gfg, cls: "bg-[#2F8D46] text-white" },
          ].map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
              className={`${l.cls} text-xs font-semibold px-4 py-2 rounded-full hover:opacity-80 transition-opacity`}>
              {l.label} ↗
            </a>
          ))}
        </div>
      </AnimBox>

      {/* Skills */}
      <AnimBox delay={150}>
        <div className="section-card p-8">
          <div className="flex items-center gap-2 text-xs font-mono text-muted mb-2">
            <span className="text-gold">&lt;/&gt;</span> Skills &amp; Technologies
          </div>
          <h2 className="font-display font-bold text-2xl text-ink mb-6">What I work with</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(profile.skills).map(([cat, items]) => (
              <div key={cat}>
                <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">
                  {catLabels[cat] || cat}
                </p>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item}
                      className={`text-xs px-3 py-1.5 rounded-lg border font-medium
                        ${item.includes("*")
                          ? "bg-gold/10 text-gold-dark border-gold/30 italic"
                          : "bg-lavender text-ink border-lavender-dark"
                        }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {profile.skillNote && (
            <p className="text-xs text-muted mt-5 font-mono">{profile.skillNote}</p>
          )}
        </div>
      </AnimBox>

      {/* Featured Projects */}
      <AnimBox delay={200}>
        <div className="section-card p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-muted mb-2">
                <span>⏱</span> Featured Projects
              </div>
              <h2 className="font-display font-bold text-2xl text-ink">Excerpt from case studies</h2>
            </div>
            <Link to="/projects" className="btn-gold text-sm">See all →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.filter((p) => p.featured).map((p) => (
              <ProjectCard key={p.id} project={p} featured />
            ))}
          </div>
        </div>
      </AnimBox>

      {/* Extracurricular */}
      <AnimBox delay={250}>
        <div className="section-card p-8">
          <div className="flex items-center gap-2 text-xs font-mono text-muted mb-2">
            <span>🎓</span> Leadership &amp; Co-curricular
          </div>
          <h2 className="font-display font-bold text-2xl text-ink mb-6">Beyond the keyboard</h2>
          <div className="space-y-4">
            {extracurricular.map((e, i) => (
              <div key={i} className={`flex gap-4 p-5 rounded-2xl border
                ${e.highlight ? "border-gold bg-gold/5" : "border-lavender-dark bg-lavender/30"}`}>
                <div className="w-10 h-10 shrink-0 rounded-xl bg-lavender flex items-center justify-center text-lg font-bold text-purple">
                  {e.icon}
                </div>
                <div>
                  <p className="font-semibold text-ink text-sm">{e.role}</p>
                  <p className="text-xs text-purple font-medium mb-1">{e.org}</p>
                  <p className="text-sm text-ink-light">{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimBox>

      {/* Hobbies */}
      <AnimBox delay={300}>
        <div className="section-card p-8">
          <div className="flex items-center gap-2 text-xs font-mono text-muted mb-2">
            <span>☀️</span> Outside of work
          </div>
          <h2 className="font-display font-bold text-2xl text-ink mb-6">Hobbies &amp; Interests</h2>
          <div className="flex flex-wrap gap-4">
            {hobbies.map((h) => (
              <div key={h.label}
                className="flex items-center gap-3 bg-lavender px-5 py-3 rounded-2xl border border-lavender-dark card-hover cursor-default">
                <span className="text-2xl">{h.emoji}</span>
                <span className="font-medium text-ink text-sm">{h.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 p-5 rounded-2xl bg-purple/5 border border-purple/20">
            <p className="text-sm text-ink-light">
              ✍️ I write <span className="text-purple font-semibold">poetry</span> between the code — reflective, romantic, raw.{" "}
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
