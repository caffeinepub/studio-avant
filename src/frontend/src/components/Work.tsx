const projects = [
  {
    id: 1,
    title: "TERRA CAMPAIGN",
    category: "Brand Campaign",
    year: "2024",
    wide: true,
    gradient:
      "linear-gradient(135deg, oklch(0.12 0.02 90) 0%, oklch(0.22 0.04 140) 100%)",
    accent: "oklch(0.78 0.025 80)",
  },
  {
    id: 2,
    title: "OAK & IRON",
    category: "Brand Identity",
    year: "2024",
    tall: true,
    gradient:
      "linear-gradient(160deg, oklch(0.20 0.05 155) 0%, oklch(0.12 0.025 90) 100%)",
    accent: "oklch(0.78 0.025 80)",
  },
  {
    id: 3,
    title: "SOLSTICE EDITORIAL",
    category: "Editorial Design",
    year: "2023",
    gradient:
      "linear-gradient(110deg, oklch(0.15 0.015 80) 0%, oklch(0.25 0.05 145) 100%)",
    accent: "oklch(0.78 0.025 80)",
  },
  {
    id: 4,
    title: "NOVA BRAND IDENTITY",
    category: "Visual Identity",
    year: "2023",
    gradient:
      "linear-gradient(160deg, oklch(0.22 0.06 150) 0%, oklch(0.14 0.02 100) 100%)",
    accent: "oklch(0.744 0.025 79)",
  },
  {
    id: 5,
    title: "MERIDIAN PRINT",
    category: "Print Design",
    year: "2023",
    wide: true,
    gradient:
      "linear-gradient(130deg, oklch(0.16 0.03 100) 0%, oklch(0.28 0.065 148) 100%)",
    accent: "oklch(0.744 0.025 79)",
  },
  {
    id: 6,
    title: "CRAFT COLLECTIVE",
    category: "Art Direction",
    year: "2022",
    gradient:
      "linear-gradient(145deg, oklch(0.24 0.055 152) 0%, oklch(0.13 0.02 90) 100%)",
    accent: "oklch(0.78 0.025 80)",
  },
];

export default function Work() {
  return (
    <section
      id="work"
      style={{
        padding: "120px 48px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 64,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <span
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 72,
              color: "oklch(0.245 0.062 152)",
              lineHeight: 1,
            }}
          >
            SELECTED WORK
          </span>
          <sup
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 18,
              color: "oklch(0.245 0.062 152 / 0.5)",
              alignSelf: "flex-start",
              marginTop: 8,
            }}
          >
            (06)
          </sup>
        </div>
        <a
          href="#work"
          data-ocid="work.link"
          data-hoverable
          className="nav-link"
          style={{
            color: "oklch(0.245 0.062 152)",
            textDecoration: "none",
            borderBottom: "1px solid oklch(0.245 0.062 152)",
            paddingBottom: 2,
          }}
        >
          ALL PROJECTS →
        </a>
      </div>

      <div
        data-ocid="work.list"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(12, 1fr)",
          gridTemplateRows: "auto",
          gap: 3,
        }}
      >
        <ProjectCard
          project={projects[0]}
          style={{ gridColumn: "1 / 8", gridRow: "1" }}
          ocid="work.item.1"
        />
        <ProjectCard
          project={projects[1]}
          style={{ gridColumn: "8 / 13", gridRow: "1 / 3" }}
          tall
          ocid="work.item.2"
        />
        <ProjectCard
          project={projects[2]}
          style={{ gridColumn: "1 / 5", gridRow: "2" }}
          ocid="work.item.3"
        />
        <ProjectCard
          project={projects[3]}
          style={{ gridColumn: "5 / 8", gridRow: "2" }}
          ocid="work.item.4"
        />
        <ProjectCard
          project={projects[4]}
          style={{ gridColumn: "1 / 8", gridRow: "3" }}
          ocid="work.item.5"
        />
        <ProjectCard
          project={projects[5]}
          style={{ gridColumn: "8 / 13", gridRow: "3" }}
          ocid="work.item.6"
        />
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  style,
  tall,
  ocid,
}: {
  project: (typeof projects)[0];
  style: React.CSSProperties;
  tall?: boolean;
  ocid: string;
}) {
  const handleEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    (e.currentTarget as HTMLDivElement).style.opacity = "0.88";
  };
  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    (e.currentTarget as HTMLDivElement).style.opacity = "1";
  };

  return (
    <div
      data-ocid={ocid}
      data-hoverable
      style={{
        ...style,
        position: "relative",
        border: "2.5px solid oklch(0.245 0.062 152)",
        background: project.gradient,
        aspectRatio: tall ? undefined : "4/3",
        minHeight: tall ? "100%" : undefined,
        overflow: "hidden",
        cursor: "none",
        transition: "opacity 0.3s",
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.1'/%3E%3C/svg%3E")`,
          opacity: 0.6,
          pointerEvents: "none",
          mixBlendMode: "overlay",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 13,
          letterSpacing: "0.15em",
          color: project.accent,
          opacity: 0.5,
        }}
      >
        {String(project.id).padStart(2, "0")}
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "20px",
          background:
            "linear-gradient(to top, oklch(0.1 0.02 140 / 0.7) 0%, transparent 100%)",
        }}
      >
        <div
          style={{
            fontSize: 10,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: project.accent,
            opacity: 0.65,
            marginBottom: 6,
            fontWeight: 500,
          }}
        >
          {project.category} — {project.year}
        </div>
        <div className="card-label" style={{ color: project.accent }}>
          {project.title}
        </div>
      </div>
    </div>
  );
}
