import { portfolio } from "@/data/portfolio";

const highlightStack = portfolio.coreStack.slice(0, 6);

export function renderOgCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        backgroundColor: "#070b14",
        backgroundImage:
          "radial-gradient(circle at 85% 18%, rgba(47, 107, 240, 0.28), transparent 46%), radial-gradient(circle at 18% 88%, rgba(76, 195, 232, 0.16), transparent 44%)",
        color: "#e7ecf4",
        fontFamily: "sans-serif",
      }}
    >
      {/* Top row: monogram + availability pill */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              backgroundColor: "#2f6bf0",
              color: "#ffffff",
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            {portfolio.initials}
          </div>
          <span
            style={{
              fontSize: "22px",
              fontWeight: 600,
              color: "#e7ecf4",
            }}
          >
            {portfolio.brand}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "10px 20px",
            borderRadius: "9999px",
            backgroundColor: "rgba(60, 207, 145, 0.12)",
            border: "1px solid rgba(60, 207, 145, 0.35)",
            color: "#3ccf91",
            fontSize: "18px",
            fontWeight: 600,
          }}
        >
          <span
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "9999px",
              backgroundColor: "#3ccf91",
            }}
          />
          {portfolio.availableFor}
        </div>
      </div>

      {/* Main content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <div
          style={{
            fontSize: "68px",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.06,
            color: "#ffffff",
          }}
        >
          {portfolio.name}
        </div>
        <div
          style={{
            fontSize: "32px",
            fontWeight: 600,
            lineHeight: 1.3,
            color: "#7aa5ff",
          }}
        >
          {portfolio.headline}
        </div>
        <div
          style={{
            fontSize: "22px",
            lineHeight: 1.5,
            color: "#94a0b3",
            maxWidth: "900px",
          }}
        >
          Building fast, accessible full-stack web products with Next.js,
          TypeScript, Node.js, PostgreSQL &amp; MongoDB.
        </div>
      </div>

      {/* Footer row: stack pills + location */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          paddingTop: "24px",
          borderTop: "1px solid rgba(148, 163, 184, 0.16)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {highlightStack.map((tech) => (
            <span
              key={tech}
              style={{
                padding: "8px 16px",
                borderRadius: "9999px",
                backgroundColor: "#0d1320",
                border: "1px solid rgba(122, 165, 255, 0.25)",
                color: "#dbe6ff",
                fontSize: "17px",
                fontWeight: 500,
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        <span
          style={{
            fontSize: "18px",
            color: "#94a0b3",
          }}
        >
          {portfolio.location}
        </span>
      </div>
    </div>
  );
}
