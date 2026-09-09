/**
 * OG rasm uchun umumiy shablon (Satori orqali rasmga aylantiriladi).
 * Diqqat: bu yerda faqat inline style ishlaydi, Tailwind emas.
 */
export function OgTemplate({
  eyebrow,
  title,
  meta,
  region = "Toshkent · O'zbekiston",
}: {
  eyebrow: string;
  title: string;
  meta?: string;
  region?: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 76px",
        background: "#0a0118",
        backgroundImage:
          "radial-gradient(circle at 15% 15%, rgba(139,92,246,0.45) 0%, transparent 45%), radial-gradient(circle at 88% 78%, rgba(255,79,176,0.42) 0%, transparent 48%)",
        color: "#fff",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 46,
            height: 46,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #d6249f 0%, #8b5cf6 100%)",
            borderRadius: 12,
            fontSize: 26,
            fontWeight: 700,
            fontStyle: "italic",
          }}
        >
          P
        </div>
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>
          pragrammist.uz
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: "#f9a8d4",
            marginBottom: 22,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 62 ? 52 : title.length > 40 ? 60 : 68,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: -1.5,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "2px solid rgba(255,79,176,0.35)",
          paddingTop: 26,
          fontSize: 24,
          color: "#cbb8e9",
        }}
      >
        <div style={{ display: "flex" }}>{meta ?? ""}</div>
        <div style={{ display: "flex", color: "#ff4fb0", fontWeight: 700 }}>{region}</div>
      </div>
    </div>
  );
}
