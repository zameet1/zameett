import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getPost } from "../posts";
import { postCategory } from "../category";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CATEGORY_LABELS = {
  "Tech Packs & Fashion Development": "TECH PACK GUIDE",
  "Modest Wear & Abaya Manufacturing": "MODEST-WEAR GUIDE",
  "Fashion Brand Development & Production": "FASHION BRAND GUIDE",
  "Textile & Print Design": "TEXTILE DESIGN GUIDE",
};

export default async function BlogOpenGraphImage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const category = postCategory(post);
  const label = CATEGORY_LABELS[category] || "ZAMEETT JOURNAL";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        background: "#f6f0e8",
        color: "#2e1722",
        fontFamily: "serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "0 auto 0 0",
          width: 26,
          display: "flex",
          background: "#4a0e2b",
        }}
      />
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "62px 76px 58px 92px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ color: "#966f24", fontFamily: "sans-serif", fontSize: 22, fontWeight: 700, letterSpacing: 4 }}>{label}</div>
          <div style={{ display: "flex", alignItems: "baseline", color: "#4a0e2b", fontFamily: "serif", fontSize: 42, fontWeight: 700 }}>Zamee<span style={{ color: "#b98a2f" }}>tt</span></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 1000 }}>
          <div style={{ display: "flex", width: 90, height: 4, background: "#b98a2f" }} />
          <div style={{ display: "flex", fontSize: 62, lineHeight: 1.06, fontWeight: 600, letterSpacing: -1.5 }}>{post.title}</div>
          <div style={{ display: "flex", color: "#6c5962", fontFamily: "sans-serif", fontSize: 22, lineHeight: 1.4 }}>Evidence-led fashion development guidance · zameett.com</div>
        </div>
        <div style={{ display: "flex", color: "#806c75", fontFamily: "sans-serif", fontSize: 18, letterSpacing: 1.2 }}>SCOPE AND SUPPLIER REQUIREMENTS ARE CONFIRMED PER PROJECT</div>
      </div>
      <div
        style={{
          position: "absolute",
          right: -110,
          bottom: -150,
          width: 420,
          height: 420,
          display: "flex",
          border: "48px solid rgba(185, 138, 47, 0.18)",
          borderRadius: 999,
        }}
      />
    </div>,
    size,
  );
}
