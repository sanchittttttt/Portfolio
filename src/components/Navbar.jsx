import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { to: "/", label: "About me" },
    { to: "/projects", label: "Projects" },
    { to: "/achievements", label: "Achievements" },
    { to: "/poems", label: "Poems ✦" },
    { to: "/contact", label: "Contact" },
  ];

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-gold shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-display font-black text-2xl tracking-tight text-ink leading-none">
          SANCHIT<br />
          <span className="text-ink/50 text-xl">.DEV</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1.5">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-4 py-2 rounded-full font-body text-sm transition-all border border-transparent
                ${isActive(l.to)
                  ? "bg-lavender border-lavender-dark text-ink font-semibold"
                  : "text-ink hover:bg-black/10"
                }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Resume CTA */}
        <a
          href="https://drive.google.com/file/d/1G8qBpjjpWyjc4HGij6zwH8Gvq5oWrJj1/view?usp=drivesdk"
          target="_blank"
          rel="noreferrer"
          className="hidden md:inline-flex items-center gap-2 bg-ink text-cream px-5 py-2 rounded-full text-sm font-semibold hover:bg-ink/80 transition-colors"
        >
          Resume ↗
        </a>

        {/* Mobile hamburger */}
        <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={`block w-6 h-0.5 bg-ink transition-transform duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-ink transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-ink transition-transform duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-gold border-t border-black/10 px-6 py-4 flex flex-col gap-2">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setMenuOpen(false)}
              className={`px-4 py-2.5 rounded-xl font-medium text-sm ${
                isActive(l.to) ? "bg-lavender text-ink" : "text-ink hover:bg-black/10"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://drive.google.com/file/d/1G8qBpjjpWyjc4HGij6zwH8Gvq5oWrJj1/view?usp=drivesdk"
            target="_blank"
            rel="noreferrer"
            className="btn-gold mt-2 justify-center text-sm"
          >
            Resume ↗
          </a>
        </div>
      )}
    </header>
  );
}
