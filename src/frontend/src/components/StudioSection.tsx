export default function StudioSection() {
  return (
    <section
      id="studio"
      style={{
        padding: "120px 48px",
        background: "oklch(0.245 0.062 152)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background texture */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")`,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "center",
          position: "relative",
        }}
      >
        {/* Left: pull quote */}
        <div>
          <div
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(52px, 7vw, 96px)",
              color: "oklch(0.744 0.025 79)",
              lineHeight: 0.9,
              marginBottom: 40,
            }}
          >
            "WE CRAFT
            <br />
            IDENTITIES
            <br />
            THAT OUTLAST
            <br />
            THE MOMENT."
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                background: "oklch(0.744 0.025 79)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 18,
                  color: "oklch(0.245 0.062 152)",
                }}
              >
                SA
              </span>
            </div>
            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "oklch(0.78 0.025 80)",
                  letterSpacing: "0.06em",
                }}
              >
                MARC DEVEREAUX
              </div>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "oklch(0.78 0.025 80 / 0.55)",
                }}
              >
                Founder & Creative Director
              </div>
            </div>
          </div>
        </div>

        {/* Right: about text */}
        <div>
          <p
            className="nav-link"
            style={{
              color: "oklch(0.78 0.025 80 / 0.55)",
              marginBottom: 20,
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
                background: "oklch(0.78 0.025 80 / 0.55)",
              }}
            />
            ABOUT THE STUDIO
          </p>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.7,
              color: "oklch(0.78 0.025 80 / 0.8)",
              marginBottom: 24,
            }}
          >
            Studio Avant is an independent creative studio founded in 2016 by
            Marc Devereaux. We operate at the intersection of strategy and
            aesthetics, building brand identities for clients who refuse to be
            ordinary.
          </p>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: "oklch(0.78 0.025 80 / 0.55)",
              marginBottom: 48,
            }}
          >
            Our practice spans visual identity, art direction, print, digital,
            and spatial design. We work with a handpicked roster of 8–12 clients
            per year — deep immersion, not shallow output.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 24,
              borderTop: "1px solid oklch(0.78 0.025 80 / 0.2)",
              paddingTop: 32,
            }}
          >
            {[
              ["140+", "Projects"],
              ["08", "Awards '24"],
              ["12", "Years Active"],
            ].map(([num, label]) => (
              <div key={label}>
                <div
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 44,
                    color: "oklch(0.744 0.025 79)",
                    lineHeight: 1,
                  }}
                >
                  {num}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "oklch(0.78 0.025 80 / 0.45)",
                    marginTop: 4,
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
