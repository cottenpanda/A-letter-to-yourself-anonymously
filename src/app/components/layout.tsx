import { Outlet, useLocation } from "react-router";
import { LettersProvider } from "../context/LettersContext";
import { useEffect } from "react";

// SVG fractal-noise tile used for the grain overlay
const NOISE_URI = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`;

function PageTitle() {
  const location = useLocation();
  useEffect(() => {
    const titles: Record<string, string> = {
      "/":         "Write a Letter to Your Younger Self",
      "/mailroom": "Mail Room — Letters to Your Younger Self",
      "/browse":   "Mail Room — Letters to Your Younger Self",
    };
    const base = "Letters to Your Younger Self";
    document.title = titles[location.pathname] ?? base;
  }, [location.pathname]);
  return null;
}

export function Layout() {
  return (
    <LettersProvider>
      <PageTitle />
      <div className="min-h-screen">
        {/* ── Animated film-grain overlay ─────────────────────────────────── */}
        <style>{`
          @keyframes grain {
            0%   { background-position:   0%    0%   }
            10%  { background-position:  -8%  -12%   }
            20%  { background-position:  14%    6%   }
            30%  { background-position:  -5%   22%   }
            40%  { background-position:  20%  -18%   }
            50%  { background-position: -22%   11%   }
            60%  { background-position:  10%   24%   }
            70%  { background-position: -16%   -8%   }
            80%  { background-position:  25%   14%   }
            90%  { background-position:  -9%  -20%   }
            100% { background-position:   0%    0%   }
          }
        `}</style>

        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            pointerEvents: "none",
            userSelect: "none",
            backgroundImage: NOISE_URI,
            backgroundRepeat: "repeat",
            backgroundSize: "200px 200px",
            opacity: 0.048,
            mixBlendMode: "overlay",
            animation: "grain 0.55s steps(1) infinite",
          }}
        />

        <main>
          <Outlet />
        </main>
      </div>
    </LettersProvider>
  );
}