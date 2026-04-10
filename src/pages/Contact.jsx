import { useEffect, useRef, useState } from "react";
import { profile } from "../data/content";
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

export default function Contact() {
  const [form, setForm] = useState({ email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [charCount, setCharCount] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (name === "message") setCharCount(value.length);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailto = `mailto:sanchit@email.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(form.message + "\n\nFrom: " + form.email)}`;
    window.open(mailto);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-8">
      {/* Breadcrumb */}
      <p className="text-sm text-muted font-mono">
        <Link to="/" className="hover:text-ink">Home</Link> › Contact
      </p>

      {/* Header */}
      <AnimBox>
        <div className="section-card p-8 md:p-12">
          <span className="text-xs font-mono text-muted">✉️ Contact</span>
          <h1 className="font-display font-black text-4xl md:text-5xl text-ink mt-2 mb-4">
            Direct channel<br />
            <span className="text-gold">to talk to me</span>
          </h1>
          <p className="text-ink-light max-w-xl">
            Whether it's a collaboration, opportunity, question, or just saying hi — I'd love to hear from you.
          </p>
        </div>
      </AnimBox>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <AnimBox delay={100} className="lg:col-span-2">
          <div className="section-card p-8">
            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center text-3xl mb-4">✓</div>
                <h3 className="font-display font-bold text-xl text-ink">Message sent!</h3>
                <p className="text-sm text-muted mt-2">Your mail client should have opened. Talk soon!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Your email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-lavender-dark bg-lavender/30 text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Examples: collaboration, opportunity, hello"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-lavender-dark bg-lavender/30 text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write the context of your message here."
                    required
                    rows={7}
                    maxLength={800}
                    className="w-full px-4 py-3 rounded-xl border border-lavender-dark bg-lavender/30 text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all text-sm resize-none"
                  />
                  <div className="text-right text-xs text-muted mt-1">{charCount} / 800</div>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setForm({ email: "", subject: "", message: "" })}
                    className="btn-outline"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-gold">
                    Send message →
                  </button>
                </div>
              </form>
            )}
          </div>
        </AnimBox>

        {/* Sidebar links */}
        <AnimBox delay={200}>
          <div className="space-y-4">
            <div className="section-card p-6">
              <p className="text-xs font-mono text-muted mb-4">🔗 Find me on</p>
              <div className="space-y-3">
                {[
                  { label: "GitHub", href: profile.links.github, icon: "⌥", sub: "@sanchittttttt" },
                  { label: "LinkedIn", href: profile.links.linkedin, icon: "in", sub: "sanchit-dubbewar" },
                  { label: "LeetCode", href: profile.links.leetcode, icon: "LC", sub: "@sanchittttttt_" },
                  { label: "GeeksforGeeks", href: profile.links.gfg, icon: "GG", sub: "sanchitduy1v5" },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-lavender transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-gold/20 flex items-center justify-center text-xs font-black text-gold-dark shrink-0">
                      {l.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ink group-hover:text-gold transition-colors">{l.label}</p>
                      <p className="text-xs text-muted">{l.sub}</p>
                    </div>
                    <span className="ml-auto text-muted text-xs group-hover:text-gold transition-colors">↗</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="section-card p-6">
              <p className="text-xs font-mono text-muted mb-3">📍 Location</p>
              <p className="font-medium text-ink">Pune, Maharashtra, India</p>
              <p className="text-xs text-muted mt-1">Open to remote & hybrid opportunities</p>
            </div>

            <div className="section-card p-6">
              <p className="text-xs font-mono text-muted mb-3">📄 Resume</p>
              <p className="text-sm text-ink-light mb-3">Download my latest resume to know more about my experience and skills.</p>
              <a href={profile.links.resume} className="btn-gold text-sm w-full justify-center">
                Download Resume ↓
              </a>
            </div>
          </div>
        </AnimBox>
      </div>
    </div>
  );
}
