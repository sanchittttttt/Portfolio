import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream py-10 mt-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-display font-black text-xl text-gold">SANCHIT.DEV</p>
          <p className="text-sm text-cream/50 mt-1">Software Engineer | AI & Systems Builder</p>
        </div>
        <div className="flex items-center gap-5">
          {[
            { label: "GitHub", href: profile.links.github },
            { label: "LinkedIn", href: profile.links.linkedin },
            { label: "LeetCode", href: profile.links.leetcode },
            { label: "GFG", href: profile.links.gfg },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-cream/60 hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
        <p className="text-xs text-cream/30">© 2025 Sanchit Dubbewar</p>
      </div>
    </footer>
  );
}
