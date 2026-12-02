import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TetrisLoader from "./components/TetrisLoader";
import PerspectiveTunnelHero from "./components/PerspectiveTunnelHero";
import PortfolioMain from "./components/PortfolioMain";
import "./index.css";

// Always start with dark mode unless user previously cached light mode
const getInitialTheme = () => {
  if (typeof window !== "undefined") {
    try {
      const cached = localStorage.getItem("portfolio-theme");
      if (cached === "light" || cached === "dark") return cached;
    } catch {
      // ignore
    }
  }
  return "dark"; // "start with dark mode always"
};

export default function App() {
  const [hasLoaded, setHasLoaded] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);
  const [rippleOverlay, setRippleOverlay] = useState(null);

  // Sync theme with document & body
  useEffect(() => {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.backgroundColor = isDark ? "#0C0C0C" : "#FFF4EC";
    document.body.style.backgroundColor = isDark ? "#0C0C0C" : "#FFF4EC";
  }, [theme]);

  // Smooth circular pixel ripple transition originating from the button's click coordinates
  const toggleTheme = (e) => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    const x = e?.clientX ?? (typeof window !== "undefined" ? window.innerWidth / 2 : 500);
    const y = e?.clientY ?? (typeof window !== "undefined" ? window.innerHeight / 2 : 500);

    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    // If modern View Transitions API is supported
    if (typeof document !== "undefined" && document.startViewTransition) {
      const transition = document.startViewTransition(() => {
        setTheme(nextTheme);
        try {
          localStorage.setItem("portfolio-theme", nextTheme);
        } catch {
          // ignore
        }
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 650,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      });
    } else {
      // Fallback animated overlay for browsers without View Transitions API
      setRippleOverlay({
        x,
        y,
        maxRadius,
        targetColor: nextTheme === "dark" ? "#0C0C0C" : "#FFF4EC",
        nextTheme,
      });
    }
  };

  const handleRippleComplete = () => {
    if (rippleOverlay) {
      setTheme(rippleOverlay.nextTheme);
      try {
        localStorage.setItem("portfolio-theme", rippleOverlay.nextTheme);
      } catch {
        // ignore
      }
      setRippleOverlay(null);
    }
  };

  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen w-full overflow-x-clip transition-colors duration-500 ${
        isDark ? "bg-[#0C0C0C] text-[#F5F0E6]" : "bg-[#FFF4EC] text-[#4A3326]"
      }`}
    >
      <AnimatePresence mode="wait">
        {!hasLoaded ? (
          <TetrisLoader
            key="tetris-loader"
            theme={theme}
            onComplete={() => setHasLoaded(true)}
          />
        ) : !hasEntered ? (
          <PerspectiveTunnelHero
            key="tunnel-hero"
            theme={theme}
            onComplete={() => setHasEntered(true)}
          >
            <PortfolioMain
              theme={theme}
              skipEntrance
            />
          </PerspectiveTunnelHero>
        ) : (
          <PortfolioMain
            key="portfolio-main"
            theme={theme}
            skipEntrance
          />
        )}
      </AnimatePresence>

      {/* Single Persistent Theme Toggle Button (Same fixed position on Hero & Main) */}
      {hasLoaded && (
        <button
          onClick={toggleTheme}
          className={`fixed top-6 right-6 z-50 flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono tracking-wider transition-all duration-300 shadow-lg backdrop-blur-md ${
            isDark
              ? "bg-[#161310]/85 border-[#8A6D1E]/40 text-[#C9A227] hover:border-[#C9A227]"
              : "bg-[#FDFBF7]/90 border-[#4A3326]/20 text-[#4A3326] hover:border-[#C9A227]"
          }`}
          title="Toggle Dark / Light Theme"
        >
          <span>{isDark ? "☾ Dark" : "☼ Light"}</span>
        </button>
      )}

      {/* Fallback Ripple Overlay for non-ViewTransition environments */}
      {rippleOverlay && (
        <motion.div
          className="fixed inset-0 pointer-events-none z-[9999]"
          style={{ backgroundColor: rippleOverlay.targetColor }}
          initial={{
            clipPath: `circle(0px at ${rippleOverlay.x}px ${rippleOverlay.y}px)`,
          }}
          animate={{
            clipPath: `circle(${rippleOverlay.maxRadius}px at ${rippleOverlay.x}px ${rippleOverlay.y}px)`,
          }}
          transition={{
            duration: 0.65,
            ease: [0.16, 1, 0.3, 1],
          }}
          onAnimationComplete={handleRippleComplete}
        />
      )}
    </div>
  );
}
