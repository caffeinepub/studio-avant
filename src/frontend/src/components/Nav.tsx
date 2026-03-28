import { useEffect, useState } from "react";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    (e.currentTarget as HTMLAnchorElement).style.opacity = "1";
  };
  const handleLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    (e.currentTarget as HTMLAnchorElement).style.opacity = "0.8";
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 500,
        transition: "background 0.4s ease, backdrop-filter 0.4s ease",
        background: scrolled ? "oklch(0.744 0.025 79 / 0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled
          ? "1px solid oklch(0.245 0.062 152 / 0.15)"
          : "none",
      }}
    >
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "22px 48px",
        }}
      >
        <a
          href="/"
          data-ocid="nav.link"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              background: "oklch(0.245 0.062 152)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 22,
                color: "oklch(0.744 0.025 79)",
                lineHeight: 1,
              }}
            >
              SA
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span
              style={{
                fontSize: 11,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "oklch(0.245 0.062 152)",
                fontWeight: 600,
              }}
            >
              +
            </span>
            <span
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 20,
                letterSpacing: "0.12em",
                color: "oklch(0.245 0.062 152)",
                lineHeight: 1,
              }}
            >
              STUDIO AVANT
            </span>
          </div>
        </a>

        <div style={{ display: "flex", gap: 36 }}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-ocid="nav.link"
              className="nav-link"
              style={{
                color: "oklch(0.245 0.062 152)",
                textDecoration: "none",
                opacity: 0.8,
                transition: "opacity 0.2s",
              }}
              onMouseEnter={handleEnter}
              onMouseLeave={handleLeave}
            >
              {l.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
