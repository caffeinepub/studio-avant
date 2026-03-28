const socials = ["Instagram", "Behance", "LinkedIn", "Twitter / X"];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  const handleCtaEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    (e.currentTarget as HTMLAnchorElement).style.opacity = "0.85";
  };
  const handleCtaLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    (e.currentTarget as HTMLAnchorElement).style.opacity = "1";
  };
  const handleSocialEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    (e.currentTarget as HTMLAnchorElement).style.opacity = "1";
  };
  const handleSocialLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    (e.currentTarget as HTMLAnchorElement).style.opacity = "0.6";
  };

  return (
    <footer
      id="contact"
      style={{
        padding: "80px 48px 40px",
        borderTop: "2px solid oklch(0.245 0.062 152)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 48,
          alignItems: "end",
          marginBottom: 80,
        }}
      >
        <div>
          <p
            className="nav-link"
            style={{
              color: "oklch(0.245 0.062 152 / 0.5)",
              marginBottom: 16,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: 24,
                height: 1,
                background: "oklch(0.245 0.062 152 / 0.5)",
              }}
            />
            START A PROJECT
          </p>
          <div
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(48px, 7vw, 100px)",
              color: "oklch(0.245 0.062 152)",
              lineHeight: 0.9,
              marginBottom: 32,
            }}
          >
            LET'S BUILD
            <br />
            SOMETHING
            <br />
            REMARKABLE.
          </div>
          <a
            href="mailto:hello@studioavant.co"
            data-ocid="footer.link"
            data-hoverable
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              background: "oklch(0.245 0.062 152)",
              color: "oklch(0.744 0.025 79)",
              padding: "14px 32px",
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 18,
              letterSpacing: "0.1em",
              textDecoration: "none",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={handleCtaEnter}
            onMouseLeave={handleCtaLeave}
          >
            HELLO@STUDIOAVANT.CO →
          </a>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            alignItems: "flex-end",
          }}
        >
          {socials.map((s) => (
            <a
              key={s}
              href="https://studioavant.co"
              data-ocid="footer.link"
              data-hoverable
              className="nav-link"
              style={{
                color: "oklch(0.245 0.062 152)",
                textDecoration: "none",
                opacity: 0.6,
                transition: "opacity 0.2s",
              }}
              onMouseEnter={handleSocialEnter}
              onMouseLeave={handleSocialLeave}
            >
              {s}
            </a>
          ))}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid oklch(0.245 0.062 152 / 0.2)",
          paddingTop: 24,
        }}
      >
        <div
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 18,
            letterSpacing: "0.1em",
            color: "oklch(0.245 0.062 152)",
          }}
        >
          STUDIO AVANT — {year}
        </div>
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: 11,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "oklch(0.245 0.062 152 / 0.45)",
            textDecoration: "none",
          }}
        >
          © {year}. Built with ♥ using caffeine.ai
        </a>
        <div
          className="nav-link"
          style={{ color: "oklch(0.245 0.062 152 / 0.4)" }}
        >
          PARIS — LONDON — NYC
        </div>
      </div>
    </footer>
  );
}
