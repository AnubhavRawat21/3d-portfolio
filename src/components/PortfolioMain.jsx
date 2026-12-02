"use client";

import React, { useState, useEffect } from "react";
import {
    motion,
    AnimatePresence,
    useMotionValue,
    useTransform,
    useAnimationFrame,
} from "framer-motion";
import EducationBook from "./EducationBook";
import VisionBoardHero from "./VisionBoardHero";
import EducationBookModal from "./EducationBookModal";

// =========================================================================
// 1. CONVEYOR BELT DATA STRUCTURE (Technical Projects & Uplink)
// =========================================================================

const CONVEYOR_ITEMS = [
    {
        id: "proj-gdb",
        code: "UNIT-01 // FINTECH",
        category: "Project 01",
        title: "GDB",
        subtitle: "Spring Boot Banking Microservices",
        metric: "Docker • CI/CD",
        floors: 5,
        heightClass: "h-[39vh] min-h-[360px] sm:h-[42vh] sm:min-h-[400px]",
        accent: "#FFB088",
        tags: ["Spring Boot", "Docker", "CI/CD", "Microservices", "Java"],
        description:
            "Containerized, fault-tolerant banking backend engineered with Spring Boot microservices. Automates build, test, and deployment pipelines through CI/CD with isolated Docker service orchestration.",
        highlights: [
            "Modular Spring Boot microservices for accounts, ledger transactions, and auth",
            "Containerized deployment workflows using Docker & multi-stage builds",
            "Automated CI/CD pipeline ensuring reliable zero-downtime service rollouts",
        ],
    },
    {
        id: "proj-deepsight",
        code: "UNIT-03 // EDGE AI",
        category: "Project 02",
        title: "DeepSight",
        subtitle: "AI Navigation for Visually Impaired",
        metric: "YOLO • ROS 2 • RPi",
        floors: 7,
        heightClass: "h-[48vh] min-h-[440px] sm:h-[51vh] sm:min-h-[480px]",
        accent: "#C9A227",
        image: "/images/Publication.jpg",
        photos: [
            "/images/Publication.jpg",
            "/images/Publication certificate.jpg",
        ],
        tags: ["YOLO", "ROS 2", "Raspberry Pi", "Computer Vision", "Edge AI"],
        description:
            "Real-time assistive spatial navigation system built for the visually impaired. Integrates YOLO object detection with ROS 2 sensor pipelines running natively on Raspberry Pi edge hardware.",
        highlights: [
            "Real-time obstacle & hazard detection powered by optimized YOLO inference",
            "ROS 2 node architecture coordinating vision telemetry and directional feedback",
            "Low-latency embedded execution on portable Raspberry Pi hardware",
        ],
    },
    {
        id: "proj-sawara",
        code: "UNIT-04 // WEB3",
        category: "Project 03",
        title: "Sawara",
        subtitle: "AI Geo-fencing & Solidity Smart Contracts",
        metric: "AI • Solidity",
        floors: 5,
        heightClass: "h-[41vh] min-h-[380px] sm:h-[44vh] sm:min-h-[420px]",
        accent: "#FFD8B1",
        image: "/images/sawara.jpeg",
        photos: ["/images/sawara.jpeg"],
        tags: ["Solidity", "AI Geo-fencing", "Smart Contracts", "Ethereum", "Web3"],
        description:
            "Hybrid intelligence platform pairing AI-driven spatial geo-fencing boundaries with tamper-proof Solidity smart contracts to enforce automated on-chain verification and location-aware rules.",
        highlights: [
            "Solidity smart contracts automating immutable boundary validation & triggers",
            "AI geo-fencing layer detecting dynamic spatial entry and anomaly events",
            "Trustless bridge between real-world telemetry and decentralized execution",
        ],
    },
    {
        id: "proj-swarm",
        code: "UNIT-05 // ROBOTICS",
        category: "Project 04",
        title: "Swarm Robotics",
        subtitle: "Autonomous navigation, holonomic drive, ArUco markers",
        metric: "Holonomic • ArUco",
        floors: 6,
        heightClass: "h-[44vh] min-h-[400px] sm:h-[47vh] sm:min-h-[440px]",
        accent: "#8A6D1E",
        image: "/images/ros2.jpeg",
        photos: [
            "/images/ros2.jpeg",
            "/images/robocon.jpeg",
            "/images/Robocon 2026 My photo.jpeg",
            "/images/Robocon 2026 Competetion.jpeg",
        ],
        tags: ["Autonomous Navigation", "Holonomic Drive", "ArUco Markers", "ROS 2"],
        description:
            "Cooperative multi-agent robotics architecture featuring omnidirectional holonomic drive kinematics, visual fiducial localization via ArUco markers, and decentralized autonomous path planning.",
        highlights: [
            "Omnidirectional holonomic drive inverse kinematics for agile 360° motion",
            "High-precision pose estimation and target tracking using ArUco fiducial markers",
            "Distributed autonomous navigation enabling coordinated multi-robot maneuvers",
        ],
    },
    {
        id: "comm-hub",
        code: "COMMS-06 // UPLINK",
        category: "Connect",
        title: "Comm Hub",
        subtitle: "GitHub, LinkedIn & Direct Mail",
        metric: "3 Direct Channels",
        floors: 5,
        heightClass: "h-[40vh] min-h-[370px] sm:h-[43vh] sm:min-h-[410px]",
        accent: "#C9A227",
        tags: ["GitHub", "LinkedIn", "Email"],
        description:
            "Direct communication terminal for source repositories, professional network profile, and direct inbox correspondence with Anubhav Rawat.",
        highlights: [
            "GitHub: github.com/AnubhavRawat21 — Full-stack, Blockchain & AI repositories",
            "LinkedIn: linkedin.com/in/anubhav-rawat-544171230 — Experience & connections",
            "Email: ar0164@srmist.edu.in — Direct engineering & collaboration inquiries",
        ],
        links: [
            {
                label: "GitHub",
                value: "github.com/AnubhavRawat21",
                href: "https://github.com/AnubhavRawat21",
                external: true,
            },
            {
                label: "LinkedIn",
                value: "linkedin.com/in/anubhav-rawat-544171230",
                href: "https://www.linkedin.com/in/anubhav-rawat-544171230/",
                external: true,
            },
            {
                label: "Mail ID",
                value: "ar0164@srmist.edu.in",
                href: "mailto:ar0164@srmist.edu.in",
                external: false,
            },
        ],
    },
];

// Duplicate array seamlessly for infinite marquee (0% -> -50%)
const BELT_INSTANCES = [
    ...CONVEYOR_ITEMS.map((item) => ({ ...item, instanceKey: `${item.id}-0` })),
    ...CONVEYOR_ITEMS.map((item) => ({ ...item, instanceKey: `${item.id}-1` })),
];

// =========================================================================
// 3. ISOMETRIC INDUSTRIAL "BUILDING" CARD ON THE BELT
// =========================================================================

function BuildingCard({ item, isDark, onSelect }) {
    const isEdu = item.category === "Education";

    return (
        <motion.div
            layoutId={`building-${item.instanceKey}`}
            onClick={() => onSelect(item)}
            whileHover={{ y: -18, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className={`relative shrink-0 w-[88vw] sm:w-[50vw] md:w-[38vw] lg:w-[33.333vw] xl:w-[32vw] min-w-[320px] max-w-[540px] ${item.heightClass} cursor-pointer group select-none flex flex-col justify-end`}
        >
            {/* Isometric 3D Roof Crown & Antenna Beacon */}
            <div className="relative mx-3 sm:mx-4 flex items-end justify-between px-3 sm:px-4 h-8 sm:h-9">
                {/* Isometric slanted roof cap */}
                <div
                    className={`absolute inset-x-0 bottom-0 h-6 rounded-t-md border-t border-x transform -skew-x-12 transition-colors duration-300 ${
                        isDark
                            ? "bg-gradient-to-b from-[#252019] to-[#14120E] border-[#8A6D1E]/50 group-hover:border-[#C9A227]"
                            : "bg-gradient-to-b from-[#EADCD0] to-[#DFCFC1] border-[#4A3326]/25 group-hover:border-[#C9A227]"
                    }`}
                />
                {/* Rooftop telemetry beacon */}
                <div className="relative z-10 flex items-center gap-2 pb-1">
                    <span
                        className="w-2.5 h-2.5 rounded-full animate-pulse"
                        style={{
                            backgroundColor: item.accent,
                            boxShadow: `0 0 12px ${item.accent}`,
                        }}
                    />
                    <span
                        className={`text-[10px] sm:text-[11px] font-mono tracking-widest uppercase font-semibold ${
                            isDark ? "text-[#a3998c]" : "text-[#756455]"
                        }`}
                    >
                        {item.code}
                    </span>
                </div>

                {/* Architectural Antenna Mast */}
                <div className="relative z-10 flex flex-col items-center pb-0.5">
                    <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: item.accent }}
                    />
                    <div
                        className={`w-[2px] h-5 ${
                            isDark ? "bg-[#8A6D1E]/70" : "bg-[#4A3326]/40"
                        }`}
                    />
                </div>
            </div>

            {/* Main Building Structural Body (with right-side isometric depth lip) */}
            <div className="relative flex-1 flex">
                {/* Front Facade */}
                <div
                    className={`relative flex-1 rounded-tl-xl rounded-tr-sm border-2 p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                        isDark
                            ? "bg-gradient-to-b from-[#171411] via-[#110F0D] to-[#0A0908] border-[#8A6D1E]/45 group-hover:border-[#C9A227] shadow-[0_22px_45px_rgba(0,0,0,0.88)]"
                            : "bg-gradient-to-b from-[#FDFBF7] via-[#F7EFE7] to-[#EFE3D7] border-[#4A3326]/25 group-hover:border-[#C9A227] shadow-[0_22px_40px_rgba(74,51,38,0.15)]"
                    }`}
                >
                    {/* Blueprint Architectural Grid Texture */}
                    <div
                        className="pointer-events-none absolute inset-0 opacity-15"
                        style={{
                            backgroundImage: isDark
                                ? "linear-gradient(to right, rgba(201,162,39,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(201,162,39,0.22) 1px, transparent 1px)"
                                : "linear-gradient(to right, rgba(74,51,38,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(74,51,38,0.16) 1px, transparent 1px)",
                            backgroundSize: "22px 22px",
                        }}
                    />

                    {/* Top Facade Header */}
                    <div className="relative z-10">
                        <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                            <span
                                className="px-3 py-1 rounded text-[11px] font-mono uppercase tracking-widest font-semibold border"
                                style={{
                                    color: isDark ? item.accent : "#4A3326",
                                    borderColor: isDark ? `${item.accent}55` : "rgba(74,51,38,0.25)",
                                    backgroundColor: isDark ? `${item.accent}15` : "rgba(255,176,136,0.22)",
                                }}
                            >
                                {isEdu ? "★ " : ""}
                                {item.category}
                            </span>

                            {/* Illuminated Building Floor Slits */}
                            <div className="flex gap-1.5">
                                {Array.from({ length: item.floors }).map((_, idx) => (
                                    <span
                                        key={idx}
                                        className="w-2 h-3.5 rounded-[1px] transition-opacity duration-300"
                                        style={{
                                            backgroundColor: item.accent,
                                            opacity: idx % 2 === 0 ? 0.9 : 0.35,
                                        }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Building Title */}
                        <h3
                            className={`text-2xl sm:text-3xl font-black tracking-tight leading-tight transition-colors duration-300 ${
                                isDark
                                    ? "text-[#F5F0E6] group-hover:text-[#C9A227]"
                                    : "text-[#4A3326] group-hover:text-[#8A6D1E]"
                            }`}
                        >
                            {item.title}
                        </h3>

                        {/* Subtitle */}
                        <p
                            className={`mt-2 text-xs sm:text-sm leading-relaxed line-clamp-2 ${
                                isDark ? "text-[#a3998c]" : "text-[#6c594b]"
                            }`}
                        >
                            {item.subtitle}
                        </p>
                    </div>

                    {/* Middle Industrial Structural Bay / Metric Readout */}
                    <div
                        className={`relative z-10 my-3 sm:my-4 px-3.5 py-2.5 rounded-lg border flex items-center justify-between ${
                            isDark
                                ? "bg-[#0C0C0C]/85 border-[#8A6D1E]/30"
                                : "bg-[#FFF4EC]/85 border-[#4A3326]/15"
                        }`}
                    >
                        <span
                            className={`text-[10px] sm:text-[11px] font-mono uppercase tracking-widest ${
                                isDark ? "text-[#8A6D1E]" : "text-[#756455]"
                            }`}
                        >
                            SPEC
                        </span>
                        <span
                            className="text-xs sm:text-sm font-mono font-bold tracking-wider"
                            style={{ color: isDark ? item.accent : "#4A3326" }}
                        >
                            {item.metric}
                        </span>
                    </div>

                    {/* Bottom Tags / Direct Links + Inspect Prompt */}
                    <div className="relative z-10 flex flex-col gap-3">
                        {item.links ? (
                            <div className="flex flex-wrap gap-2">
                                {item.links.map((link) => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        target={link.external ? "_blank" : undefined}
                                        rel={link.external ? "noreferrer noopener" : undefined}
                                        onClick={(e) => e.stopPropagation()}
                                        className={`px-2.5 py-1 rounded text-[11px] font-mono font-bold transition-colors ${
                                            isDark
                                                ? "bg-[#C9A227]/15 text-[#C9A227] border border-[#C9A227]/40 hover:bg-[#C9A227] hover:text-[#0C0C0C]"
                                                : "bg-[#FFB088]/25 text-[#4A3326] border border-[#4A3326]/20 hover:bg-[#4A3326] hover:text-[#FFF4EC]"
                                        }`}
                                    >
                                        {link.label} ↗
                                    </a>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-wrap gap-2">
                                {item.tags.slice(0, 4).map((tag) => (
                                    <span
                                        key={tag}
                                        className={`px-2.5 py-1 rounded text-[11px] font-mono ${
                                            isDark
                                                ? "bg-[#1e1a15] text-[#d6ccb9] border border-[#8A6D1E]/25"
                                                : "bg-[#F3E4D7] text-[#4A3326] border border-[#4A3326]/10"
                                        }`}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        <div
                            className={`flex items-center justify-between pt-2.5 border-t text-[11px] font-mono uppercase tracking-widest ${
                                isDark
                                    ? "border-[#8A6D1E]/25 text-[#a3998c] group-hover:text-[#C9A227]"
                                    : "border-[#4A3326]/15 text-[#756455] group-hover:text-[#4A3326]"
                            }`}
                        >
                            <span>Click to Expand</span>
                            <span className="transition-transform duration-300 group-hover:translate-x-1">
                                ↗
                            </span>
                        </div>
                    </div>
                </div>

                {/* Isometric 3D Right Side Depth Wall */}
                <div
                    className={`w-4 sm:w-5 rounded-tr-lg border-y border-r transform skew-y-[32deg] origin-top-left translate-y-1 transition-colors duration-300 ${
                        isDark
                            ? "bg-[#090807] border-[#8A6D1E]/35 group-hover:border-[#C9A227]/70"
                            : "bg-[#D9C7B7] border-[#4A3326]/20 group-hover:border-[#C9A227]/70"
                    }`}
                />
            </div>

            {/* Heavy Structural Base Plinth Resting on the Belt */}
            <div
                className={`h-4 mr-4 sm:mr-5 rounded-b-sm border-x border-b flex items-center justify-around px-4 sm:px-6 ${
                    isDark
                        ? "bg-[#1f1b15] border-[#8A6D1E]/50"
                        : "bg-[#D7C5B5] border-[#4A3326]/25"
                }`}
            >
                <span className="w-2.5 h-1.5 rounded-full bg-[#C9A227]/60" />
                <span className="w-12 h-1.5 rounded-full bg-[#8A6D1E]/40" />
                <span className="w-2.5 h-1.5 rounded-full bg-[#C9A227]/60" />
            </div>

            {/* Hover Elevation Shadow Cast onto the Conveyor Belt */}
            <div
                className="pointer-events-none mx-8 h-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-lg"
                style={{ backgroundColor: item.accent }}
            />
        </motion.div>
    );
}

const CONTACT_LINKS = [
    {
        label: "Mail ID",
        shortLabel: "Mail",
        detail: "ar0164@srmist.edu.in",
        href: "mailto:ar0164@srmist.edu.in",
        external: false,
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
        ),
    },
    {
        label: "Phone",
        shortLabel: "Phone",
        detail: "+91 7982745270",
        href: "tel:7982745270",
        external: false,
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
        ),
    },
    {
        label: "GitHub",
        shortLabel: "GitHub",
        detail: "@AnubhavRawat21",
        href: "https://github.com/AnubhavRawat21",
        external: true,
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
        ),
    },
    {
        label: "LinkedIn",
        shortLabel: "LinkedIn",
        detail: "anubhav-rawat-544171230",
        href: "https://www.linkedin.com/in/anubhav-rawat-544171230/",
        external: true,
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
    },
];

// =========================================================================
// MAIN PORTFOLIO CONVEYOR BELT UI
// =========================================================================

export default function PortfolioMain({ theme = "dark", skipEntrance = false }) {
    const isDark = theme === "dark";
    const [selectedBuilding, setSelectedBuilding] = useState(null);
    const [isEducationModalOpen, setIsEducationModalOpen] = useState(false);

    const handleOpenProjects = () => {
        const el = document.getElementById("projects-conveyor");
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    const handleOpenEducation = () => {
        setIsEducationModalOpen(true);
    };

    const handleOpenContact = () => {
        const el = document.getElementById("contact-uplink");
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        } else {
            const footer = document.querySelector("footer");
            if (footer) footer.scrollIntoView({ behavior: "smooth" });
        }
    };

    // Framer Motion infinite marquee x position (0% -> -50%)
    const xPercent = useMotionValue(0);
    const x = useTransform(xPercent, (v) => `${v}%`);

    // Continuous linear infinite repeat — conveyor never stops moving
    useAnimationFrame((_, delta) => {
        const speed = 50 / 36000; // loops 0% -> -50% smoothly every 36s for majestic 1/3-screen buildings
        let next = xPercent.get() - speed * delta;
        if (next <= -50) {
            next += 50;
        }
        xPercent.set(next);
    });

    // Close modal on Escape key
    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === "Escape") setSelectedBuilding(null);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    return (
        <motion.div
            initial={skipEntrance ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className={`min-h-screen w-full transition-colors duration-500 relative overflow-x-clip ${
                isDark ? "bg-[#0C0C0C] text-[#F5F0E6]" : "bg-[#FFF4EC] text-[#4A3326]"
            }`}
        >
            {/* Ambient Gold Glow */}
            <div
                className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[440px] blur-[150px] rounded-full pointer-events-none transition-opacity duration-500 ${
                    isDark
                        ? "bg-gradient-to-tr from-[#C9A227]/15 via-[#8A6D1E]/10 to-transparent opacity-100"
                        : "bg-gradient-to-tr from-[#FFB088]/25 via-[#C9A227]/15 to-transparent opacity-75"
                }`}
            />

            {/* Top Navigation Pill (Tucked into top-left corner) */}
            <header className="fixed top-5 left-5 z-40 pointer-events-auto">
                <div
                    className={`flex items-center gap-2.5 px-3 py-1.5 rounded-full border shadow-lg backdrop-blur-md transition-all ${
                        isDark
                            ? "bg-[#141210]/90 border-[#8A6D1E]/40 text-[#F5F0E6]"
                            : "bg-[#FDFBF7]/95 border-[#4A3326]/20 text-[#4A3326]"
                    }`}
                >
                    <img
                        src={isDark ? "/images/ar-logo-gold.png" : "/images/ar-logo.png"}
                        alt="AR Logo"
                        className="h-8 w-auto object-contain select-none drop-shadow-sm transition-transform hover:scale-110"
                        onError={(e) => {
                            e.target.style.display = "none";
                            const fallback = e.target.nextSibling;
                            if (fallback) fallback.style.display = "inline";
                        }}
                    />
                    <span className="font-lacquer text-2xl tracking-tighter text-[#C9A227] leading-none hidden">
                        AR
                    </span>
                    <span
                        className={`text-[10px] sm:text-xs font-mono tracking-widest uppercase ${
                            isDark ? "text-[#a3998c]" : "text-[#756455]"
                        }`}
                    >
                        / Assembly Line
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#C9A227] animate-pulse ml-0.5" />
                </div>
            </header>

            {/* ================================================================= */}
            {/* 0. VISION BOARD (Matches user vision board reference) */}
            {/* Left: Chalkboard ANUBHAV RAWAT | Right: PROJECTS & EDUCATION */}
            {/* ================================================================= */}
            <VisionBoardHero
                theme={theme}
                onOpenProjects={handleOpenProjects}
                onOpenEducation={handleOpenEducation}
                onOpenContact={handleOpenContact}
            />

            {/* ================================================================= */}
            {/* 1. HERO + 3D MULTI-PAGE EDUCATION DIARY (Before the Conveyor) */}
            {/* Left: ANUBHAV RAWAT | Right: Diary -> Scrolls to Center -> Zooms & Flips */}
            {/* ================================================================= */}
            <div id="education-book-section">
                <EducationBook theme={theme} />
            </div>

            {/* ================================================================= */}
            {/* 2. THE MECHANICAL CONVEYOR BELT (Projects & Systems) */}
            {/* ================================================================= */}
            <div id="projects-conveyor" className="scroll-mt-6 w-full max-w-5xl mx-auto px-6 z-10 flex flex-col items-center text-center mt-12 sm:mt-16 mb-2">
                <div
                    className={`flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] font-mono tracking-widest uppercase mb-3 shadow-sm ${
                        isDark
                            ? "bg-[#181410] border-[#8A6D1E]/40 text-[#C9A227]"
                            : "bg-[#F7EBE1] border-[#FFB088]/60 text-[#4A3326]"
                    }`}
                >
                    <span className="w-2 h-2 rounded-full bg-[#C9A227] animate-pulse" />
                    Assembly Line // Technical Architecture
                </div>
                <h2 className="font-syne text-3xl sm:text-5xl font-extrabold uppercase tracking-tight">
                    Core{" "}
                    <span className="bg-gradient-to-r from-[#C9A227] via-[#FFB088] to-[#C9A227] bg-clip-text text-transparent">
                        Projects
                    </span>
                </h2>
                <p
                    className={`mt-2 text-xs sm:text-sm max-w-xl font-light leading-relaxed ${
                        isDark ? "text-[#a3998c]" : "text-[#5d4a3e]"
                    }`}
                >
                    Continuous conveyor line displaying full-stack, robotics &amp; blockchain systems. Click any structure to inspect architecture.
                </p>
            </div>

            <section className="conveyor-wrapper relative w-full z-20 mt-4 sm:mt-6 min-h-[66vh] sm:min-h-[74vh] lg:min-h-[78vh] flex flex-col justify-end">
                {/* Edge Fade Vignettes */}
                <div
                    className={`pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-36 z-30 bg-gradient-to-r ${
                        isDark ? "from-[#0C0C0C] to-transparent" : "from-[#FFF4EC] to-transparent"
                    }`}
                />
                <div
                    className={`pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-36 z-30 bg-gradient-to-l ${
                        isDark ? "from-[#0C0C0C] to-transparent" : "from-[#FFF4EC] to-transparent"
                    }`}
                />

                {/* Infinite Scrolling Buildings Row (1/3 Screen Size per Building) */}
                <div className="w-full overflow-hidden pt-12 sm:pt-16 pb-0">
                    <motion.div
                        style={{ x }}
                        className="flex items-end gap-10 sm:gap-14 lg:gap-16 w-max pl-10 sm:pl-16 will-change-transform"
                    >
                        {BELT_INSTANCES.map((item) => (
                            <BuildingCard
                                key={item.instanceKey}
                                item={item}
                                isDark={isDark}
                                onSelect={(chosen) => setSelectedBuilding(chosen)}
                            />
                        ))}
                    </motion.div>
                </div>

                {/* Mechanical Conveyor Belt Chassis & Animated Dashed Track */}
                <div className="relative w-full">
                    {/* Top Metallic Heavy Contact Rail */}
                    <div
                        className={`h-3 sm:h-4 w-full border-y ${
                            isDark
                                ? "bg-gradient-to-r from-[#2c251c] via-[#8A6D1E]/70 to-[#2c251c] border-[#C9A227]/50"
                                : "bg-gradient-to-r from-[#cbb9a7] via-[#C9A227]/70 to-[#cbb9a7] border-[#4A3326]/30"
                        }`}
                    />

                    {/* Heavy-Duty Animated Moving Belt Treads (Screen-Dominant Industrial Track) */}
                    <div
                        className={`relative h-14 sm:h-18 lg:h-22 w-full overflow-hidden flex items-center border-b ${
                            isDark
                                ? "bg-gradient-to-b from-[#1c1815] via-[#100e0c] to-[#050504] border-[#8A6D1E]/50 shadow-[inset_0_4px_12px_rgba(0,0,0,0.8)]"
                                : "bg-gradient-to-b from-[#e8dad0] via-[#d6c4b3] to-[#baa592] border-[#4A3326]/30 shadow-[inset_0_4px_10px_rgba(74,51,38,0.18)]"
                        }`}
                    >
                        {/* Moving Track Treads (80px repeating industrial treads) */}
                        <div
                            className="animate-conveyor-tread absolute inset-0 opacity-80"
                            style={{
                                backgroundImage: isDark
                                    ? "repeating-linear-gradient(90deg, transparent 0px, transparent 44px, rgba(201,162,39,0.55) 44px, rgba(201,162,39,0.55) 64px, transparent 64px, transparent 80px)"
                                    : "repeating-linear-gradient(90deg, transparent 0px, transparent 44px, rgba(74,51,38,0.45) 44px, rgba(74,51,38,0.45) 64px, transparent 64px, transparent 80px)",
                                backgroundSize: "80px 100%",
                            }}
                        />

                        {/* Heavy-Duty Drive Rollers & Center Track Sign */}
                        <div className="relative z-10 w-full px-6 sm:px-12 flex items-center justify-between pointer-events-none">
                            <div
                                className={`animate-roller-spin w-9 h-9 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full border-[3px] border-dashed flex items-center justify-center ${
                                    isDark
                                        ? "border-[#C9A227] bg-[#0C0C0C]"
                                        : "border-[#4A3326] bg-[#FFF4EC]"
                                }`}
                            >
                                <span className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-[#C9A227]" />
                            </div>

                            <span
                                className={`text-[11px] sm:text-xs lg:text-sm font-mono uppercase tracking-[0.45em] px-4 sm:px-6 py-1 sm:py-1.5 rounded-full backdrop-blur-md border ${
                                    isDark
                                        ? "bg-[#0C0C0C]/85 text-[#C9A227] border-[#8A6D1E]/40"
                                        : "bg-[#FFF4EC]/85 text-[#4A3326] border-[#4A3326]/20"
                                }`}
                            >
                                CONVEYOR LINE 01 // PROJECTS & SYSTEMS
                            </span>

                            <div
                                className={`animate-roller-spin w-9 h-9 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full border-[3px] border-dashed flex items-center justify-center ${
                                    isDark
                                        ? "border-[#C9A227] bg-[#0C0C0C]"
                                        : "border-[#4A3326] bg-[#FFF4EC]"
                                }`}
                            >
                                <span className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-[#C9A227]" />
                            </div>
                        </div>
                    </div>

                    {/* Heavy Structural Undercarriage Girder & Shadow Beam */}
                    <div
                        className={`h-5 sm:h-7 w-full ${
                            isDark
                                ? "bg-gradient-to-b from-[#0a0907] via-[#050504] to-transparent border-t border-[#8A6D1E]/20"
                                : "bg-gradient-to-b from-[#baa592]/50 via-[#baa592]/20 to-transparent border-t border-[#4A3326]/10"
                        }`}
                    />
                </div>
            </section>

            {/* ================================================================= */}
            {/* 3B. CONTACT DETAILS FOOTER + WINDOW-BORDER CORNER DETAIL BAR */}
            {/* ================================================================= */}
            <footer
                id="contact-uplink"
                className={`relative z-10 w-full mt-14 sm:mt-20 border-t px-6 sm:px-12 pt-12 sm:pt-16 pb-20 sm:pb-20 ${
                    isDark
                        ? "border-[#8A6D1E]/30 bg-[#0C0C0C]"
                        : "border-[#4A3326]/15 bg-[#FFF4EC]"
                }`}
            >
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-10 border-b border-current/10">
                        <div className="space-y-3">
                            <span
                                className={`inline-block font-mono text-[11px] uppercase tracking-[0.28em] font-bold ${
                                    isDark ? "text-[#C9A227]" : "text-[#FFB088]"
                                }`}
                            >
                                Direct Contact // Open to Opportunities
                            </span>
                            <h2 className="font-syne text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-none">
                                Let&apos;s{" "}
                                <span
                                    className={
                                        isDark ? "text-[#C9A227]" : "text-[#FFB088]"
                                    }
                                >
                                    Connect
                                </span>
                            </h2>
                            <p
                                className={`max-w-lg text-sm leading-relaxed ${
                                    isDark ? "text-[#c4baa8]" : "text-[#634c3d]"
                                }`}
                            >
                                Software Engineer &amp; B.Tech CSE (Blockchain) undergraduate at SRM IST, Kattankulathur. Reach out via email, phone, or developer profiles.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:w-auto lg:min-w-[460px]">
                            {CONTACT_LINKS.map((contact) => (
                                <a
                                    key={contact.label}
                                    href={contact.href}
                                    target={contact.external ? "_blank" : undefined}
                                    rel={contact.external ? "noreferrer noopener" : undefined}
                                    className={`group p-4 rounded-xl border transition-all duration-200 ${
                                        isDark
                                            ? "bg-[#14110d] border-[#8A6D1E]/35 hover:border-[#C9A227] hover:bg-[#1a1610]"
                                            : "bg-[#FFFFFF] border-[#4A3326]/15 hover:border-[#FFB088] hover:bg-[#FFD8B1]/20"
                                    }`}
                                >
                                    <div className="font-mono text-[10px] uppercase tracking-widest opacity-65 mb-1">
                                        {contact.label}
                                    </div>
                                    <div
                                        className={`font-mono text-sm font-bold break-all transition-colors ${
                                            isDark
                                                ? "text-[#F5F0E6] group-hover:text-[#C9A227]"
                                                : "text-[#4A3326] group-hover:text-[#FFB088]"
                                        }`}
                                    >
                                        {contact.detail} ↗
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-widest opacity-65">
                        <span>Anubhav Rawat // Chennai, IN</span>
                        <span>&copy; {new Date().getFullYear()} All Rights Reserved</span>
                    </div>
                </div>
            </footer>

            {/* Flush Window-Border Corner Action Bar (Bottom-Right Viewport Corner) */}
            <nav
                aria-label="Quick Contact Details"
                className={`fixed bottom-0 right-0 z-30 flex items-center border-t border-l divide-x backdrop-blur-xl transition-colors duration-300 ${
                    isDark
                        ? "bg-[#0C0C0C]/92 border-[#8A6D1E]/45 divide-[#8A6D1E]/25"
                        : "bg-[#FFF4EC]/92 border-[#4A3326]/20 divide-[#4A3326]/15"
                }`}
            >
                {CONTACT_LINKS.map((contact) => (
                    <a
                        key={`corner-${contact.label}`}
                        href={contact.href}
                        target={contact.external ? "_blank" : undefined}
                        rel={contact.external ? "noreferrer noopener" : undefined}
                        aria-label={`${contact.label}: ${contact.detail}`}
                        className={`group relative flex items-center gap-1.5 px-3.5 py-2.5 text-[11px] font-mono uppercase tracking-wider transition-colors duration-200 ${
                            isDark
                                ? "text-[#d6ccb9] hover:text-[#0C0C0C] hover:bg-[#C9A227]"
                                : "text-[#4A3326] hover:text-[#FFF4EC] hover:bg-[#4A3326]"
                        }`}
                    >
                        {contact.icon}
                        <span className="hidden sm:inline">{contact.shortLabel}</span>

                        {/* Clean detail tooltip rising from the window edge */}
                        <span
                            className={`pointer-events-none absolute bottom-full right-0 px-2.5 py-1 text-[10px] font-mono normal-case tracking-normal whitespace-nowrap opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 border-t border-l ${
                                isDark
                                    ? "bg-[#14110d] border-[#8A6D1E]/55 text-[#F5F0E6]"
                                    : "bg-[#FFFFFF] border-[#4A3326]/20 text-[#4A3326]"
                            }`}
                        >
                            {contact.detail}
                        </span>
                    </a>
                ))}
            </nav>

            {/* ================================================================= */}
            {/* 4. DETAILED VIEW MODAL EXPANSION (Shared layoutId Morph) */}
            {/* ================================================================= */}
            <AnimatePresence>
                {selectedBuilding && (
                    <motion.div
                        key="modal-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={() => setSelectedBuilding(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
                    >
                        <motion.div
                            layoutId={`building-${selectedBuilding.instanceKey}`}
                            onClick={(e) => e.stopPropagation()}
                            transition={{ type: "spring", stiffness: 280, damping: 28 }}
                            className={`relative w-full max-w-2xl rounded-2xl border-2 p-6 sm:p-8 shadow-2xl overflow-hidden ${
                                isDark
                                    ? "bg-[#12100E] border-[#C9A227]/70 text-[#F5F0E6] shadow-[0_0_60px_rgba(201,162,39,0.25)]"
                                    : "bg-[#FFF4EC] border-[#4A3326]/40 text-[#4A3326] shadow-[0_25px_60px_rgba(74,51,38,0.25)]"
                            }`}
                        >
                            {/* Subtle Architectural Grid inside Modal */}
                            <div
                                className="pointer-events-none absolute inset-0 opacity-10"
                                style={{
                                    backgroundImage: isDark
                                        ? "linear-gradient(to right, rgba(201,162,39,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(201,162,39,0.25) 1px, transparent 1px)"
                                        : "linear-gradient(to right, rgba(74,51,38,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(74,51,38,0.2) 1px, transparent 1px)",
                                    backgroundSize: "26px 26px",
                                }}
                            />

                            {/* Modal Top Bar with Close "X" Button */}
                            <div className="relative z-10 flex items-start justify-between gap-4 mb-6">
                                <div>
                                    <div className="flex items-center gap-2.5 mb-2">
                                        <span
                                            className="w-2.5 h-2.5 rounded-full animate-pulse"
                                            style={{
                                                backgroundColor: selectedBuilding.accent,
                                                boxShadow: `0 0 12px ${selectedBuilding.accent}`,
                                            }}
                                        />
                                        <span className="text-xs font-mono uppercase tracking-widest text-[#C9A227]">
                                            {selectedBuilding.code} • {selectedBuilding.category}
                                        </span>
                                    </div>
                                    <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                                        {selectedBuilding.title}
                                    </h2>
                                    <p
                                        className={`mt-1 text-sm sm:text-base font-medium ${
                                            isDark ? "text-[#FFB088]" : "text-[#8A6D1E]"
                                        }`}
                                    >
                                        {selectedBuilding.subtitle}
                                    </p>
                                </div>

                                <button
                                    onClick={() => setSelectedBuilding(null)}
                                    aria-label="Close modal"
                                    className={`shrink-0 w-10 h-10 rounded-full border flex items-center justify-center font-mono text-lg transition-all duration-200 ${
                                        isDark
                                            ? "bg-[#1a1612] border-[#8A6D1E]/50 text-[#F5F0E6] hover:border-[#C9A227] hover:text-[#C9A227]"
                                            : "bg-[#FDFBF7] border-[#4A3326]/20 text-[#4A3326] hover:border-[#C9A227]"
                                    }`}
                                >
                                    ✕
                                </button>
                            </div>

                            {/* Metric Banner */}
                            <div
                                className={`relative z-10 mb-6 px-4 py-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 ${
                                    isDark
                                        ? "bg-[#0C0C0C]/80 border-[#8A6D1E]/35"
                                        : "bg-[#FDFBF7] border-[#4A3326]/15"
                                }`}
                            >
                                <span
                                    className={`text-xs font-mono uppercase tracking-widest ${
                                        isDark ? "text-[#a3998c]" : "text-[#756455]"
                                    }`}
                                >
                                    KEY SPECIFICATION
                                </span>
                                <span
                                    className="text-sm font-mono font-bold tracking-wider"
                                    style={{
                                        color: isDark ? selectedBuilding.accent : "#4A3326",
                                    }}
                                >
                                    {selectedBuilding.metric}
                                </span>
                            </div>

                            {/* Detailed Overview */}
                            <div className="relative z-10 space-y-5">
                                {selectedBuilding.photos && selectedBuilding.photos.length > 0 && (
                                    <div
                                        className={`grid gap-3 ${
                                            selectedBuilding.photos.length > 1
                                                ? "grid-cols-1 sm:grid-cols-2"
                                                : "grid-cols-1"
                                        }`}
                                    >
                                        {selectedBuilding.photos.map((photoSrc, i) => (
                                            <div
                                                key={photoSrc}
                                                className={`rounded-xl overflow-hidden border p-1.5 flex items-center justify-center ${
                                                    isDark
                                                        ? "bg-[#0C0C0C]/80 border-[#8A6D1E]/35"
                                                        : "bg-[#FDFBF7] border-[#4A3326]/15"
                                                }`}
                                            >
                                                <img
                                                    src={photoSrc}
                                                    alt={`${selectedBuilding.title} ${i + 1}`}
                                                    className="w-auto max-w-full max-h-56 object-contain rounded-lg"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <p
                                    className={`text-sm sm:text-base leading-relaxed ${
                                        isDark ? "text-[#d6ccb9]" : "text-[#5d4a3e]"
                                    }`}
                                >
                                    {selectedBuilding.description}
                                </p>

                                {/* Architectural Highlights */}
                                <div>
                                    <h4 className="text-xs font-mono uppercase tracking-widest text-[#C9A227] mb-3">
                                        System Highlights
                                    </h4>
                                    <ul className="space-y-2">
                                        {selectedBuilding.highlights.map((point, idx) => (
                                            <li
                                                key={idx}
                                                className={`flex items-start gap-2.5 text-sm ${
                                                    isDark ? "text-[#a3998c]" : "text-[#6c594b]"
                                                }`}
                                            >
                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 bg-[#C9A227]" />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Direct Action Links (for Comm Hub) */}
                                {selectedBuilding.links && (
                                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        {selectedBuilding.links.map((link) => (
                                            <a
                                                key={link.label}
                                                href={link.href}
                                                target={link.external ? "_blank" : undefined}
                                                rel={link.external ? "noreferrer noopener" : undefined}
                                                className={`group p-3.5 rounded-xl border transition-all duration-200 flex flex-col gap-1 ${
                                                    isDark
                                                        ? "bg-[#1a1612] border-[#C9A227]/40 hover:bg-[#C9A227] hover:text-[#0C0C0C]"
                                                        : "bg-[#F7EBE1] border-[#4A3326]/20 hover:bg-[#4A3326] hover:text-[#FFF4EC]"
                                                }`}
                                            >
                                                <span className="text-[10px] font-mono uppercase tracking-widest opacity-70 group-hover:opacity-100">
                                                    {link.label}
                                                </span>
                                                <span className="text-xs font-mono font-bold truncate">
                                                    {link.value} ↗
                                                </span>
                                            </a>
                                        ))}
                                    </div>
                                )}

                                {/* Tech Stack Tags */}
                                <div className="pt-2 flex flex-wrap gap-2">
                                    {selectedBuilding.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className={`px-3 py-1 rounded-full text-xs font-mono border ${
                                                isDark
                                                    ? "bg-[#1a1612] border-[#8A6D1E]/40 text-[#F5F0E6]"
                                                    : "bg-[#F7EBE1] border-[#4A3326]/15 text-[#4A3326]"
                                            }`}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Modal Footer */}
                            <div className="relative z-10 mt-8 pt-4 border-t border-[#8A6D1E]/25 flex items-center justify-between">
                                <span
                                    className={`text-[11px] font-mono uppercase tracking-widest ${
                                        isDark ? "text-[#8A6D1E]" : "text-[#756455]"
                                    }`}
                                >
                                    Press ESC or Close to return to belt
                                </span>
                                <button
                                    onClick={() => setSelectedBuilding(null)}
                                    className="px-5 py-2 rounded-full bg-[#C9A227] text-[#0C0C0C] font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#FFB088] transition-colors duration-200"
                                >
                                    Close
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ================================================================= */}
            {/* 4. INTERACTIVE 3D EDUCATION BOOK MODAL (Opened on click) */}
            {/* ================================================================= */}
            <EducationBookModal
                isOpen={isEducationModalOpen}
                onClose={() => setIsEducationModalOpen(false)}
                theme={theme}
            />
        </motion.div>
    );
}
