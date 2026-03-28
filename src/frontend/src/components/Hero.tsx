import { useEffect, useRef } from "react";

export default function Hero() {
  const headlineRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf: number;
    const onScroll = () => {
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (headlineRef.current) {
          headlineRef.current.style.transform = `translateY(${-0.15 * y}px)`;
        }
        if (imageRef.current) {
          imageRef.current.style.transform = `translateY(${-0.08 * y}px)`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const handleWorkEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    (e.currentTarget as HTMLAnchorElement).style.opacity = "0.85";
  };
  const handleWorkLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    (e.currentTarget as HTMLAnchorElement).style.opacity = "1";
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        paddingTop: 140,
        paddingBottom: 80,
        paddingLeft: 48,
        paddingRight: 48,
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "60fr 40fr",
          gap: 48,
          alignItems: "center",
          width: "100%",
        }}
      >
        {/* Left: Headline */}
        <div ref={headlineRef} style={{ willChange: "transform" }}>
          <p
            className="nav-link"
            style={{
              color: "oklch(0.245 0.062 152 / 0.55)",
              marginBottom: 24,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: 32,
                height: 1,
                background: "oklch(0.245 0.062 152 / 0.55)",
              }}
            />
            PREMIUM CREATIVE STUDIO — EST. 2016
          </p>
          <div className="hero-headline">
            <div>RAW</div>
            <div>CREATIVITY,</div>
            <div>DISTINCTIVE</div>
            <div>BRANDING</div>
          </div>
          <div
            style={{
              marginTop: 48,
              display: "flex",
              gap: 24,
              alignItems: "center",
            }}
          >
            <a
              href="#work"
              data-ocid="hero.primary_button"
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
              onMouseEnter={handleWorkEnter}
              onMouseLeave={handleWorkLeave}
            >
              VIEW SELECTED WORK
              <span style={{ fontSize: 20 }}>→</span>
            </a>
            <a
              href="#studio"
              data-ocid="hero.secondary_button"
              data-hoverable
              className="nav-link"
              style={{
                color: "oklch(0.245 0.062 152)",
                textDecoration: "none",
                borderBottom: "1px solid oklch(0.245 0.062 152)",
                paddingBottom: 2,
              }}
            >
              OUR STORY
            </a>
          </div>
        </div>

        {/* Right: Framed image */}
        <div ref={imageRef} style={{ willChange: "transform" }}>
          <div
            className="cut-corner grain-image"
            style={{
              background:
                "linear-gradient(145deg, oklch(0.18 0.055 152) 0%, oklch(0.28 0.07 155) 40%, oklch(0.15 0.04 160) 70%, oklch(0.22 0.06 145) 100%)",
              border: "3px solid oklch(0.245 0.062 152)",
              aspectRatio: "3/4",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(ellipse at 30% 20%, oklch(0.35 0.05 140 / 0.4) 0%, transparent 60%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(ellipse at 75% 80%, oklch(0.55 0.03 90 / 0.2) 0%, transparent 55%)",
              }}
            />
            <svg
              role="img"
              aria-label="Abstract decorative lines"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                opacity: 0.15,
              }}
              viewBox="0 0 300 400"
              preserveAspectRatio="xMidYMid slice"
            >
              <title>Abstract decorative lines</title>
              <line
                x1="20"
                y1="0"
                x2="20"
                y2="400"
                stroke="oklch(0.78 0.025 80)"
                strokeWidth="0.5"
              />
              <line
                x1="60"
                y1="0"
                x2="60"
                y2="400"
                stroke="oklch(0.78 0.025 80)"
                strokeWidth="0.5"
              />
              <line
                x1="0"
                y1="80"
                x2="300"
                y2="80"
                stroke="oklch(0.78 0.025 80)"
                strokeWidth="0.5"
              />
              <line
                x1="0"
                y1="200"
                x2="300"
                y2="200"
                stroke="oklch(0.78 0.025 80)"
                strokeWidth="0.5"
              />
              <circle
                cx="60"
                cy="80"
                r="40"
                fill="none"
                stroke="oklch(0.78 0.025 80)"
                strokeWidth="0.5"
              />
              <circle
                cx="200"
                cy="300"
                r="80"
                fill="none"
                stroke="oklch(0.78 0.025 80)"
                strokeWidth="0.5"
              />
            </svg>
            <div
              style={{
                position: "absolute",
                bottom: 24,
                left: 24,
              }}
            >
              <div
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 13,
                  letterSpacing: "0.2em",
                  color: "oklch(0.78 0.025 80)",
                  opacity: 0.7,
                  marginBottom: 4,
                }}
              >
                2024 PORTFOLIO
              </div>
              <div
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 28,
                  letterSpacing: "0.05em",
                  color: "oklch(0.78 0.025 80)",
                  lineHeight: 1,
                }}
              >
                STUDIO AVANT
              </div>
            </div>
          </div>
          <div
            style={{
              position: "relative",
              marginTop: -24,
              marginRight: -24,
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <div
              style={{
                background: "oklch(0.744 0.025 79)",
                border: "2px solid oklch(0.245 0.062 152)",
                padding: "12px 20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <span
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 36,
                  color: "oklch(0.245 0.062 152)",
                  lineHeight: 1,
                }}
              >
                14+
              </span>
              <span
                style={{
                  fontSize: 10,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "oklch(0.245 0.062 152 / 0.6)",
                }}
              >
                AWARD WINS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
