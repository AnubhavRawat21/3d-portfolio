"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import {
    motion,
    useTransform,
    useReducedMotion,
    useMotionValue,
    useSpring,
    useMotionTemplate,
} from "framer-motion";

// =========================================================================
// TORN PAPER SVG ENGINE (Mathematical Tear Line, Fiber Edge & Paper Curls)
// =========================================================================

function rng(seed) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const clamp01 = (x) => (x <= 0 ? 0 : x > 1 ? 1 : x);
function smooth(a, b, x) {
    const t = clamp01((x - a) / (b - a));
    return t * t * (3 - 2 * t);
}

function stages(p) {
    return {
        crack: smooth(0.02, 0.16, p),
        open: smooth(0.14, 0.56, p),
        flyApart: smooth(0.50, 0.96, p),
        shake: smooth(0.12, 0.20, p) * (1 - smooth(0.22, 0.32, p)),
    };
}

function tearLine(seed = 11, from = -800, to = 1800, step = 9, cx = 500, cy = 318, angle = -7) {
    const r = rng(seed);
    const slope = Math.tan((angle * Math.PI) / 180);
    const out = [];
    for (let x = from; x <= to; x += step) {
        const fibre = (r() - 0.5) * 5;
        const tooth = r() < 0.09 ? (r() - 0.5) * 26 : 0;
        const wander = Math.sin(x * 0.019 + seed) * 10 + Math.sin(x * 0.053 + seed * 2) * 4;
        out.push([x, cy + (x - cx) * slope + wander + fibre + tooth]);
    }
    return out;
}

function pieceMotion(open, flyApart) {
    return {
        top: {
            dx: -14 * open - 24 * flyApart,
            dy: -95 * open - 540 * flyApart,
            rot: -2.8 * open - 4 * flyApart,
        },
        bottom: {
            dx: 16 * open + 24 * flyApart,
            dy: 90 * open + 540 * flyApart,
            rot: 2.3 * open + 4 * flyApart,
        },
    };
}

function fibreWidths(n, open, seed = 5) {
    const r = rng(seed);
    const k = Math.min(1, open * 4);
    return Array.from({ length: n }, (_, i) => k * (2.5 + 6 * (0.5 + 0.5 * Math.sin(i * 0.37 + seed)) * (0.6 + r() * 0.8)));
}

const VIEW_W = 1000;
const CX = 500;
const CY = 318;
const FAR = 4000;
const FRAME = "36 44 928 468";

const d = (pts, close = true) =>
    "M" + pts.map(([x, y]) => x.toFixed(1) + " " + y.toFixed(1)).join("L") + (close ? "Z" : "");

const CURLS = {
    top: [
        [300, 44, 30],
        [575, 30, 20],
        [790, 52, 34],
    ],
    bottom: [
        [205, 50, 32],
        [470, 34, 22],
        [690, 40, 28],
    ],
};

function Half({ id, side, line, open, flyApart, isDark, children }) {
    const up = side === "top";
    const m = pieceMotion(open, flyApart)[side];
    const shape = up
        ? [[line[0][0], -FAR], [line[line.length - 1][0], -FAR], ...[...line].reverse()]
        : [...line, [line[line.length - 1][0], FAR], [line[0][0], FAR]];
    const widths = fibreWidths(line.length, open, up ? 5 : 8);
    const core = line.concat(line.map(([x, y], i) => [x, y + (up ? -widths[i] : widths[i])]).reverse());
    const curls = CURLS[side].map(([cx, hw, depth]) => {
        const pts = line.filter(([x]) => Math.abs(x - cx) <= hw);
        const back = pts.map(([x, y]) => {
            const s = Math.cos(((x - cx) / hw) * (Math.PI / 2));
            return [x + (up ? 6 : -6) * s * open, y + (up ? 1 : -1) * depth * s * s * Math.min(1, open * 2.5)];
        });
        return d(pts.concat(back.reverse()));
    });
    const transform =
        "translate(" + m.dx.toFixed(2) + " " + m.dy.toFixed(2) + ") rotate(" + m.rot.toFixed(3) + " " + CX + " " + CY + ")";
    const clip = id + "-" + side;
    return (
        <g transform={transform}>
            {/* Drop shadow cast by the torn paper edges onto the zooming-out page underneath */}
            {open > 0 ? (
                <path
                    d={d(line, false)}
                    fill="none"
                    stroke="#000"
                    strokeOpacity={0.6 * Math.min(1, open * 3) * (1 - flyApart)}
                    strokeWidth={24}
                    transform={"translate(0 " + (up ? 12 : -12) + ")"}
                    filter={"url(#" + id + "-soft)"}
                />
            ) : null}
            <clipPath id={clip}>
                <path d={d(shape)} />
            </clipPath>
            <g clipPath={"url(#" + clip + ")"}>{children}</g>
            {open > 0 ? (
                <>
                    {/* Exposed paper core along the torn edge */}
                    <path d={d(core)} fill={isDark ? "#fdfbf7" : "#4A3326"} opacity={isDark ? 0.95 : 0.85} />
                    {/* Paper curls along the tear */}
                    {curls.map((c, i) => (
                        <path
                            key={i}
                            d={c}
                            fill={"url(#" + id + "-curl-" + side + ")"}
                            stroke={isDark ? "#f5f0e6" : "#4A3326"}
                            strokeWidth={1}
                        />
                    ))}
                </>
            ) : null}
        </g>
    );
}

// =========================================================================
// MAIN HERO WITH SPOTLIGHT REVEAL & INSIDE ZOOM-OUT FROM THE BREAK
// =========================================================================

export default function PerspectiveTunnelHero({ onComplete, theme = "dark", children }) {
    const containerRef = useRef(null);
    const hasTriggeredComplete = useRef(false);
    const id = "ttr_hero";
    const reduced = useReducedMotion();
    const isDark = theme === "dark";

    // Pointer coordinates for the interactive spotlight (unified snappy spring)
    const mousePixelX = useMotionValue(-1000);
    const mousePixelY = useMotionValue(-1000);
    const smoothX = useSpring(mousePixelX, { stiffness: 320, damping: 28 });
    const smoothY = useSpring(mousePixelY, { stiffness: 320, damping: 28 });

    useEffect(() => {
        // Fast direct coordinate updates without forced layout reflows (no getBoundingClientRect on every pointer event)
        const onMove = (e) => {
            mousePixelX.set(e.clientX);
            mousePixelY.set(e.clientY);
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
    }, [mousePixelX, mousePixelY]);

    const line = useMemo(() => tearLine(), []);

    // Raw scroll progress (0.0 to 1.0)
    const rawProgress = useMotionValue(0);
    const smoothProgress = useSpring(rawProgress, {
        stiffness: 70,
        damping: 26,
        restDelta: 0.0001,
    });

    const [currentP, setCurrentP] = useState(0);

    // Track scroll progress for SVG tear calculation & automatic seamless transition
    useEffect(() => {
        const unsub = smoothProgress.on("change", (latest) => {
            setCurrentP(latest);
            if (latest >= 0.97 && !hasTriggeredComplete.current) {
                hasTriggeredComplete.current = true;
                if (onComplete) onComplete();
            }
        });
        return () => unsub();
    }, [smoothProgress, onComplete]);

    // Handle wheel scroll (plus touch swipe support)
    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const handleWheel = (e) => {
            e.preventDefault();
            const current = rawProgress.get();
            const delta = e.deltaY * 0.00075;
            const next = Math.min(1, Math.max(0, current + delta));
            rawProgress.set(next);
        };

        let touchStartY = 0;
        const handleTouchStart = (e) => {
            touchStartY = e.touches[0].clientY;
        };
        const handleTouchMove = (e) => {
            e.preventDefault();
            const currentY = e.touches[0].clientY;
            const delta = (touchStartY - currentY) * 0.002;
            touchStartY = currentY;
            const next = Math.min(1, Math.max(0, rawProgress.get() + delta));
            rawProgress.set(next);
        };

        el.addEventListener("wheel", handleWheel, { passive: false });
        el.addEventListener("touchstart", handleTouchStart, { passive: true });
        el.addEventListener("touchmove", handleTouchMove, { passive: false });
        return () => {
            el.removeEventListener("wheel", handleWheel);
            el.removeEventListener("touchstart", handleTouchStart);
            el.removeEventListener("touchmove", handleTouchMove);
        };
    }, [rawProgress]);

    // Tear & zoom-out stages driven by scroll
    const s = stages(currentP);
    const shake = reduced ? 0 : Math.sin(currentP * 900) * 5 * s.shake;
    const crackReach = s.crack * 620;
    const crack = line.filter(([x]) => Math.abs(x - CX) <= crackReach);

    // INSIDE CONTENT ZOOM-OUT FROM THE BREAK:
    // Starts small inside the break (scale: 0.28) and zooms OUT toward the viewer to full screen (scale: 1.0)
    const insideScale = useTransform(smoothProgress, [0.16, 0.96], [0.28, 1.0], { clamp: true });
    const insideOpacity = useTransform(smoothProgress, [0.15, 0.42], [0, 1], { clamp: true });

    // Spotlight gently fades out once the sheet begins tearing open, and returns if scrolled back
    const spotlightOverlayOpacity = useTransform(smoothProgress, [0.08, 0.25], [1, 0], { clamp: true });
    const promptOpacity = useTransform(smoothProgress, [0, 0.12], [1, 0], { clamp: true });

    // Focused flashlight spotlight mask for the typography
    const flashlightMask = useMotionTemplate`radial-gradient(320px circle at ${smoothX}px ${smoothY}px, black 35%, transparent 100%)`;

    // The Sheet containing the ANUBHAV typography
    const renderSheet = (variant = "base") => {
        const isBase = variant === "base";
        // Base text is 100% invisible (opacity: 0) at rest until the tear opens
        const baseOpacity = s.open > 0 ? Math.min(1, s.open * 2.5) : 0;
        const fillColor = isDark ? "#C9A227" : "#4A3326";

        // Lightweight hardware-friendly glow (avoids GPU-convoluting dual 70px Gaussian blur passes)
        const dropShadow =
            variant === "illuminated"
                ? isDark
                    ? "drop-shadow(0 0 16px rgba(201, 162, 39, 0.85))"
                    : "drop-shadow(0 0 16px rgba(255, 176, 136, 0.9))"
                : "none";

        return (
            <>
                <rect x={-FAR} y={-FAR} width={FAR * 2 + VIEW_W} height={FAR * 2} fill={isDark ? "#0C0C0C" : "#FFF4EC"} />
                <text
                    x={CX}
                    y={360}
                    textAnchor="middle"
                    textLength={760}
                    lengthAdjust="spacingAndGlyphs"
                    fill={fillColor}
                    opacity={isBase ? baseOpacity : 1}
                    style={{
                        fontFamily: '"Anton", Impact, "Bebas Neue", sans-serif',
                        fontSize: 215,
                        fontWeight: 900,
                        letterSpacing: 0,
                        filter: dropShadow,
                    }}
                >
                    ANUBHAV
                </text>
            </>
        );
    };

    return (
        <div
            ref={containerRef}
            className={`relative h-[100svh] w-screen overflow-hidden select-none flex items-center justify-center transition-colors duration-500 ${
                isDark ? "bg-[#0C0C0C] text-[#F5F0E6]" : "bg-[#FFF4EC] text-[#4A3326]"
            }`}
        >
            {/* 
              LAYER 0 (Z-INDEX 5): THE INSIDE THING ZOOMING OUT FROM THE BREAK
              Renders behind the torn paper sheet. As the paper breaks, this zooms out
              from scale(0.28) deep inside the tear gap up to scale(1.0) full-screen!
            */}
            <motion.div
                style={{
                    scale: insideScale,
                    opacity: insideOpacity,
                    transformOrigin: "50% 50%",
                }}
                className="absolute inset-0 z-5 overflow-hidden will-change-transform pointer-events-none"
            >
                {children}
            </motion.div>

            {/* 
              LAYER 1 (Z-INDEX 10): THE TORN PAPER HERO CURTAIN
              Transparent between the top & bottom halves when open, revealing Layer 0 inside!
            */}
            <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                {/* LAYER A: Hidden Base Layer (opacity: 0 when intact) */}
                <svg
                    viewBox={FRAME}
                    preserveAspectRatio="xMidYMid meet"
                    role="img"
                    aria-label="ANUBHAV, torn in two."
                    style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        maxWidth: "none",
                        display: "block",
                    }}
                >
                    <defs>
                        <linearGradient id={id + "-curl-top"} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#ffffff" />
                            <stop offset="100%" stopColor={isDark ? "#c5beaf" : "#d9d0c5"} />
                        </linearGradient>
                        <linearGradient id={id + "-curl-bottom"} x1="0" y1="1" x2="0" y2="0">
                            <stop offset="0%" stopColor="#ffffff" />
                            <stop offset="100%" stopColor={isDark ? "#c5beaf" : "#d9d0c5"} />
                        </linearGradient>
                        <filter id={id + "-soft"} x="-20%" y="-50%" width="140%" height="200%">
                            <feGaussianBlur stdDeviation="8" />
                        </filter>
                    </defs>

                    <g transform={"translate(" + shake.toFixed(2) + " " + (shake * 0.4).toFixed(2) + ")"}>
                        {s.open > 0 ? (
                            <>
                                <Half id={id} side="top" line={line} open={s.open} flyApart={s.flyApart} isDark={isDark}>
                                    {renderSheet("base")}
                                </Half>
                                <Half id={id} side="bottom" line={line} open={s.open} flyApart={s.flyApart} isDark={isDark}>
                                    {renderSheet("base")}
                                </Half>
                            </>
                        ) : (
                            renderSheet("base")
                        )}

                        {/* Ripped crack line before opening */}
                        {s.crack > 0 && s.open < 0.15 && crack.length > 1 ? (
                            <path
                                d={d(crack, false)}
                                fill="none"
                                stroke={isDark ? "#C9A227" : "#4A3326"}
                                strokeWidth={2.4}
                                strokeLinejoin="bevel"
                                opacity={1 - s.open / 0.15}
                            />
                        ) : null}
                    </g>
                </svg>

                {/* LAYER B: Spotlight-Illuminated Layer (Reveals name ONLY under cursor's light beam) */}
                <motion.div
                    className="absolute inset-0 pointer-events-none will-change-transform"
                    style={{
                        WebkitMaskImage: flashlightMask,
                        maskImage: flashlightMask,
                        opacity: spotlightOverlayOpacity,
                        transform: "translateZ(0)",
                    }}
                >
                    <svg
                        viewBox={FRAME}
                        preserveAspectRatio="xMidYMid meet"
                        style={{
                            position: "absolute",
                            inset: 0,
                            width: "100%",
                            height: "100%",
                            maxWidth: "none",
                            display: "block",
                        }}
                    >
                        <g transform={"translate(" + shake.toFixed(2) + " " + (shake * 0.4).toFixed(2) + ")"}>
                            {s.open > 0 ? (
                                <>
                                    <Half id={id + "_illum"} side="top" line={line} open={s.open} flyApart={s.flyApart} isDark={isDark}>
                                        {renderSheet("illuminated")}
                                    </Half>
                                    <Half id={id + "_illum"} side="bottom" line={line} open={s.open} flyApart={s.flyApart} isDark={isDark}>
                                        {renderSheet("illuminated")}
                                    </Half>
                                </>
                            ) : (
                                renderSheet("illuminated")
                            )}
                        </g>
                    </svg>
                </motion.div>
            </div>

            {/* Ambient Flashlight Spotlight Beam (GPU translated 60-120fps layer, zero CPU repaint) */}
            <motion.div
                style={{
                    x: smoothX,
                    y: smoothY,
                    translateX: "-50%",
                    translateY: "-50%",
                    opacity: spotlightOverlayOpacity,
                }}
                className="pointer-events-none absolute top-0 left-0 w-[560px] h-[560px] rounded-full will-change-transform z-15"
            >
                {/* Wide soft beam glow */}
                <div
                    className={`absolute inset-0 rounded-full blur-[65px] ${
                        isDark ? "bg-[#C9A227]/22" : "bg-white/80"
                    }`}
                />
                {/* Hot center core */}
                <div
                    className={`absolute inset-[150px] rounded-full blur-[30px] ${
                        isDark ? "bg-[#FFF4EC]/35" : "bg-white"
                    }`}
                />
            </motion.div>

            {/* Scroll Indicator Prompt */}
            <motion.div
                style={{ opacity: promptOpacity }}
                className={`pointer-events-none absolute bottom-8 z-30 flex flex-col items-center gap-2 text-[11px] font-mono uppercase tracking-[0.4em] ${
                    isDark ? "text-[#C9A227]/70" : "text-[#4A3326]/70"
                }`}
            >
                <span>SCROLL</span>
                <div
                    className={`h-6 w-px bg-gradient-to-b animate-pulse ${
                        isDark ? "from-[#C9A227] to-transparent" : "from-[#4A3326] to-transparent"
                    }`}
                />
            </motion.div>
        </div>
    );
}
