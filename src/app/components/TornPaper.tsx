import { ReactNode } from "react";
import paperTexture from "figma:asset/6cc98068551c050105014eab05497ccc4fb5fa36.png";

interface TornPaperProps {
  children: ReactNode;
  className?: string;
  variant?: "vintage" | "modern";
}

// Fractal-noise SVG encoded for use as CSS background-image
const NOISE_A = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.68' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.18'/%3E%3C/svg%3E")`;
const NOISE_B = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.45' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.09'/%3E%3C/svg%3E")`;

export function TornPaper({
  children,
  className = "",
  variant = "vintage",
}: TornPaperProps) {
  const isVintage = variant === "vintage";

  return (
    <div className={`relative ${className}`}>
      {/* SVG torn-bottom-edge clip path */}
      {isVintage && (
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <defs>
            <clipPath id="torn-bottom-edge" clipPathUnits="objectBoundingBox">
              <path
                d="M 0,0 
                   L 1,0 
                   L 1,0.94
                   L 0.985,0.955 L 0.975,0.94 L 0.96,0.96 L 0.945,0.935
                   L 0.93,0.955 L 0.915,0.93 L 0.9,0.95 L 0.885,0.935
                   L 0.87,0.96 L 0.855,0.94 L 0.84,0.955 L 0.825,0.93
                   L 0.81,0.95 L 0.795,0.935 L 0.78,0.96 L 0.765,0.94
                   L 0.75,0.955 L 0.735,0.93 L 0.72,0.95 L 0.705,0.935
                   L 0.69,0.96 L 0.675,0.94 L 0.66,0.955 L 0.645,0.93
                   L 0.63,0.95 L 0.615,0.935 L 0.6,0.96 L 0.585,0.94
                   L 0.57,0.955 L 0.555,0.93 L 0.54,0.95 L 0.525,0.935
                   L 0.51,0.96 L 0.495,0.94 L 0.48,0.955 L 0.465,0.93
                   L 0.45,0.95 L 0.435,0.935 L 0.42,0.96 L 0.405,0.94
                   L 0.39,0.955 L 0.375,0.93 L 0.36,0.95 L 0.345,0.935
                   L 0.33,0.96 L 0.315,0.94 L 0.3,0.955 L 0.285,0.93
                   L 0.27,0.95 L 0.255,0.935 L 0.24,0.96 L 0.225,0.94
                   L 0.21,0.955 L 0.195,0.93 L 0.18,0.95 L 0.165,0.935
                   L 0.15,0.96 L 0.135,0.94 L 0.12,0.955 L 0.105,0.93
                   L 0.09,0.95 L 0.075,0.935 L 0.06,0.96 L 0.045,0.94
                   L 0.03,0.955 L 0.015,0.93 L 0,0.94
                   Z"
              />
            </clipPath>
          </defs>
        </svg>
      )}

      {/*
        ── Main paper container ──────────────────────────────────────────────
        All texture layers are stacked inside `background` as CSS layers.
        No overlay divs → zero pointer-event interference with children.

        Layer order (top → bottom):
          1. Vignette          – radial dark-edge gradient
          2. Top-edge burn     – thin linear gradient
          3. Ruled lines       – faint repeating horizontal lines
          4. Noise A           – fine fractal grain (multiply)
          5. Noise B           – coarser fractal grain
          6. Paper texture     – crumpled photo at ~28 % opacity
          7. Beige base        – background-color fallback
      */}
      <div
        className="relative"
        style={
          isVintage
            ? {
                clipPath: "url(#torn-bottom-edge)",
                borderRadius: "0",
                border: "none",
                boxShadow:
                  "0 8px 24px rgba(80,50,20,0.18), inset 0 0 0 0.5px rgba(120,90,40,0.08)",
                filter: "sepia(12%) contrast(1.02) brightness(0.985)",
                // ── All decorative layers as CSS backgrounds ──
                backgroundImage: [
                  // 1. Vignette
                  "radial-gradient(ellipse at 50% 38%, transparent 42%, rgba(55,30,8,0.16) 100%)",
                  // 2. Top-edge burn
                  "linear-gradient(to bottom, rgba(45,25,5,0.06) 0%, transparent 7%)",
                  // 3. Faint ruled lines
                  "repeating-linear-gradient(0deg, transparent 31px, rgba(80,55,20,0.045) 32px)",
                  // 4. Fine noise (SVG fractal)
                  NOISE_A,
                  // 5. Coarser noise pass
                  NOISE_B,
                  // 6. Crumpled paper photo
                  `url(${paperTexture})`,
                ].join(", "),
                backgroundSize: [
                  "100% 100%",   // vignette
                  "100% 100%",   // edge burn
                  "100% 32px",   // ruled lines (tile vertically)
                  "220px 220px", // noise A
                  "340px 340px", // noise B
                  "cover",       // paper texture
                ].join(", "),
                backgroundPosition: [
                  "center",
                  "top",
                  "top left",
                  "0 0",
                  "37px 19px",
                  "center",
                ].join(", "),
                backgroundRepeat: [
                  "no-repeat",
                  "no-repeat",
                  "repeat",
                  "repeat",
                  "repeat",
                  "no-repeat",
                ].join(", "),
                backgroundColor: "#E8D5B0",
              }
            : {
                clipPath: "none",
                background: "#FFFFFF",
                borderRadius: "8px",
                border: "1px solid rgba(0,0,0,0.08)",
                boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
              }
        }
      >
        {/* Content — sits naturally on top; no z-index games needed */}
        <div className="relative" style={{ zIndex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
