"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PAGES = [
    {
        id: "schooling",
        tabLabel: "10th & 12th",
        title: "Secondary Education",
        institution: "DAV Public School",
        affiliation: "CBSE Board",
        period: "2020 – 2022",
        icon: "🏛️",
        accent: "#C9A227",
        leftContent: {
            heading: "Academic Foundation",
            subheading: "Senior Secondary & Secondary Excellence",
            badges: [
                { label: "Class X (AISSE)", score: "94.6%", note: "Merit Distinction" },
                { label: "Class XII (AISSCE)", score: "85.4%", note: "Physics, Chem, Math (PCM)" },
            ],
            motto: "Work is Worship • Vedic Heritage & Modern Science",
            description:
                "Completed foundational schooling under the Central Board of Secondary Education with top marks in science and mathematics, developing a strong analytical foundation for computer engineering.",
        },
        rightContent: {
            heading: "Subjects & Achievements",
            tags: ["Physics", "Chemistry", "Mathematics", "Computer Science", "English Core"],
            highlights: [
                "School Science Exhibition Lead — Autonomous line-following robotics prototype",
                "Consistently ranked in the top percentile across mathematics and science competitions",
                "Active participant in intra-school debate society and science olympiads",
            ],
            credentialNote: "CBSE Roll Verification Verified",
        },
    },
    {
        id: "university",
        tabLabel: "B.Tech College",
        title: "Undergraduate Degree",
        institution: "SRM Institute of Science and Technology",
        affiliation: "Kattankulathur, Chennai, Tamil Nadu",
        period: "2023 – 2027",
        icon: "🎓",
        accent: "#FFB088",
        leftContent: {
            heading: "B.Tech Computer Science & Engineering",
            subheading: "Specialization in Blockchain Technology",
            badges: [
                { label: "Cumulative CGPA", score: "9.39", note: "Top Division Honors" },
                { label: "Current Status", score: "Active", note: "Class of 2027" },
            ],
            motto: "Learn. Leap. Lead.",
            description:
                "Pursuing core computer science with deep focus on decentralized systems, cryptographic consensus protocols, and autonomous robotics architectures. Actively leading robotics research.",
        },
        rightContent: {
            heading: "Core Coursework & Specializations",
            tags: [
                "Distributed Systems",
                "Blockchain Architecture",
                "Smart Contracts (Solidity)",
                "Swarm Robotics",
                "ROS 2 Telemetry",
                "Data Structures & Algorithms",
                "Computer Vision (YOLO)",
            ],
            highlights: [
                "Team lead for autonomous holonomic swarm robotics research",
                "Engineered hybrid AI geo-fencing platform paired with Solidity smart contracts",
                "Dean's Honor list recognition for outstanding academic performance",
            ],
            credentialNote: "SRM IST Student ID: ar0164@srmist.edu.in",
        },
    },
    {
        id: "platforms",
        tabLabel: "Platforms & Certs",
        title: "Continuous Learning",
        institution: "Specializations & Online Academies",
        affiliation: "Industry-standard Certifications",
        period: "2023 – Present",
        icon: "📚",
        accent: "#C9A227",
        leftContent: {
            heading: "Self-Directed Mastery",
            subheading: "Engineering, Cloud & Machine Learning",
            badges: [
                { label: "Coursera", score: "ML Spec", note: "Deep Learning & Pipelines" },
                { label: "freeCodeCamp", score: "Frontend", note: "Web Libs & Architecture" },
            ],
            motto: "Learn • Explore • Grow ♡",
            description:
                "Supplementing university curriculum with specialized industry tracks in machine learning, edge microservices, and distributed systems engineering.",
        },
        rightContent: {
            heading: "Platform Verifications",
            platforms: [
                { name: "Google", desc: "Cloud & Developer Tools", role: "Tools, Courses & Skills" },
                { name: "Coursera", desc: "Machine Learning Specialization", role: "Supervised & Unsupervised AI" },
                { name: "freeCodeCamp", desc: "Front End Development Libraries", role: "Component Architecture" },
                { name: "Udemy & YouTube", desc: "Embedded ROS 2 & Micro-ROS", role: "Hardware Kinematics" },
            ],
            highlights: [
                "Hands-on ML regression and classification pipelines in Python",
                "Full-stack microservices containerization with Docker and Spring Boot",
            ],
            credentialNote: "Verified certificates available upon request",
        },
    },
];

export default function EducationBookModal({ isOpen, onClose, theme = "dark" }) {
    // -1 = Cover view; 0, 1, 2 = Inside Pages
    const [pageIndex, setPageIndex] = useState(0); // Default to inside page 0 (Schooling) so it opens immediately!
    const isDark = theme === "dark";

    if (!isOpen) return null;

    const isCover = pageIndex === -1;
    const currentPage = !isCover ? PAGES[pageIndex] : null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
                onClick={onClose}
            >
                {/* Modal Container */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 30 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.92, opacity: 0, y: 20 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    onClick={(e) => e.stopPropagation()}
                    className={`relative w-full max-w-4xl rounded-2xl sm:rounded-3xl border-4 shadow-2xl p-4 sm:p-7 flex flex-col my-auto transition-colors duration-300 ${
                        isDark
                            ? "bg-[#141210] border-[#8A6D1E]/60 text-[#F5F0E6] shadow-[0_25px_70px_rgba(0,0,0,0.95)]"
                            : "bg-[#FFF9F3] border-[#4A3326]/30 text-[#4A3326] shadow-[0_25px_60px_rgba(74,51,38,0.25)]"
                    }`}
                >
                    {/* Top Action Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-current/15">
                        <div className="flex items-center gap-2 sm:gap-3">
                            <span className="text-2xl">📖</span>
                            <div>
                                <h2 className="font-syne font-black text-base sm:text-xl uppercase tracking-tight">
                                    Education Portfolio Diary
                                </h2>
                                <p className="text-[10px] sm:text-xs font-mono opacity-70">
                                    Anubhav Rawat &bull; Academic Journey &amp; Credentials
                                </p>
                            </div>
                        </div>

                        {/* Top Book Navigation Tabs */}
                        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                            <button
                                onClick={() => setPageIndex(-1)}
                                className={`px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-mono font-bold transition-colors ${
                                    isCover
                                        ? "bg-[#C9A227] text-black shadow-sm"
                                        : "hover:bg-white/10 opacity-75"
                                }`}
                            >
                                Cover
                            </button>
                            {PAGES.map((page, idx) => (
                                <button
                                    key={page.id}
                                    onClick={() => setPageIndex(idx)}
                                    className={`px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-mono font-bold transition-colors ${
                                        pageIndex === idx
                                            ? "bg-[#C9A227] text-black shadow-sm"
                                            : "hover:bg-white/10 opacity-75"
                                    }`}
                                >
                                    {page.tabLabel}
                                </button>
                            ))}

                            {/* Close Modal Button */}
                            <button
                                onClick={onClose}
                                className="ml-2 w-8 h-8 rounded-full border border-current/25 flex items-center justify-center text-sm font-bold hover:bg-[#C0392B] hover:text-white hover:border-[#C0392B] transition-colors"
                                title="Close Education Book"
                            >
                                ✕
                            </button>
                        </div>
                    </div>

                    {/* ========================================================= */}
                    {/* BOOK BODY: COVER VS INSIDE TWO-PAGE SPREAD */}
                    {/* ========================================================= */}
                    {isCover ? (
                        /* FRONT COVER VIEW */
                        <div className="relative rounded-2xl border-2 p-6 sm:p-10 flex flex-col items-center text-center my-4 overflow-hidden bg-gradient-to-br from-[#FFF8EE] via-[#F4E9D8] to-[#E9DCB9] text-[#2E251E] border-[#D1BC9A] shadow-inner">
                            {/* Decorative Leather Spine on Left */}
                            <div className="absolute inset-y-0 left-0 w-8 sm:w-12 bg-gradient-to-r from-[#2B1B10] via-[#4A3326] to-[#362418] border-r border-[#C9A227]/40 flex items-center justify-center">
                                <span className="rotate-[-90deg] font-mono text-[9px] uppercase tracking-widest text-[#E5D2BA] whitespace-nowrap">
                                    ★ ARCHIVE 2026 ★
                                </span>
                            </div>

                            {/* Graduation Cap Illustration */}
                            <div className="text-5xl sm:text-6xl mb-3">🎓</div>

                            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] font-semibold text-[#8A6D1E]">
                                Academic Portfolio
                            </span>

                            <h1 className="font-syne font-black text-3xl sm:text-5xl mt-1 tracking-tight text-[#1E1710]">
                                Education for Portfolio
                            </h1>

                            <div className="mt-2 px-4 py-1 rounded-full bg-[#8A6D1E]/15 border border-[#8A6D1E]/30 font-mono text-xs text-[#5C451D] font-bold">
                                ☆ My Learning Journey ☆
                            </div>

                            <p className="mt-4 max-w-md text-xs sm:text-sm font-serif italic text-[#4A3B2C] leading-relaxed">
                                &ldquo;From rigorous secondary schooling at DAV to cutting-edge blockchain &amp; autonomous robotics at SRM Institute of Science and Technology.&rdquo;
                            </p>

                            {/* Laptop & Books bottom illustration */}
                            <div className="mt-6 flex items-center gap-4 text-3xl">
                                <span>💻</span>
                                <span>📚</span>
                                <span>✏️</span>
                            </div>

                            {/* Action Button */}
                            <button
                                onClick={() => setPageIndex(0)}
                                className="mt-6 px-6 py-2.5 rounded-full bg-[#C9A227] hover:bg-[#8A6D1E] text-black hover:text-white font-mono text-xs uppercase tracking-wider font-bold shadow-lg transition-all transform hover:scale-105"
                            >
                                Open Education Diary ➔
                            </button>
                        </div>
                    ) : (
                        /* TWO-PAGE OPEN SPREAD VIEW */
                        <div className="relative rounded-2xl border flex flex-col md:flex-row overflow-hidden my-2 shadow-inner border-current/15">
                            {/* Spine Ring Binder Visuals in the Center */}
                            <div className="hidden md:flex absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 z-20 flex-col justify-around items-center pointer-events-none">
                                {[...Array(6)].map((_, i) => (
                                    <div
                                        key={i}
                                        className="w-5 h-2 rounded-full bg-gradient-to-r from-gray-400 via-gray-200 to-gray-500 shadow-md border border-gray-600"
                                    />
                                ))}
                            </div>

                            {/* ================================================= */}
                            {/* LEFT PAGE: INSTITUTION PROFILE & GRADES */}
                            {/* ================================================= */}
                            <div
                                className={`w-full md:w-1/2 p-5 sm:p-7 flex flex-col justify-between border-b md:border-b-0 md:border-r border-current/15 ${
                                    isDark ? "bg-[#181512]" : "bg-[#FFFDFC]"
                                }`}
                                style={{
                                    backgroundImage: isDark
                                        ? "radial-gradient(rgba(201,162,39,0.08) 1px, transparent 1px)"
                                        : "radial-gradient(rgba(74,51,38,0.08) 1px, transparent 1px)",
                                    backgroundSize: "16px 16px",
                                }}
                            >
                                <div>
                                    {/* Institution Header */}
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-2.5">
                                            <span className="text-3xl">{currentPage.icon}</span>
                                            <div>
                                                <h3 className="font-syne font-black text-base sm:text-lg leading-tight">
                                                    {currentPage.institution}
                                                </h3>
                                                <p className="text-[10px] sm:text-xs font-mono opacity-70">
                                                    {currentPage.affiliation}
                                                </p>
                                            </div>
                                        </div>
                                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#C9A227]/20 text-[#C9A227] border border-[#C9A227]/40">
                                            {currentPage.period}
                                        </span>
                                    </div>

                                    {/* Subtitle & Motto */}
                                    <div className="mt-4 p-3 rounded-xl border border-current/10 bg-current/5">
                                        <div className="text-xs font-bold uppercase tracking-wide">
                                            {currentPage.leftContent.heading}
                                        </div>
                                        <div className="text-[11px] opacity-75 font-mono">
                                            {currentPage.leftContent.subheading}
                                        </div>
                                        <div className="mt-2 text-[10px] font-mono italic opacity-60">
                                            &ldquo;{currentPage.leftContent.motto}&rdquo;
                                        </div>
                                    </div>

                                    {/* Grade Badges */}
                                    <div className="grid grid-cols-2 gap-2.5 mt-4">
                                        {currentPage.leftContent.badges.map((b) => (
                                            <div
                                                key={b.label}
                                                className={`p-2.5 rounded-lg border text-center font-mono ${
                                                    isDark
                                                        ? "bg-[#201B16] border-[#8A6D1E]/40"
                                                        : "bg-white border-[#4A3326]/15 shadow-sm"
                                                }`}
                                            >
                                                <div className="text-[10px] opacity-70 uppercase tracking-wider">
                                                    {b.label}
                                                </div>
                                                <div className="text-lg font-black text-[#C9A227]">
                                                    {b.score}
                                                </div>
                                                <div className="text-[9px] opacity-60">{b.note}</div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Narrative Description */}
                                    <p className="mt-4 text-[11px] sm:text-xs leading-relaxed opacity-80">
                                        {currentPage.leftContent.description}
                                    </p>
                                </div>

                                <div className="pt-3 mt-4 border-t border-current/10 flex items-center justify-between text-[10px] font-mono opacity-60">
                                    <span>Anubhav Rawat // Education Diary</span>
                                    <span>Page {pageIndex + 1} of {PAGES.length}</span>
                                </div>
                            </div>

                            {/* ================================================= */}
                            {/* RIGHT PAGE: HIGHLIGHTS, SPECIALIZATIONS & ACTIONS */}
                            {/* ================================================= */}
                            <div
                                className={`w-full md:w-1/2 p-5 sm:p-7 flex flex-col justify-between ${
                                    isDark ? "bg-[#181512]" : "bg-[#FFFDFC]"
                                }`}
                                style={{
                                    backgroundImage: isDark
                                        ? "radial-gradient(rgba(201,162,39,0.08) 1px, transparent 1px)"
                                        : "radial-gradient(rgba(74,51,38,0.08) 1px, transparent 1px)",
                                    backgroundSize: "16px 16px",
                                }}
                            >
                                <div>
                                    <div className="pb-2 border-b border-current/15 flex items-center justify-between">
                                        <h4 className="font-syne font-bold text-xs sm:text-sm uppercase tracking-wider">
                                            {currentPage.rightContent.heading}
                                        </h4>
                                        <span className="text-[10px] font-mono opacity-60">
                                            Curriculum Highlights
                                        </span>
                                    </div>

                                    {/* Tags / Platforms list */}
                                    {currentPage.rightContent.tags ? (
                                        <div className="flex flex-wrap gap-1.5 mt-3.5">
                                            {currentPage.rightContent.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className={`px-2.5 py-1 rounded text-[10px] font-mono ${
                                                        isDark
                                                            ? "bg-[#251E18] text-[#E0D5C3] border border-[#8A6D1E]/30"
                                                            : "bg-[#F3E7DC] text-[#4A3326] border border-[#4A3326]/10"
                                                    }`}
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    ) : currentPage.rightContent.platforms ? (
                                        <div className="grid grid-cols-2 gap-2 mt-3.5">
                                            {currentPage.rightContent.platforms.map((plat) => (
                                                <div
                                                    key={plat.name}
                                                    className={`p-2 rounded-lg border text-[10px] font-mono ${
                                                        isDark
                                                            ? "bg-[#201B16] border-[#8A6D1E]/30"
                                                            : "bg-[#F9F2EB] border-[#4A3326]/10"
                                                    }`}
                                                >
                                                    <div className="font-bold text-[#C9A227]">
                                                        {plat.name}
                                                    </div>
                                                    <div className="opacity-80 text-[9px]">
                                                        {plat.desc}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : null}

                                    {/* Bullet Highlights */}
                                    <div className="mt-4 space-y-2">
                                        {currentPage.rightContent.highlights.map((h, i) => (
                                            <div
                                                key={i}
                                                className="flex items-start gap-2 text-[11px] sm:text-xs leading-snug opacity-85"
                                            >
                                                <span className="text-[#C9A227] font-bold">&bull;</span>
                                                <span>{h}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Right Page Footer / Verified Notice */}
                                <div className="pt-3 mt-4 border-t border-current/10 flex items-center justify-between text-[10px] font-mono">
                                    <span className="text-[#C9A227] font-semibold">
                                        ✓ {currentPage.rightContent.credentialNote}
                                    </span>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
                                            disabled={pageIndex === 0}
                                            className="px-2 py-0.5 rounded border border-current/20 disabled:opacity-30 hover:bg-current/10"
                                        >
                                            ← Prev
                                        </button>
                                        <button
                                            onClick={() =>
                                                setPageIndex((p) =>
                                                    Math.min(PAGES.length - 1, p + 1)
                                                )
                                            }
                                            disabled={pageIndex === PAGES.length - 1}
                                            className="px-2 py-0.5 rounded border border-current/20 disabled:opacity-30 hover:bg-current/10"
                                        >
                                            Next →
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Bottom Navigation Toolbar */}
                    <div className="mt-4 flex items-center justify-between pt-2 text-xs font-mono">
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setPageIndex(-1)}
                                className={`px-3 py-1 rounded-full border text-[11px] transition-colors ${
                                    isCover
                                        ? "bg-[#C9A227] text-black border-[#C9A227]"
                                        : "border-current/20 hover:bg-current/10"
                                }`}
                            >
                                Front Cover
                            </button>
                            <button
                                onClick={() => setPageIndex(0)}
                                className={`px-3 py-1 rounded-full border text-[11px] transition-colors ${
                                    pageIndex === 0
                                        ? "bg-[#C9A227] text-black border-[#C9A227]"
                                        : "border-current/20 hover:bg-current/10"
                                }`}
                            >
                                1. DAV Schooling
                            </button>
                            <button
                                onClick={() => setPageIndex(1)}
                                className={`px-3 py-1 rounded-full border text-[11px] transition-colors ${
                                    pageIndex === 1
                                        ? "bg-[#C9A227] text-black border-[#C9A227]"
                                        : "border-current/20 hover:bg-current/10"
                                }`}
                            >
                                2. SRM IST College
                            </button>
                            <button
                                onClick={() => setPageIndex(2)}
                                className={`hidden sm:inline-block px-3 py-1 rounded-full border text-[11px] transition-colors ${
                                    pageIndex === 2
                                        ? "bg-[#C9A227] text-black border-[#C9A227]"
                                        : "border-current/20 hover:bg-current/10"
                                }`}
                            >
                                3. Platforms &amp; Certs
                            </button>
                        </div>

                        <button
                            onClick={onClose}
                            className="px-4 py-1.5 rounded-full bg-[#C9A227]/20 border border-[#C9A227]/50 text-[#C9A227] hover:bg-[#C9A227] hover:text-black font-bold transition-all text-[11px]"
                        >
                            Return to Portfolio ✕
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

