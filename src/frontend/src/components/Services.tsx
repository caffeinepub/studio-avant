const services = [
  {
    num: "01",
    title: "Brand Identity",
    desc: "Comprehensive visual identity systems — logomarks, color languages, type hierarchies, and brand guidelines that endure across every touchpoint.",
  },
  {
    num: "02",
    title: "Art Direction",
    desc: "Visionary creative leadership for campaigns, editorial shoots, and multimedia productions. We shape the aesthetic narrative from concept to final frame.",
  },
  {
    num: "03",
    title: "Print & Editorial",
    desc: "Meticulously crafted publications, packaging, and print collateral. Tactile design that commands attention and rewards close reading.",
  },
  {
    num: "04",
    title: "Motion & Digital",
    desc: "Kinetic brand expressions for digital environments — motion graphics, interactive web experiences, and digital campaign assets.",
  },
  {
    num: "05",
    title: "Spatial Design",
    desc: "Immersive environments for retail, exhibitions, and branded spaces. Three-dimensional storytelling at architectural scale.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      style={{
        padding: "120px 48px",
        borderTop: "2px solid oklch(0.245 0.062 152)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: 80,
          alignItems: "start",
        }}
      >
        <div style={{ position: "sticky", top: 120 }}>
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
            WHAT WE DO
          </p>
          <div
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(52px, 6vw, 88px)",
              color: "oklch(0.245 0.062 152)",
              lineHeight: 0.9,
            }}
          >
            STUDIO
            <br />
            CAPA-
            <br />
            BILITIES
          </div>
        </div>

        <div>
          {services.map((s, i) => (
            <ServiceRow key={s.num} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceRow({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const handleEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    (e.currentTarget as HTMLDivElement).style.opacity = "0.7";
  };
  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    (e.currentTarget as HTMLDivElement).style.opacity = "1";
  };

  return (
    <div
      data-ocid={`services.item.${index + 1}`}
      data-hoverable
      style={{
        display: "grid",
        gridTemplateColumns: "60px 1fr",
        gap: 32,
        padding: "36px 0",
        borderBottom: "1px solid oklch(0.245 0.062 152 / 0.25)",
        transition: "opacity 0.2s",
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <span
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 14,
          letterSpacing: "0.1em",
          color: "oklch(0.245 0.062 152 / 0.4)",
          paddingTop: 4,
        }}
      >
        {service.num}
      </span>
      <div>
        <h3
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 36,
            letterSpacing: "0.03em",
            color: "oklch(0.245 0.062 152)",
            lineHeight: 1,
            marginBottom: 12,
          }}
        >
          {service.title}
        </h3>
        <p
          style={{
            fontSize: 15,
            lineHeight: 1.65,
            color: "oklch(0.245 0.062 152 / 0.65)",
            maxWidth: 520,
          }}
        >
          {service.desc}
        </p>
      </div>
    </div>
  );
}
