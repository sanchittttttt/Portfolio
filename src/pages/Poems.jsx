import { useEffect, useRef, useState } from "react";
import { poems } from "../data/content";
import { Link } from "react-router-dom";

function AnimBox({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transition = `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`;
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          obs.disconnect();
        }
      },
      { threshold: 0.08 }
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

function PoemCard({ poem, index }) {
  const [expanded, setExpanded] = useState(false);
  const lines = poem.lines.split("\n");
  const preview = lines.slice(0, 6).join("\n");
  const hasMore = lines.length > 6;

  return (
    <AnimBox delay={index * 100}>
      <div
        className="section-card overflow-hidden card-hover"
        style={{ borderLeft: `4px solid ${poem.moodColor}` }}
      >
        {/* Header band */}
        <div
          className="px-7 pt-6 pb-4 flex items-center justify-between gap-4"
          style={{ background: poem.moodBg }}
        >
          <div>
            <h2 className="font-display font-black text-xl text-ink leading-tight">
              {poem.title}
            </h2>
            <span
              className="inline-block mt-1.5 text-xs font-semibold px-3 py-1 rounded-full"
              style={{
                background: poem.moodColor + "22",
                color: poem.moodColor,
                border: `1px solid ${poem.moodColor}44`,
              }}
            >
              {poem.mood}
            </span>
          </div>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0"
            style={{ background: poem.moodColor + "22", color: poem.moodColor }}
          >
            ✦
          </div>
        </div>

        {/* Poem text */}
        <div className="px-7 py-6">
          <pre
            className="font-body text-sm text-ink-light leading-relaxed whitespace-pre-wrap"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {expanded || !hasMore ? poem.lines : preview + "\n…"}
          </pre>

          <div className="flex items-center justify-between mt-5">
            <p className="text-xs text-muted font-mono">— Sanchit</p>
            {hasMore && (
              <button
                onClick={() => setExpanded((e) => !e)}
                className="text-xs font-semibold px-4 py-2 rounded-full border transition-all"
                style={{
                  borderColor: poem.moodColor + "55",
                  color: poem.moodColor,
                  background: poem.moodBg,
                }}
              >
                {expanded ? "Show less ↑" : "Read full poem ↓"}
              </button>
            )}
          </div>
        </div>
      </div>
    </AnimBox>
  );
}

export default function Poems() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">

      {/* Breadcrumb */}
      <p className="text-sm text-muted font-mono">
        <Link to="/" className="hover:text-ink">Home</Link> › Poems
      </p>

      {/* Header */}
      <AnimBox>
        <div className="section-card p-8 md:p-12">
          <span className="text-xs font-mono text-muted">✍️ Creative Writing</span>
          <h1 className="font-display font-black text-4xl md:text-5xl text-ink mt-2 mb-4">
            Words I've written<br />
            <span className="text-gold">between the code.</span>
          </h1>
          <p className="text-ink-light max-w-xl leading-relaxed">
            Poetry has always been my quiet space — where I process what logic can't explain. These are some pieces I've written across different seasons of life.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            {[...new Set(poems.map((p) => p.mood))].map((mood) => {
              const p = poems.find((pm) => pm.mood === mood);
              return (
                <span
                  key={mood}
                  className="tag-pill text-xs"
                  style={{ borderColor: p.moodColor, color: p.moodColor, background: p.moodBg }}
                >
                  {mood}
                </span>
              );
            })}
          </div>
        </div>
      </AnimBox>

      {/* Poems */}
      <div className="space-y-6">
        {poems.map((poem, i) => (
          <PoemCard key={poem.title} poem={poem} index={i} />
        ))}
      </div>

      {/* Closing note */}
      <AnimBox delay={200}>
        <div className="section-card p-8 text-center">
          <div className="text-3xl mb-4">📷</div>
          <h3 className="font-display font-bold text-xl text-ink mb-2">Photography too</h3>
          <p className="text-sm text-ink-light max-w-md mx-auto">
            Besides writing, I love capturing moments through the lens. Feel free to reach out if you'd like to see my photography work.
          </p>
          <Link to="/contact" className="btn-gold mt-5 inline-flex">
            Get in touch →
          </Link>
        </div>
      </AnimBox>

    </div>
  );
}
