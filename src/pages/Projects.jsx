import { useEffect, useRef } from "react";
import { projects } from "../data/content";
import ProjectCard from "../components/ProjectCard";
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

export default function Projects() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-8">
      {/* Breadcrumb */}
      <p className="text-sm text-muted font-mono">
        <Link to="/" className="hover:text-ink">Home</Link> › Projects
      </p>

      {/* Header */}
      <AnimBox>
        <div className="section-card p-8 md:p-12">
          <span className="text-xs font-mono text-muted">⏱ Projects</span>
          <h1 className="font-display font-black text-4xl md:text-5xl text-ink mt-2 mb-4">
            Collection of case studies<br />&amp; explorations
          </h1>
          <p className="text-ink-light max-w-2xl">
            A mix of AI-powered systems, full-stack applications, and domain-specific tools — built for real problems and sharpened through hackathons and independent exploration.
          </p>
        </div>
      </AnimBox>

      {/* Featured */}
      <AnimBox delay={100}>
        <div className="section-card p-8">
          <p className="text-xs font-mono text-muted mb-2">✦ Featured</p>
          <h2 className="font-display font-bold text-2xl text-ink mb-6">Flagship Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.filter((p) => p.featured).map((p, i) => (
              <AnimBox key={p.id} delay={i * 80}>
                <ProjectCard project={p} featured />
              </AnimBox>
            ))}
          </div>
        </div>
      </AnimBox>

      {/* Other */}
      <AnimBox delay={200}>
        <div className="section-card p-8">
          <p className="text-xs font-mono text-muted mb-2">◎ More work</p>
          <h2 className="font-display font-bold text-2xl text-ink mb-6">Other Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.filter((p) => !p.featured).map((p, i) => (
              <AnimBox key={p.id} delay={i * 80}>
                <ProjectCard project={p} />
              </AnimBox>
            ))}
          </div>
        </div>
      </AnimBox>

      {/* GitHub CTA */}
      <AnimBox delay={300}>
        <div className="section-card p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-xl text-ink">More on GitHub</h3>
            <p className="text-sm text-muted mt-1">Explore all my repositories, contributions and open-source work.</p>
          </div>
          <a
            href="https://github.com/sanchittttttt"
            target="_blank"
            rel="noreferrer"
            className="btn-gold shrink-0"
          >
            GitHub Profile ↗
          </a>
        </div>
      </AnimBox>
    </div>
  );
}
