"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function EducationBook({ theme = "dark" }) {
    const isDark = theme === "dark";
    const containerRef = useRef(null);

    // Track scroll through the whole pinned stage
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const smoothP = useSpring(scrollYProgress, {
        stiffness: 280,
        damping: 32,
        restDelta: 0.0001,
    });

    // =========================================================================
    // SCROLL CHOREOGRAPHY PHASES (0.0 to 1.0)
    // =========================================================================
    // Phase 1 (0.00 -> 0.18): Hero text on left fades out; closed book on right moves to center
    // Phase 2 (0.08 -> 0.30): Book zooms in, clasp unlatches, front cover flips open
    // Phase 3 (0.30 -> 0.52): Spread 1 (Schooling: 10th & 12th) fully open & readable
    // Phase 4 (0.50 -> 0.72): Middle page turns 180° to reveal Spread 2 (College: SRM IST)
    // Phase 5 (0.72 -> 0.94): Spread 2 (College) fully open & readable
    // Phase 6 (0.94 -> 1.00): Stage smoothly scrolls down to the conveyor belt

    // 1. Left-side Hero Text ("ANUBHAV RAWAT")
    const heroOpacity = useTransform(smoothP, [0.0, 0.14], [1, 0]);
    const heroX = useTransform(smoothP, [0.0, 0.14], ["0%", "-35%"]);

    // 2. Book Translation from Right-side to Center
    const bookX = useTransform(smoothP, [0.0, 0.16], ["22vw", "0vw"]);
    
    // 3. Book Scale (Zooms in as it moves to center and opens)
    const bookScale = useTransform(smoothP, [0.0, 0.20, 0.45, 0.85], [0.78, 0.94, 1.04, 1.06]);

    // 4. Clasp Unlatch
    const claspRotate = useTransform(smoothP, [0.02, 0.14], [0, -85]);
    const claspOpacity = useTransform(smoothP, [0.08, 0.16], [1, 0]);

    // 5. Front Cover 3D Flip (0deg closed -> -180deg fully open)
    const coverRotateY = useTransform(smoothP, [0.08, 0.30], [0, -180]);
    const coverZIndex = useTransform(coverRotateY, (r) => (r > -90 ? 40 : 5));
    const coverOpacity = useTransform(smoothP, [0.24, 0.32], [1, 0]);
    const coverShadowOpacity = useTransform(smoothP, [0.10, 0.20, 0.30], [0, 0.6, 0]);

    // 6. Middle Page Turn (Page 1 Schooling -> Page 2 College)
    const pageTurnRotateY = useTransform(smoothP, [0.50, 0.72], [0, -180]);
    const pageTurnShadowOpacity = useTransform(smoothP, [0.52, 0.61, 0.72], [0, 0.55, 0]);

    // 7. Inside Spread Opacity
    const insideOpacity = useTransform(smoothP, [0.08, 0.20], [0, 1]);

    // 8. Scroll Indicator hint
    const scrollHintOpacity = useTransform(smoothP, [0.0, 0.08], [1, 0]);

    // Active page indicator badge
    const activePageNum = useTransform(smoothP, (v) => (v < 0.60 ? 1 : 2));
    const [displayPage, setDisplayPage] = useState(1);
    React.useEffect(() => {
        const unsub = activePageNum.on("change", (latest) => setDisplayPage(latest));
        return () => unsub();
    }, [activePageNum]);

    return (
        <section
            ref={containerRef}
            className={`relative w-full h-[320vh] transition-colors duration-500 ${
                isDark ? "bg-[#0C0C0C] text-[#F5F0E6]" : "bg-[#FFF4EC] text-[#4A3326]"
            }`}
        >
            {/* Sticky Stage: Pinned viewport for the left-hero, center-zoom, and 2-page diary */}
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden px-4 sm:px-8 select-none">
                
                {/* Background Ambient Glow */}
                <div
                    className={`absolute w-[720px] h-[500px] rounded-full blur-[160px] pointer-events-none transition-opacity duration-500 ${
                        isDark
                            ? "bg-gradient-to-tr from-[#C9A227]/15 via-[#8A6D1E]/10 to-transparent"
                            : "bg-gradient-to-tr from-[#FFB088]/25 via-[#C9A227]/15 to-transparent"
                    }`}
                />

                {/* ============================================================= */}
                {/* 1. LEFT SIDE: ANUBHAV RAWAT HERO INTRODUCTION (Fades on Scroll) */}
                {/* ============================================================= */}
                <motion.div
                    style={{
                        opacity: heroOpacity,
                        x: heroX,
                    }}
                    className="absolute left-6 sm:left-14 lg:left-20 max-w-xl z-20 pointer-events-none hidden md:flex flex-col items-start"
                >
                    <div
                        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-mono tracking-widest uppercase mb-4 shadow-sm ${
                            isDark
                                ? "bg-[#181410] border-[#8A6D1E]/40 text-[#C9A227]"
                                : "bg-[#F7EBE1] border-[#FFB088]/60 text-[#4A3326]"
                        }`}
                    >
                        <span className="w-2 h-2 rounded-full bg-[#C9A227] animate-pulse" />
                        Autonomous Robotics &bull; Blockchain Architecture
                    </div>

                    <h1 className="font-syne text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.03em] leading-[0.95]">
                        ANUBHAV{" "}
                        <span className="bg-gradient-to-r from-[#C9A227] via-[#FFB088] to-[#C9A227] bg-clip-text text-transparent">
                            RAWAT
                        </span>
                    </h1>

                    <p
                        className={`mt-4 text-sm sm:text-base font-light leading-relaxed max-w-md ${
                            isDark ? "text-[#a3998c]" : "text-[#5d4a3e]"
                        }`}
                    >
                        B.Tech CSE (Blockchain) undergraduate at SRM IST. Scroll down to open my academic diary, inspect qualifications, and explore engineering systems.
                    </p>

                    <div className="mt-6 flex items-center gap-3">
                        <span
                            className={`text-xs font-mono tracking-widest uppercase ${
                                isDark ? "text-[#C9A227]" : "text-[#8A6D1E]"
                            }`}
                        >
                            &bull; Scroll to open Education Diary &rarr;
                        </span>
                    </div>
                </motion.div>

                {/* Mobile Hero (Shown only on small screens before scrolling) */}
                <motion.div
                    style={{ opacity: heroOpacity }}
                    className="md:hidden absolute top-16 left-6 right-6 text-center z-20 pointer-events-none"
                >
                    <h1 className="font-syne text-3xl sm:text-4xl font-extrabold tracking-tight">
                        ANUBHAV{" "}
                        <span className="text-[#C9A227]">RAWAT</span>
                    </h1>
                    <p className="text-xs font-mono opacity-70 mt-1">
                        Scroll to open Education Diary
                    </p>
                </motion.div>

                {/* Initial Scroll Prompt */}
                <motion.div
                    style={{ opacity: scrollHintOpacity }}
                    className={`pointer-events-none absolute bottom-6 z-30 flex flex-col items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.35em] ${
                        isDark ? "text-[#C9A227]/75" : "text-[#4A3326]/75"
                    }`}
                >
                    <span>Scroll to Open Diary</span>
                    <div
                        className={`h-4 w-px bg-gradient-to-b animate-pulse ${
                            isDark ? "from-[#C9A227] to-transparent" : "from-[#4A3326] to-transparent"
                        }`}
                    />
                </motion.div>

                {/* Active Spread Indicator Badge (When Book is Open) */}
                <motion.div
                    style={{ opacity: insideOpacity }}
                    className="absolute top-6 z-30 flex items-center gap-2"
                >
                    <span
                        className={`px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase font-bold border backdrop-blur-md transition-colors ${
                            isDark
                                ? "bg-[#14120e]/85 border-[#8A6D1E]/40 text-[#C9A227]"
                                : "bg-[#FFF4EC]/85 border-[#4A3326]/20 text-[#4A3326]"
                        }`}
                    >
                        {displayPage === 1
                            ? "Page 1 of 2 // Schooling (10th & 12th)"
                            : "Page 2 of 2 // College (SRM IST University)"}
                    </span>
                </motion.div>

                {/* ============================================================= */}
                {/* 2. THE 3D FLIPPING & MULTI-PAGE NOTEBOOK RIG */}
                {/* ============================================================= */}
                <motion.div
                    style={{
                        x: bookX,
                        scale: bookScale,
                        perspective: 2200,
                    }}
                    className="relative w-full max-w-[920px] h-[500px] sm:h-[540px] flex items-center justify-center will-change-transform z-20"
                >
                    {/* The Full Book Spread Container */}
                    <div
                        className={`relative w-[94vw] sm:w-[860px] h-[470px] sm:h-[510px] rounded-2xl sm:rounded-3xl border-4 shadow-2xl flex transition-all duration-300 ${
                            isDark
                                ? "bg-[#13110e] border-[#8A6D1E]/50 shadow-[0_35px_80px_rgba(0,0,0,0.95)]"
                                : "bg-[#F5ECE1] border-[#4A3326]/25 shadow-[0_35px_70px_rgba(74,51,38,0.22)]"
                        }`}
                        style={{ transformStyle: "preserve-3d" }}
                    >
                        {/* ===================================================== */}
                        {/* INSIDE SPREAD CONTENT */}
                        {/* ===================================================== */}
                        <motion.div
                            style={{ opacity: insideOpacity }}
                            className="absolute inset-0 z-20 flex rounded-2xl sm:rounded-3xl overflow-hidden"
                        >
                            {/* ================================================= */}
                            {/* BASE LEFT PAGE: SPREAD 1 LEFT (Schooling Images & Crests) */}
                            {/* ================================================= */}
                            <div
                                className={`w-1/2 p-5 sm:p-7 flex flex-col justify-between border-r ${
                                    isDark
                                        ? "bg-[#161310] border-[#8A6D1E]/30 text-[#F5F0E6]"
                                        : "bg-[#FFF9F3] border-[#4A3326]/15 text-[#4A3326]"
                                }`}
                                style={{
                                    backgroundImage: isDark
                                        ? "radial-gradient(rgba(201,162,39,0.08) 1px, transparent 1px)"
                                        : "radial-gradient(rgba(74,51,38,0.08) 1px, transparent 1px)",
                                    backgroundSize: "16px 16px",
                                }}
                            >
                                {/* Header */}
                                <div className="flex items-center justify-between pb-2 border-b border-current/10">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xl">🏫</span>
                                        <div>
                                            <h3 className="font-syne font-black text-xs sm:text-sm uppercase tracking-wider">
                                                School Visuals &amp; Crest
                                            </h3>
                                            <p className="text-[10px] font-mono opacity-65">
                                                DAV Public School
                                            </p>
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-current/20">
                                        CBSE
                                    </span>
                                </div>

                                {/* Campus Visual & Crest Showcase */}
                                <div className="my-auto space-y-3">
                                    {/* Illustrated School Building / Crest Card */}
                                    <div
                                        className={`p-4 rounded-xl border flex flex-col items-center text-center shadow-sm ${
                                            isDark
                                                ? "bg-[#1f1b15]/90 border-[#8A6D1E]/40"
                                                : "bg-[#FFFFFF]/90 border-[#4A3326]/15"
                                        }`}
                                    >
                                        {/* Golden DAV Crest Emblem */}
                                        <div className="w-16 h-16 rounded-full border-2 flex items-center justify-center text-3xl mb-2 bg-gradient-to-br from-[#FFD8B1] via-[#C9A227] to-[#8A6D1E] text-black shadow-md">
                                            🏛️
                                        </div>
                                        <h4 className="font-syne font-black text-sm sm:text-base">
                                            DAV Public School
                                        </h4>
                                        <p className="text-[10px] font-mono opacity-70">
                                            CBSE Affiliated &bull; Senior Secondary
                                        </p>
                                        <span className="mt-2 inline-block px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold bg-[#C9A227]/15 text-[#C9A227] border border-[#C9A227]/30">
                                            Motto: Work is Worship
                                        </span>
                                    </div>

                                    {/* Academic Badges */}
                                    <div className="grid grid-cols-2 gap-2 text-center font-mono text-[10px]">
                                        <div
                                            className={`p-2 rounded-lg border ${
                                                isDark
                                                    ? "bg-[#1a1713] border-[#8A6D1E]/30"
                                                    : "bg-[#FDFBF7] border-[#4A3326]/10"
                                            }`}
                                        >
                                            <div className="text-[#C9A227] font-bold text-sm">85.4%</div>
                                            <div className="opacity-70 text-[9px]">Class XII PCM</div>
                                        </div>
                                        <div
                                            className={`p-2 rounded-lg border ${
                                                isDark
                                                    ? "bg-[#1a1713] border-[#8A6D1E]/30"
                                                    : "bg-[#FDFBF7] border-[#4A3326]/10"
                                            }`}
                                        >
                                            <div className="text-[#C9A227] font-bold text-sm">94.6%</div>
                                            <div className="opacity-70 text-[9px]">Class X Distinction</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="pt-2 border-t border-current/10 flex items-center justify-between text-[9px] sm:text-[10px] font-mono opacity-60">
                                    <span>Secondary Foundation</span>
                                    <span>Scroll for College &rarr;</span>
                                </div>
                            </div>

                            {/* ================================================= */}
                            {/* BASE RIGHT PAGE: SPREAD 2 RIGHT (College Information SRM IST) */}
                            {/* (Revealed when the middle leaf turns -180deg!) */}
                            {/* ================================================= */}
                            <div
                                className={`w-1/2 p-5 sm:p-7 flex flex-col justify-between ${
                                    isDark
                                        ? "bg-[#161310] text-[#F5F0E6]"
                                        : "bg-[#FFF9F3] text-[#4A3326]"
                                }`}
                                style={{
                                    backgroundImage: isDark
                                        ? "radial-gradient(rgba(201,162,39,0.08) 1px, transparent 1px)"
                                        : "radial-gradient(rgba(74,51,38,0.08) 1px, transparent 1px)",
                                    backgroundSize: "16px 16px",
                                }}
                            >
                                {/* Header */}
                                <div>
                                    <div className="flex items-center justify-between pb-2 border-b border-current/10">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xl">🎓</span>
                                            <div>
                                                <h3 className="font-syne font-black text-xs sm:text-sm uppercase tracking-wider">
                                                    College Information
                                                </h3>
                                                <p className="text-[10px] font-mono opacity-65">
                                                    Undergraduate Degree
                                                </p>
                                            </div>
                                        </div>
                                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#C9A227]/20 text-[#C9A227] border border-[#C9A227]/40">
                                            2023 – 2027
                                        </span>
                                    </div>

                                    {/* Degree Card */}
                                    <div
                                        className={`mt-3 p-3.5 sm:p-4 rounded-xl border ${
                                            isDark
                                                ? "bg-[#1f1b15]/90 border-[#8A6D1E]/40"
                                                : "bg-[#FFFFFF]/90 border-[#4A3326]/15 shadow-sm"
                                        }`}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <h4 className="font-syne font-black text-sm sm:text-base leading-snug">
                                                    SRM IST, Kattankulathur
                                                </h4>
                                                <p
                                                    className={`text-[11px] sm:text-xs font-semibold mt-0.5 ${
                                                        isDark ? "text-[#C9A227]" : "text-[#8A6D1E]"
                                                    }`}
                                                >
                                                    B.Tech &bull; CSE (Blockchain Technology)
                                                </p>
                                                <p className="text-[10px] font-mono opacity-70">
                                                    Kattankulathur, Chennai, TN
                                                </p>
                                            </div>

                                            <div
                                                className={`text-right px-2.5 py-1 rounded-lg border font-mono ${
                                                    isDark
                                                        ? "bg-[#C9A227]/25 border-[#C9A227]/50 text-[#C9A227]"
                                                        : "bg-[#FFB088]/20 border-[#4A3326]/20 text-[#4A3326]"
                                                }`}
                                            >
                                                <span className="text-[9px] uppercase tracking-wider font-semibold block">
                                                    CGPA
                                                </span>
                                                <span className="text-base font-black">9.39</span>
                                            </div>
                                        </div>

                                        {/* Core Disciplines */}
                                        <div className="mt-2.5 pt-2.5 border-t border-current/10 flex flex-wrap gap-1.5">
                                            {[
                                                "Distributed Systems",
                                                "Smart Contracts",
                                                "Cryptography",
                                                "Swarm Robotics",
                                                "ROS 2",
                                                "Data Structures",
                                            ].map((tag) => (
                                                <span
                                                    key={tag}
                                                    className={`px-2 py-0.5 rounded text-[9px] font-mono ${
                                                        isDark
                                                            ? "bg-[#14120e] text-[#d6ccb9] border border-[#8A6D1E]/25"
                                                            : "bg-[#F3E4D7] text-[#4A3326] border border-[#4A3326]/10"
                                                    }`}
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Highlights */}
                                <div className="space-y-1 text-[10px] sm:text-[11px] leading-relaxed opacity-80 my-auto">
                                    <div className="flex items-start gap-1.5">
                                        <span className="text-[#C9A227] font-bold">&bull;</span>
                                        <span>Specializing in decentralized consensus &amp; autonomous swarm robotics.</span>
                                    </div>
                                    <div className="flex items-start gap-1.5">
                                        <span className="text-[#C9A227] font-bold">&bull;</span>
                                        <span>Ranked among top academic honors across computer science division.</span>
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="pt-2 border-t border-current/10 flex items-center justify-between text-[9px] sm:text-[10px] font-mono opacity-60">
                                    <span>Spread 02 &bull; College</span>
                                    <span>Scroll for Projects &darr;</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* ===================================================== */}
                        {/* 3D TURNING MIDDLE LEAF (Page 1 Info -> Page 2 Visuals) */}
                        {/* Flips from 0deg (right) to -180deg (left) on scroll! */}
                        {/* ===================================================== */}
                        <motion.div
                            style={{
                                rotateY: pageTurnRotateY,
                                transformOrigin: "left center",
                                transformStyle: "preserve-3d",
                            }}
                            className="absolute inset-y-0 right-0 w-1/2 z-30 rounded-r-2xl sm:rounded-r-3xl will-change-transform"
                        >
                            {/* FRONT OF LEAF (Page 1 Right: Schooling Information) */}
                            {/* Visible when pageTurnRotateY is near 0deg */}
                            <div
                                className={`absolute inset-0 rounded-r-2xl sm:rounded-r-3xl p-5 sm:p-7 flex flex-col justify-between overflow-hidden border-l ${
                                    isDark
                                        ? "bg-[#161310] border-[#8A6D1E]/40 text-[#F5F0E6]"
                                        : "bg-[#FFF9F3] border-[#4A3326]/20 text-[#4A3326]"
                                }`}
                                style={{
                                    backfaceVisibility: "hidden",
                                    WebkitBackfaceVisibility: "hidden",
                                    backgroundImage: isDark
                                        ? "radial-gradient(rgba(201,162,39,0.08) 1px, transparent 1px)"
                                        : "radial-gradient(rgba(74,51,38,0.08) 1px, transparent 1px)",
                                    backgroundSize: "16px 16px",
                                }}
                            >
                                {/* Header */}
                                <div>
                                    <div className="flex items-center justify-between pb-2 border-b border-current/10">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xl">📝</span>
                                            <div>
                                                <h3 className="font-syne font-black text-xs sm:text-sm uppercase tracking-wider">
                                                    School Information
                                                </h3>
                                                <p className="text-[10px] font-mono opacity-65">
                                                    DAV Public School &bull; CBSE
                                                </p>
                                            </div>
                                        </div>
                                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C9A227]/20 text-[#C9A227]">
                                            2021 – 2023
                                        </span>
                                    </div>

                                    {/* Class 12th Info Card */}
                                    <div
                                        className={`mt-3 p-3 sm:p-3.5 rounded-xl border ${
                                            isDark
                                                ? "bg-[#1f1b15]/90 border-[#8A6D1E]/40"
                                                : "bg-[#FFFFFF]/90 border-[#4A3326]/15 shadow-sm"
                                        }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="font-syne font-bold text-xs sm:text-sm">
                                                    Class XII &bull; CBSE (PCM)
                                                </h4>
                                                <p className="text-[10px] font-mono opacity-65">
                                                    Physics, Chemistry, Mathematics
                                                </p>
                                            </div>
                                            <div
                                                className={`px-2 py-1 rounded text-right font-mono ${
                                                    isDark ? "bg-[#C9A227]/20 text-[#C9A227]" : "bg-[#FFB088]/20 text-[#4A3326]"
                                                }`}
                                            >
                                                <span className="text-xs font-bold">85.4%</span>
                                                <span className="text-[8px] block opacity-75">2023</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Class 10th Info Card */}
                                    <div
                                        className={`mt-2.5 p-3 sm:p-3.5 rounded-xl border ${
                                            isDark
                                                ? "bg-[#1f1b15]/90 border-[#8A6D1E]/40"
                                                : "bg-[#FFFFFF]/90 border-[#4A3326]/15 shadow-sm"
                                        }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h4 className="font-syne font-bold text-xs sm:text-sm">
                                                    Class X &bull; CBSE Distinction
                                                </h4>
                                                <p className="text-[10px] font-mono opacity-65">
                                                    Science, Math &amp; Computer Foundation
                                                </p>
                                            </div>
                                            <div
                                                className={`px-2 py-1 rounded text-right font-mono ${
                                                    isDark ? "bg-[#C9A227]/20 text-[#C9A227]" : "bg-[#FFB088]/20 text-[#4A3326]"
                                                }`}
                                            >
                                                <span className="text-xs font-bold">94.6%</span>
                                                <span className="text-[8px] block opacity-75">2021</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Handwritten Note Quote */}
                                <div
                                    className={`p-2.5 rounded-xl border text-center font-mono text-[10px] tracking-wide my-auto ${
                                        isDark
                                            ? "bg-[#14120e] border-[#8A6D1E]/25 text-[#d6ccb9]"
                                            : "bg-[#F5ECE1] border-[#4A3326]/10 text-[#5c4a3d]"
                                    }`}
                                >
                                    <span>&ldquo;Science &bull; Mathematics &bull; Code Foundations&rdquo;</span>
                                </div>

                                {/* Footer */}
                                <div className="pt-2 border-t border-current/10 flex items-center justify-between text-[9px] sm:text-[10px] font-mono opacity-60">
                                    <span>Spread 01 &bull; Schooling</span>
                                    <span>Keep Scrolling to Turn Page &rarr;</span>
                                </div>
                            </div>

                            {/* BACK OF LEAF (Page 2 Left: College Images & Campus Visuals) */}
                            {/* Visible when pageTurnRotateY flips to -180deg (lies flat on the left!) */}
                            <div
                                className={`absolute inset-0 rounded-l-2xl sm:rounded-l-3xl p-5 sm:p-7 flex flex-col justify-between overflow-hidden border-r ${
                                    isDark
                                        ? "bg-[#161310] border-[#8A6D1E]/40 text-[#F5F0E6]"
                                        : "bg-[#FFF9F3] border-[#4A3326]/20 text-[#4A3326]"
                                }`}
                                style={{
                                    backfaceVisibility: "hidden",
                                    WebkitBackfaceVisibility: "hidden",
                                    transform: "rotateY(180deg)",
                                    backgroundImage: isDark
                                        ? "radial-gradient(rgba(201,162,39,0.08) 1px, transparent 1px)"
                                        : "radial-gradient(rgba(74,51,38,0.08) 1px, transparent 1px)",
                                    backgroundSize: "16px 16px",
                                }}
                            >
                                {/* Header */}
                                <div className="flex items-center justify-between pb-2 border-b border-current/10">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xl">🏛️</span>
                                        <div>
                                            <h3 className="font-syne font-black text-xs sm:text-sm uppercase tracking-wider">
                                                College Visuals &amp; Campus
                                            </h3>
                                            <p className="text-[10px] font-mono opacity-65">
                                                SRM IST Kattankulathur
                                            </p>
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-current/20">
                                        University
                                    </span>
                                </div>

                                {/* Campus Visual & Engineering Lab Card */}
                                <div className="my-auto space-y-3">
                                    <div
                                        className={`p-4 rounded-xl border flex flex-col items-center text-center shadow-sm ${
                                            isDark
                                                ? "bg-[#1f1b15]/90 border-[#8A6D1E]/40"
                                                : "bg-[#FFFFFF]/90 border-[#4A3326]/15"
                                        }`}
                                    >
                                        {/* SRM Tech Park Golden Badge */}
                                        <div className="w-16 h-16 rounded-full border-2 flex items-center justify-center text-3xl mb-2 bg-gradient-to-br from-[#FFD8B1] via-[#C9A227] to-[#8A6D1E] text-black shadow-md">
                                            🛰️
                                        </div>
                                        <h4 className="font-syne font-black text-sm sm:text-base">
                                            SRM Tech Park &amp; Labs
                                        </h4>
                                        <p className="text-[10px] font-mono opacity-70">
                                            Autonomous Systems &bull; Blockchain Lab
                                        </p>
                                        <span className="mt-2 inline-block px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold bg-[#C9A227]/15 text-[#C9A227] border border-[#C9A227]/30">
                                            Chennai &bull; Kattankulathur
                                        </span>
                                    </div>

                                    {/* University Highlights */}
                                    <div className="grid grid-cols-2 gap-2 text-center font-mono text-[10px]">
                                        <div
                                            className={`p-2 rounded-lg border ${
                                                isDark
                                                    ? "bg-[#1a1713] border-[#8A6D1E]/30"
                                                    : "bg-[#FDFBF7] border-[#4A3326]/10"
                                            }`}
                                        >
                                            <div className="text-[#C9A227] font-bold text-sm">9.39</div>
                                            <div className="opacity-70 text-[9px]">Cumulative CGPA</div>
                                        </div>
                                        <div
                                            className={`p-2 rounded-lg border ${
                                                isDark
                                                    ? "bg-[#1a1713] border-[#8A6D1E]/30"
                                                    : "bg-[#FDFBF7] border-[#4A3326]/10"
                                            }`}
                                        >
                                            <div className="text-[#C9A227] font-bold text-sm">2027</div>
                                            <div className="opacity-70 text-[9px]">Graduation Class</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="pt-2 border-t border-current/10 flex items-center justify-between text-[9px] sm:text-[10px] font-mono opacity-60">
                                    <span>Tech Park Chennai</span>
                                    <span>Page 02 &bull; College Visuals</span>
                                </div>
                            </div>

                            {/* Dynamic Page Turn Shadow */}
                            <motion.div
                                style={{
                                    opacity: pageTurnShadowOpacity,
                                    backfaceVisibility: "hidden",
                                    WebkitBackfaceVisibility: "hidden",
                                }}
                                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent"
                            />
                        </motion.div>

                        {/* ===================================================== */}
                        {/* CENTER SPIRAL METALLIC RINGS (Notebook Binding Spine) */}
                        {/* ===================================================== */}
                        <div className="absolute top-4 bottom-4 left-1/2 -translate-x-1/2 z-[35] flex flex-col justify-around pointer-events-none">
                            {Array.from({ length: 8 }).map((_, i) => (
                                <div key={i} className="flex items-center gap-0.5">
                                    <span
                                        className={`w-2 h-2 rounded-full ${
                                            isDark ? "bg-[#090807]" : "bg-[#4A3326]/30"
                                        }`}
                                    />
                                    <div
                                        className="w-7 h-3 rounded-full border-2 shadow-md transform -rotate-12"
                                        style={{
                                            background: isDark
                                                ? "linear-gradient(135deg, #e5d8b8 0%, #8A6D1E 50%, #443714 100%)"
                                                : "linear-gradient(135deg, #ffffff 0%, #d8c2ad 50%, #8b735f 100%)",
                                            borderColor: isDark ? "#C9A227" : "#4A3326",
                                        }}
                                    />
                                    <span
                                        className={`w-2 h-2 rounded-full ${
                                            isDark ? "bg-[#090807]" : "bg-[#4A3326]/30"
                                        }`}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* ===================================================== */}
                        {/* COLORFUL SIDE TABS (Right Edge Bookmarks) */}
                        {/* ===================================================== */}
                        <div className="absolute -right-3.5 sm:-right-4 top-12 bottom-12 flex flex-col justify-around z-[25] pointer-events-none">
                            {[
                                { id: "p1", label: "School", color: "#FFB088" },
                                { id: "p2", label: "College", color: "#C9A227" },
                                { id: "p3", label: "Skills", color: "#8A6D1E" },
                            ].map((tab, idx) => (
                                <div
                                    key={tab.id}
                                    className="px-2 sm:px-2.5 py-1.5 rounded-r-md text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-black shadow-md transition-all duration-300"
                                    style={{
                                        backgroundColor: tab.color,
                                        transform: (idx === 0 && displayPage === 1) || (idx === 1 && displayPage === 2)
                                            ? "translateX(4px)"
                                            : "none",
                                    }}
                                >
                                    {tab.label}
                                </div>
                            ))}
                        </div>

                        {/* ===================================================== */}
                        {/* 3D FLIPPING FRONT COVER (Closed at start, opens -180deg) */}
                        {/* ===================================================== */}
                        <motion.div
                            style={{
                                rotateY: coverRotateY,
                                zIndex: coverZIndex,
                                opacity: coverOpacity,
                                transformOrigin: "left center",
                                transformStyle: "preserve-3d",
                            }}
                            className="absolute inset-y-0 right-0 w-1/2 rounded-r-2xl sm:rounded-r-3xl will-change-transform pointer-events-none"
                        >
                            {/* FRONT OF COVER (Visible when book is closed on the right side) */}
                            <div
                                className={`absolute inset-0 rounded-r-2xl sm:rounded-r-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-2xl ${
                                    isDark
                                        ? "bg-gradient-to-br from-[#1c1813] via-[#15120e] to-[#0d0b09] border-y border-r border-[#8A6D1E]/50 text-[#F5F0E6]"
                                        : "bg-gradient-to-br from-[#FAF3EB] via-[#F4E8DB] to-[#E9D9C9] border-y border-r border-[#4A3326]/30 text-[#4A3326]"
                                }`}
                                style={{
                                    backfaceVisibility: "hidden",
                                    WebkitBackfaceVisibility: "hidden",
                                }}
                            >
                                {/* Decorative Stitching Lines */}
                                <div
                                    className={`absolute inset-2 sm:inset-3 rounded-r-xl border border-dashed pointer-events-none opacity-40 ${
                                        isDark ? "border-[#C9A227]" : "border-[#4A3326]"
                                    }`}
                                />

                                {/* Cover Top Header */}
                                <div className="relative z-10 flex items-center justify-between">
                                    <div className="flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-widest text-[#C9A227]">
                                        <span>★</span>
                                        <span>My Learning Journey</span>
                                    </div>
                                    <span className="text-xl">✨</span>
                                </div>

                                {/* Cover Center Artwork & Big Embossed Title */}
                                <div className="relative z-10 text-center flex flex-col items-center my-auto">
                                    <div className="relative mb-3">
                                        <div
                                            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl shadow-inner border ${
                                                isDark
                                                    ? "bg-[#252019] border-[#C9A227]/40"
                                                    : "bg-white border-[#4A3326]/20 shadow-md"
                                            }`}
                                        >
                                            🎓
                                        </div>
                                    </div>

                                    <h3 className="font-syne text-2xl sm:text-[34px] font-extrabold uppercase tracking-tight leading-[0.98]">
                                        Education{" "}
                                        <span className="block text-base sm:text-xl font-light tracking-widest text-[#C9A227] mt-1.5 normal-case font-mono">
                                            for Portfolio
                                        </span>
                                    </h3>

                                    <p
                                        className={`mt-3 text-xs sm:text-sm font-medium max-w-[240px] leading-relaxed ${
                                            isDark ? "text-[#a3998c]" : "text-[#6c594b]"
                                        }`}
                                    >
                                        Schooling, College &amp; Engineering Record
                                    </p>
                                </div>

                                {/* Cover Bottom Details */}
                                <div className="relative z-10 flex items-center justify-between pt-3 border-t border-current/15 text-[10px] font-mono">
                                    <span>Anubhav Rawat</span>
                                    <span className="text-[#C9A227] font-bold">&bull; Academic Diary &bull;</span>
                                    <span>DAV &bull; SRM IST</span>
                                </div>
                            </div>

                            {/* BACK OF COVER (Visible inside on the left when opened -180deg) */}
                            <div
                                className={`absolute inset-0 rounded-l-2xl sm:rounded-l-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden ${
                                    isDark
                                        ? "bg-[#181511] border-y border-l border-[#8A6D1E]/40 text-[#F5F0E6]"
                                        : "bg-[#F3E7D9] border-y border-l border-[#4A3326]/20 text-[#4A3326]"
                                }`}
                                style={{
                                    backfaceVisibility: "hidden",
                                    WebkitBackfaceVisibility: "hidden",
                                    transform: "rotateY(180deg)",
                                }}
                            >
                                <div className="flex items-center justify-between border-b border-current/10 pb-2">
                                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#C9A227]">
                                        Academic Portfolio
                                    </span>
                                    <span className="text-sm">📖</span>
                                </div>

                                <div className="text-center my-auto space-y-2">
                                    <div className="text-3xl">🏛️</div>
                                    <h4 className="font-syne font-bold text-sm sm:text-base">
                                        Foundations &amp; Milestones
                                    </h4>
                                    <p className="text-xs font-mono opacity-70 leading-relaxed max-w-[220px] mx-auto">
                                        Documented academic record from DAV Public School to SRM IST Kattankulathur.
                                    </p>
                                </div>

                                <div className="text-[10px] font-mono text-center opacity-50">
                                    Archives &bull; SRM IST Chennai
                                </div>
                            </div>

                            {/* Dynamic page curl shadow */}
                            <motion.div
                                style={{
                                    opacity: coverShadowOpacity,
                                    backfaceVisibility: "hidden",
                                    WebkitBackfaceVisibility: "hidden",
                                }}
                                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent"
                            />
                        </motion.div>

                        {/* ===================================================== */}
                        {/* LEATHER SNAP CLASP (Unlatches as scroll starts) */}
                        {/* ===================================================== */}
                        <motion.div
                            style={{
                                rotate: claspRotate,
                                opacity: claspOpacity,
                                transformOrigin: "left center",
                                backgroundColor: isDark ? "#2a231a" : "#DFCFC1",
                                borderColor: isDark ? "#C9A227" : "#4A3326",
                            }}
                            className="absolute -right-5 top-1/2 -translate-y-1/2 w-10 sm:w-12 h-12 sm:h-14 rounded-r-xl border-y-2 border-r-2 shadow-lg flex items-center justify-center z-40 pointer-events-none"
                        >
                            <span className="w-3.5 h-3.5 rounded-full border-2 bg-gradient-to-br from-white via-[#C9A227] to-[#8A6D1E] shadow-sm" />
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
