import { ImageResponse } from "next/og";

export const alt = "Boba Gallery: drinks from boba shops across the US";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PEARLS = [
  [22, 14],
  [66, 8],
  [110, 14],
  [154, 8],
  [44, 48],
  [88, 44],
  [132, 48],
];

/** The picture shown when someone shares a link to the site. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 110px",
          background: "linear-gradient(135deg, #fbf3e4, #e6cba5)",
          color: "#40291a",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 680 }}>
          <div style={{ fontSize: 104 }}>Boba Gallery</div>
          <div style={{ fontSize: 40, marginTop: 20, color: "#6d4a31" }}>
            Milk teas, fruit teas, and more from boba shops across the US
          </div>
        </div>

        <div style={{ display: "flex", position: "relative", width: 260, height: 450 }}>
          <div
            style={{
              position: "absolute",
              left: 140,
              top: 0,
              width: 26,
              height: 140,
              borderRadius: 8,
              background: "#a94f3d",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 100,
              width: 260,
              height: 32,
              borderRadius: 16,
              background: "#fffaf1",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 20,
              top: 132,
              width: 220,
              height: 310,
              borderRadius: "8px 8px 48px 48px",
              background: "#c79566",
            }}
          />
          {PEARLS.map(([left, bottom]) => (
            <div
              key={`${left}-${bottom}`}
              style={{
                position: "absolute",
                left: left + 22,
                bottom: bottom + 14,
                width: 36,
                height: 36,
                borderRadius: 18,
                background: "#40291a",
              }}
            />
          ))}
        </div>
      </div>
    ),
    size
  );
}
