import { ImageResponse } from "next/og";
import { brand } from "@/config/brand";

export const alt = `${brand.productName} — buyer-owned ${brand.employeeRole} for sale`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#060b16",
          backgroundImage:
            "radial-gradient(ellipse at top left, rgba(37,99,235,0.25), transparent 55%)",
          color: "#e2e8f0",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 28,
            fontWeight: 600,
            color: "#60a5fa",
            letterSpacing: 4,
          }}
        >
          {`${brand.name.toUpperCase()} · ONE-OFF ASSET SALE`}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.15,
              color: "#ffffff",
              maxWidth: 980,
            }}
          >
            Own a Lead-Finding AI Employee Built Around Your Business.
          </div>
          <div style={{ fontSize: 28, color: "#94a3b8", maxWidth: 900 }}>
            {`One buyer-owned ${brand.employeeRole} — evidence-backed leads, human-approved outreach, independent deployment.`}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#64748b",
            borderTop: "1px solid #1d2a45",
            paddingTop: 28,
          }}
        >
          <div>One-off purchase · Source code included</div>
          <div>Human approval before contact</div>
        </div>
      </div>
    ),
    size,
  );
}
