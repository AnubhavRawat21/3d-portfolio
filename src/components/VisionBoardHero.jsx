"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";

const GALLERY_PHOTOS = [
    {
        src: "/images/Robocon 2026 My photo.jpeg",
        label: "DD Robocon 2026 • IIT Delhi",
        desc: "With both competition robots at Lecture Hall Complex, IIT Delhi.",
    },
    {
        src: "/images/Robocon 2026 Spaced image (1).jpeg",
        label: "DD Robocon 2026 • AIR 5",
        desc: "Celebrating All India Rank 5 with the core robotics squad.",
    },
    {
        src: "/images/Robocon 2026 Competetion.jpeg",
        label: "DD Robocon 2026 • Arena Floor",
        desc: "Live match readiness on the IIT Delhi competition arena.",
    },
    {
        src: "/images/Robocon 2026 Team photo.jpeg",
        label: "SRM Team Robocon • Full Squad",
        desc: "Full SRM Team Robocon contingent at DD Robocon 2026.",
    },
    {
        src: "/images/Publication.jpg",
        label: "DeepSight • ICBSII 2026",
        desc: "Wearable AI navigation system tested with live depth & YOLO edge inference.",
    },
    {
        src: "/images/Publication certificate.jpg",
        label: "ICBSII 2026 • Best Paper Award",
        desc: "IEEE Certificate of Appreciation — Best Paper Award for DeepSight.",
    },
    {
        src: "/images/robocon.jpeg",
        label: "Robocon • ArUco Localization",
        desc: "Autonomous robots with ArUco fiducial markers during campus trials.",
    },
    {
        src: "/images/locktron.jpeg",
        label: "LockTron • Vision Hardware",
        desc: "Real-time OpenCV target tracking & X-Y stepper/servo hardware prototype.",
    },
    {
        src: "/images/ros2.jpeg",
        label: "Swarm Robotics • ROS 2",
        desc: "Holonomic drive robot CAD & autonomous docking manipulator.",
    },
    {
        src: "/images/sawara.jpeg",
        label: "Sawara • AI Geo-Fencing",
        desc: "SIH platform pairing ML telemetry with Solidity smart contracts.",
    },
];

export default function VisionBoardHero({
    theme = "dark",
    onOpenProjects,
    onOpenEducation,
    onOpenContact,
}) {
    const isDark = theme === "dark";
    const containerRef = useRef(null);

    // Modal & Photo Gallery state
    const [activeModal, setActiveModal] = useState(null); // 'photo-gallery' | 'achievements' | 'publication' | 'wish-roadmap' | 'travel'
    const [galleryIndex, setGalleryIndex] = useState(0);

    // Mouse hover tracking for smooth gliding across the enlarged board
    const mousePanX = useMotionValue(0);
    const mousePanY = useMotionValue(0);
    const springX = useSpring(mousePanX, { damping: 30, stiffness: 120 });
    const springY = useSpring(mousePanY, { damping: 30, stiffness: 120 });

    // Drag detection to avoid accidental clicks when panning
    const dragStartPos = useRef({ x: 0, y: 0 });
    const isDragging = useRef(false);

    const handlePointerDown = (e) => {
        dragStartPos.current = { x: e.clientX, y: e.clientY };
        isDragging.current = false;
    };

    const handlePointerMove = (e) => {
        const dist = Math.hypot(
            e.clientX - dragStartPos.current.x,
            e.clientY - dragStartPos.current.y
        );
        if (dist > 7) {
            isDragging.current = true;
        }

        // Also update smooth mouse-tracking glide if container is present
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            mousePanX.set(nx * -180);
            mousePanY.set(ny * -120);
        }
    };

    const safeClick = (fn) => (e) => {
        if (isDragging.current) return;
        e?.stopPropagation?.();
        fn();
    };

    const handleProjects = () => {
        if (onOpenProjects) onOpenProjects();
        else {
            const el = document.getElementById("projects-conveyor");
            if (el) el.scrollIntoView({ behavior: "smooth" });
        }
    };

    const handleEducation = () => {
        if (onOpenEducation) onOpenEducation();
    };

    const handleContact = () => {
        if (onOpenContact) onOpenContact();
        else {
            const el = document.getElementById("contact-uplink");
            if (el) el.scrollIntoView({ behavior: "smooth" });
            else {
                const footer = document.querySelector("footer");
                if (footer) footer.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    return (
        <section
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            className={`relative w-full h-screen overflow-hidden select-none flex items-center justify-center transition-colors duration-500 cursor-grab active:cursor-grabbing ${
                isDark ? "bg-[#100E0C] text-[#F5F0E6]" : "bg-[#F5EFE8] text-[#4A3326]"
            }`}
            style={{
                backgroundImage: isDark
                    ? "radial-gradient(rgba(201,162,39,0.15) 1.2px, transparent 1.2px)"
                    : "radial-gradient(rgba(74,51,38,0.14) 1.2px, transparent 1.2px)",
                backgroundSize: "28px 28px",
            }}
        >
            {/* Ambient Gold Glow */}
            <div
                className={`absolute w-[900px] h-[600px] rounded-full blur-[180px] pointer-events-none ${
                    isDark ? "bg-[#C9A227]/12" : "bg-[#FFB088]/20"
                }`}
            />

            {/* Floating Exploration Hint */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 pointer-events-auto">
                <div
                    className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-mono tracking-wider shadow-lg backdrop-blur-md transition-colors ${
                        isDark
                            ? "bg-[#161310]/90 border-[#8A6D1E]/40 text-[#C9A227]"
                            : "bg-[#FFFFFF]/90 border-[#4A3326]/20 text-[#4A3326]"
                    }`}
                >
                    <span className="w-2 h-2 rounded-full bg-[#C9A227] animate-pulse" />
                    <span>✦ Move mouse or drag to explore board • Click notes to interact</span>
                </div>
            </div>

            {/* ================================================================= */}
            {/* THE ENLARGED WHITEBOARD CANVAS (Fixed at 85% Scale, Draggable) */}
            {/* ================================================================= */}
            <motion.div
                drag
                dragConstraints={{ left: -320, right: 320, top: -220, bottom: 220 }}
                dragElastic={0.12}
                style={{
                    x: springX,
                    y: springY,
                    scale: 0.85,
                }}
                className="relative w-[1720px] h-[980px] shrink-0 will-change-transform"
            >
                {/* Board Drop Shadow & Paper Foundation */}
                <div className="absolute inset-0 rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,0.45)] pointer-events-none" />

                {/* ============================================================= */}
                {/* 1. LEFT PANEL: SLATE BLACKBOARD "ANUBHAV RAWAT" + MANIFESTO */}
                {/* Matching exact PDF layout: 4 quadrants, huge text, white note */}
                {/* ============================================================= */}
                <div
                    onClick={safeClick(handleContact)}
                    className="absolute left-[30px] top-[30px] w-[670px] h-[920px] rounded-2xl border-[6px] border-[#D1CBC5] shadow-2xl p-8 flex flex-col justify-between overflow-hidden cursor-pointer group bg-[#161513] transition-all hover:border-[#C9A227]"
                    title="Click to view Contact Hub & Direct Uplink"
                >
                    {/* Metallic Texture Highlight on Frame Edge */}
                    <div className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-white/20 to-transparent pointer-events-none" />

                    {/* Chalk Crosshairs (Divided into 4 quadrants) */}
                    <div className="absolute inset-0 pointer-events-none opacity-30">
                        <div className="absolute inset-y-0 left-1/2 w-[1.5px] bg-white/70" />
                        <div className="absolute inset-x-0 top-1/2 h-[1.5px] bg-white/70" />
                    </div>

                    {/* Bold Typography: ANUBHAV RAWAT */}
                    <div className="relative z-10 pt-10">
                        <h1 className="font-syne text-[72px] font-black tracking-[-0.03em] leading-[0.94] text-white drop-shadow-[0_8px_16px_rgba(0,0,0,0.8)] select-none">
                            ANUBHAV
                            <br />
                            <span className="text-[#F5F0E6]">RAWAT</span>
                        </h1>
                        <div className="mt-6 flex items-center gap-3">
                            <img
                                src="/images/ar-logo-gold.png"
                                alt="AR"
                                className="h-7 w-auto object-contain select-none"
                            />
                            <span className="px-3 py-1 rounded-full text-xs font-mono tracking-widest uppercase bg-[#C9A227]/20 text-[#C9A227] border border-[#C9A227]/40">
                                Portfolio Vision Board 2026
                            </span>
                        </div>
                    </div>

                    {/* Pinned Research Publication Card (Middle of Blackboard) */}
                    <div
                        onClick={safeClick(() => setActiveModal("publication"))}
                        className="relative z-10 w-[595px] my-auto bg-[#FFFDF7] text-[#1C1814] p-4 rounded-lg shadow-2xl border border-[#DFD4BC] transform rotate-[1deg] hover:rotate-0 hover:scale-[1.02] transition-all cursor-pointer group/pub"
                        title="Click to inspect ICBSII 2026 Research Publication & Best Paper Award"
                    >
                        {/* Gold Push Pin at Top */}
                        <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#C9A227] border-2 border-[#8A6D1E] shadow-md flex items-center justify-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
                        </span>

                        <div className="flex items-center justify-between pb-2 border-b border-black/15">
                            <div className="flex items-center gap-2">
                                <span className="text-lg">📄</span>
                                <span className="font-syne font-black text-base uppercase tracking-tight text-[#1E1B15]">
                                    PUBLICATIONS
                                </span>
                            </div>
                            <span className="text-[10px] font-mono uppercase tracking-widest font-bold px-2.5 py-0.5 rounded bg-[#C9A227] text-black">
                                Best Paper • ICBSII 2026 ↗
                            </span>
                        </div>

                        <div className="mt-2.5 flex items-center gap-3">
                            {/* Uncropped Mini Photo Stack of Publication & Certificate */}
                            <div className="relative w-[170px] h-[108px] shrink-0">
                                <div className="absolute left-0 top-1 w-[108px] p-1 bg-white rounded shadow-md border border-black/15 transform rotate-[-4deg]">
                                    <img
                                        src="/images/Publication.jpg"
                                        alt="DeepSight Publication"
                                        className="w-full h-auto block rounded-xs"
                                    />
                                </div>
                                <div className="absolute right-0 top-0 w-[92px] p-1 bg-white rounded shadow-lg border border-black/15 transform rotate-[5deg]">
                                    <img
                                        src="/images/Publication certificate.jpg"
                                        alt="ICBSII 2026 Best Paper Certificate"
                                        className="w-full h-auto block rounded-xs"
                                    />
                                </div>
                            </div>

                            <div className="flex-1 min-w-0">
                                <h3 className="font-syne font-extrabold text-[13px] leading-snug text-[#1C1814]">
                                    DeepSight: AI-Driven Navigation Assistance for the Visually Impaired
                                </h3>
                                <p className="mt-1 font-mono text-[9.5px] text-[#6E6254] leading-relaxed">
                                    Best Paper Award at ICBSII 2026 (SSN College of Engineering, Mar 9–11, 2026) &bull; LiteMono + YOLO + Raspberry Pi Zero
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Pinned Manifesto Card on Bottom-Left with 4 Terracotta Push Pins */}
                    <div
                        onClick={safeClick(handleContact)}
                        className="relative z-10 w-[420px] bg-[#FFFFFF] text-[#1C1814] p-6 rounded-md shadow-2xl border border-black/15 transform rotate-[-1deg] group-hover:scale-102 transition-transform"
                    >
                        {/* 4 Terracotta Red Push Pins on the corners */}
                        <span className="absolute -top-2.5 -left-2.5 w-5 h-5 rounded-full bg-[#C0392B] border-2 border-[#962D22] shadow-md flex items-center justify-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                        </span>
                        <span className="absolute -bottom-2.5 -left-2.5 w-5 h-5 rounded-full bg-[#C0392B] border-2 border-[#962D22] shadow-md flex items-center justify-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                        </span>
                        <span className="absolute -top-2.5 -right-2.5 w-5 h-5 rounded-full bg-[#C0392B] border-2 border-[#962D22] shadow-md flex items-center justify-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                        </span>
                        <span className="absolute -bottom-2.5 -right-2.5 w-5 h-5 rounded-full bg-[#C0392B] border-2 border-[#962D22] shadow-md flex items-center justify-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                        </span>

                        <p className="font-mono text-xs uppercase tracking-wide font-extrabold leading-relaxed text-[#1F1B17]">
                            USE THIS VISION BOARD WHITEBOARD TO CLEARLY VISUALIZE YOUR GOALS, STAY FOCUSED ON WHAT MATTERS, AND REGULARLY UPDATE YOUR PROGRESS AS YOU MOVE CLOSER TO ACHIEVING YOUR DREAMS.
                        </p>

                        <div className="mt-4 pt-3 border-t border-black/15 flex items-center justify-between text-xs font-mono font-bold text-[#7F756B]">
                            <span>SRM IST &bull; CHENNAI</span>
                            <span className="text-[#1C1814]">@REALLYGREATSITE</span>
                        </div>
                    </div>
                </div>

                {/* ============================================================= */}
                {/* 2. CRUMPLED CRAFT PAPER BACKGROUND LAYER (Between Notes) */}
                {/* ============================================================= */}
                <div
                    className="absolute left-[725px] top-[140px] w-[340px] h-[480px] pointer-events-none rounded-2xl opacity-40 transform rotate-[-4deg]"
                    style={{
                        background:
                            "radial-gradient(ellipse at center, rgba(215,190,160,0.6) 0%, rgba(190,165,135,0.4) 60%, transparent 85%)",
                        filter: "blur(1px)",
                    }}
                />

                {/* ============================================================= */}
                {/* 3. TOP-RIGHT: YELLOW LINED "PROJECTS" NOTEPAD + 3 STICKY NOTES */}
                {/* Matching exact PDF: Round pin at top, PROJECTS header, 3 notes */}
                {/* ============================================================= */}
                <div
                    onClick={safeClick(handleProjects)}
                    className="absolute left-[730px] top-[40px] w-[570px] h-[430px] rounded-lg shadow-2xl border cursor-pointer transition-all duration-300 transform rotate-[-1.5deg] hover:rotate-0 hover:scale-102 bg-[#FFFBE6] text-[#1E1B15] border-[#E5DEBE] p-7 flex flex-col justify-between group"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(transparent, transparent 27px, rgba(74,51,38,0.12) 27px, rgba(74,51,38,0.12) 28px)",
                    }}
                    title="Click to jump directly to Mechanical Conveyor Belt"
                >
                    {/* Beige Round Tape/Pin at Top */}
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#E5D2BA] border-2 border-[#CBB397] shadow-md flex items-center justify-center">
                        <span className="w-2 h-2 rounded-full bg-[#8A6D1E]" />
                    </div>

                    {/* Left Spiral Perforations */}
                    <div className="absolute -left-2 top-8 bottom-8 flex flex-col justify-around">
                        {[...Array(9)].map((_, i) => (
                            <div
                                key={i}
                                className="w-3.5 h-3.5 rounded-full bg-[#100E0C] border border-[#E5DEBE]"
                            />
                        ))}
                    </div>

                    {/* Header: PROJECTS */}
                    <div className="flex items-center justify-between pb-3 border-b-2 border-[#4A3326]/25 pl-4">
                        <h2 className="font-syne font-black text-4xl tracking-tight uppercase text-[#1E1B15]">
                            PROJECTS
                        </h2>
                        <span className="text-[11px] font-mono uppercase tracking-widest font-bold px-3 py-1 rounded bg-[#C9A227] text-black shadow-sm group-hover:scale-105 transition-transform">
                            Jump to Conveyor &rarr;
                        </span>
                    </div>

                    {/* Scattered Sticky Notes & Project Photos (Random Collage) */}
                    <div className="relative w-full h-[295px] pl-4">
                        {/* Sticky Note 1: Top-Left */}
                        <div className="absolute left-2 top-3 w-[156px] p-2.5 rounded bg-white shadow-md border border-[#E0D5B5] transform rotate-[-3deg] z-10">
                            <p className="font-mono text-[9px] font-black uppercase tracking-wider text-[#2A231C] leading-snug">
                                ACHIEVE FINANCIAL STABILITY AND INDEPENDENCE
                            </p>
                            <span className="mt-1.5 block text-[8.5px] font-mono text-[#C9A227] font-bold">
                                &bull; GDB Spring Boot
                            </span>
                        </div>

                        {/* Photo 1: Swarm Robotics ROS 2 (Top-Center) */}
                        <div className="absolute left-[184px] top-1 w-[144px] p-1.5 bg-white rounded shadow-lg border border-black/15 transform rotate-[4deg] z-20">
                            <img
                                src="/images/ros2.jpeg"
                                alt="Swarm Robotics ROS 2"
                                className="w-full h-auto block rounded-xs"
                            />
                        </div>

                        {/* Sticky Note 2: Top-Right */}
                        <div className="absolute right-2 top-2 w-[156px] p-2.5 rounded bg-white shadow-md border border-[#E0D5B5] transform rotate-[2.5deg] z-10">
                            <p className="font-mono text-[9px] font-black uppercase tracking-wider text-[#2A231C] leading-snug">
                                LIVE A BALANCED AND HAPPY LIFE
                            </p>
                            <span className="mt-1.5 block text-[8.5px] font-mono text-[#C9A227] font-bold">
                                &bull; Sawara Web3
                            </span>
                        </div>

                        {/* Photo 2: DeepSight AI (Bottom-Left) */}
                        <div className="absolute left-5 bottom-2 w-[150px] p-1.5 bg-white rounded shadow-lg border border-black/15 transform rotate-[3deg] z-20">
                            <img
                                src="/images/Publication.jpg"
                                alt="DeepSight AI Navigation"
                                className="w-full h-auto block rounded-xs"
                            />
                        </div>

                        {/* Sticky Note 3: Bottom-Center */}
                        <div className="absolute left-[190px] bottom-3 w-[162px] p-2.5 rounded bg-white shadow-md border border-[#E0D5B5] transform rotate-[-2deg] z-10">
                            <p className="font-mono text-[9px] font-black uppercase tracking-wider text-[#2A231C] leading-snug">
                                BUILD A MEANINGFUL AND FULFILLING CAREER
                            </p>
                            <span className="mt-1.5 block text-[8.5px] font-mono text-[#C9A227] font-bold">
                                &bull; DeepSight AI &amp; Swarm
                            </span>
                        </div>

                        {/* Photo 3: Sawara Web3 (Bottom-Right) */}
                        <div className="absolute right-3 bottom-2 w-[146px] p-1.5 bg-white rounded shadow-lg border border-black/15 transform rotate-[-4deg] z-20">
                            <img
                                src="/images/sawara.jpeg"
                                alt="Sawara AI Geo-Fencing"
                                className="w-full h-auto block rounded-xs"
                            />
                        </div>
                    </div>
                </div>

                {/* ============================================================= */}
                {/* 4. POLAROID PHOTO STACK / COLLAGE (All Photos, Uncropped) */}
                {/* ============================================================= */}
                <div className="absolute left-[1315px] top-[15px] w-[385px] h-[220px]">
                    {/* Photo 1: Robocon 2026 My Photo (Portrait - Natural Aspect) */}
                    <div
                        onClick={safeClick(() => {
                            setGalleryIndex(0);
                            setActiveModal("photo-gallery");
                        })}
                        className="absolute left-0 top-2 w-[92px] p-1 pb-2.5 bg-white rounded shadow-2xl border border-black/15 transform rotate-[-7deg] cursor-pointer z-10 hover:z-50 hover:rotate-0 hover:scale-115 transition-all duration-300"
                        title="DD Robocon 2026 • IIT Delhi — Click to view full photo"
                    >
                        <span className="absolute -top-2 left-3 w-3.5 h-3.5 rounded-full bg-[#7D9D5B] border border-[#556B2F] shadow-md" />
                        <img
                            src="/images/Robocon 2026 My photo.jpeg"
                            alt="DD Robocon 2026 My Photo"
                            className="w-full h-auto block rounded-xs"
                        />
                        <div className="mt-1 text-center font-mono text-[7px] uppercase text-[#4A3326] font-extrabold truncate">
                            IIT Delhi ↗
                        </div>
                    </div>

                    {/* Photo 2: Robocon 2026 AIR 5 Spaced Squad (Landscape - Natural Aspect) */}
                    <div
                        onClick={safeClick(() => {
                            setGalleryIndex(1);
                            setActiveModal("photo-gallery");
                        })}
                        className="absolute left-[76px] top-0 w-[138px] p-1 pb-2.5 bg-white rounded shadow-2xl border border-black/15 transform rotate-[3deg] cursor-pointer z-20 hover:z-50 hover:rotate-0 hover:scale-115 transition-all duration-300"
                        title="DD Robocon 2026 • AIR 5 — Click to view full photo"
                    >
                        <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#7D9D5B] border border-[#556B2F] shadow-md" />
                        <img
                            src="/images/Robocon 2026 Spaced image (1).jpeg"
                            alt="DD Robocon 2026 AIR 5"
                            className="w-full h-auto block rounded-xs"
                        />
                        <div className="mt-1 text-center font-mono text-[7px] uppercase text-[#4A3326] font-extrabold truncate">
                            AIR 5 Squad ↗
                        </div>
                    </div>

                    {/* Photo 3: Robocon 2026 Competition Arena (Wide - Natural Aspect) */}
                    <div
                        onClick={safeClick(() => {
                            setGalleryIndex(2);
                            setActiveModal("photo-gallery");
                        })}
                        className="absolute right-0 top-2 w-[156px] p-1 pb-2.5 bg-white rounded shadow-2xl border border-black/15 transform rotate-[6deg] cursor-pointer z-10 hover:z-50 hover:rotate-0 hover:scale-115 transition-all duration-300"
                        title="DD Robocon 2026 Arena — Click to view full photo"
                    >
                        <span className="absolute -top-2 right-4 w-3.5 h-3.5 rounded-full bg-[#7D9D5B] border border-[#556B2F] shadow-md" />
                        <img
                            src="/images/Robocon 2026 Competetion.jpeg"
                            alt="DD Robocon 2026 Competition"
                            className="w-full h-auto block rounded-xs"
                        />
                        <div className="mt-1 text-center font-mono text-[7px] uppercase text-[#4A3326] font-extrabold truncate">
                            Arena Floor ↗
                        </div>
                    </div>

                    {/* Photo 4: Robocon 2026 Full Team Photo (Landscape - Natural Aspect) */}
                    <div
                        onClick={safeClick(() => {
                            setGalleryIndex(3);
                            setActiveModal("photo-gallery");
                        })}
                        className="absolute left-[180px] top-[76px] w-[142px] p-1 pb-2.5 bg-white rounded shadow-2xl border border-black/15 transform rotate-[-3deg] cursor-pointer z-30 hover:z-50 hover:rotate-0 hover:scale-115 transition-all duration-300"
                        title="SRM Team Robocon Full Squad — Click to view full photo"
                    >
                        <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#C0392B] border border-[#962D22] shadow-md" />
                        <img
                            src="/images/Robocon 2026 Team photo.jpeg"
                            alt="SRM Team Robocon"
                            className="w-full h-auto block rounded-xs"
                        />
                        <div className="mt-1 text-center font-mono text-[7px] uppercase text-[#4A3326] font-extrabold truncate">
                            Team Robocon ↗
                        </div>
                    </div>

                    {/* Photo 5: LockTron Hardware (Landscape - Natural Aspect) */}
                    <div
                        onClick={safeClick(() => {
                            setGalleryIndex(7);
                            setActiveModal("photo-gallery");
                        })}
                        className="absolute left-[54px] top-[108px] w-[124px] p-1 pb-2.5 bg-white rounded shadow-2xl border border-black/15 transform rotate-[5deg] cursor-pointer z-40 hover:z-50 hover:rotate-0 hover:scale-115 transition-all duration-300"
                        title="LockTron Vision Hardware — Click to view all 10 photos"
                    >
                        <span className="absolute -top-2 left-4 w-3.5 h-3.5 rounded-full bg-[#C9A227] border border-[#8A6D1E] shadow-md" />
                        <img
                            src="/images/locktron.jpeg"
                            alt="LockTron Vision Hardware"
                            className="w-full h-auto block rounded-xs"
                        />
                        <div className="mt-1 text-center font-mono text-[7px] uppercase text-[#4A3326] font-extrabold truncate">
                            +5 Photos ↗
                        </div>
                    </div>
                </div>

                {/* ============================================================= */}
                {/* 4B. ACHIEVEMENTS PINNED CARD (Right-Middle) */}
                {/* ============================================================= */}
                <div
                    onClick={safeClick(() => setActiveModal("achievements"))}
                    className="absolute left-[1320px] top-[235px] w-[370px] h-[205px] rounded-lg shadow-2xl border cursor-pointer transition-all duration-300 transform rotate-[1.5deg] hover:rotate-0 hover:scale-102 bg-[#FFFDF7] text-[#1E1B15] border-[#DFD4BC] p-4 flex flex-col justify-between group"
                    title="Click to inspect Achievements & Honors"
                >
                    {/* Gold / Red Push Pin at Top */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#C9A227] border-2 border-[#8A6D1E] shadow-md flex items-center justify-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
                    </div>

                    <div className="flex items-center justify-between pb-2 border-b border-[#4A3326]/15">
                        <div className="flex items-center gap-2">
                            <span className="text-lg">🏆</span>
                            <h3 className="font-syne font-black text-xl uppercase tracking-tight text-[#1E1B15]">
                                ACHIEVEMENTS
                            </h3>
                        </div>
                        <span className="text-[9px] font-mono uppercase tracking-widest font-bold px-2 py-0.5 rounded bg-[#C9A227]/25 text-[#4A3326] group-hover:bg-[#C9A227] transition-colors">
                            View All ↗
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="p-2 rounded bg-[#FFFBE6] border border-[#E5DEBE]">
                            <div className="font-mono text-[9px] font-black uppercase text-[#2A231C]">
                                DD ROBOCON 2026
                            </div>
                            <div className="font-mono text-[8.5px] text-[#8A6D1E] font-bold">
                                AIR 5
                            </div>
                        </div>
                        <div className="p-2 rounded bg-[#FFFBE6] border border-[#E5DEBE]">
                            <div className="font-mono text-[9px] font-black uppercase text-[#2A231C]">
                                GOOGLE CODE TO LEARN
                            </div>
                            <div className="font-mono text-[8.5px] text-[#8A6D1E] font-bold">
                                2018
                            </div>
                        </div>
                        <div className="p-2 rounded bg-[#FFFBE6] border border-[#E5DEBE]">
                            <div className="font-mono text-[9px] font-black uppercase text-[#2A231C]">
                                SIH SELECTION 2026
                            </div>
                            <div className="font-mono text-[8.5px] text-[#8A6D1E] font-bold">
                                College Level
                            </div>
                        </div>
                        <div className="p-2 rounded bg-[#FFFBE6] border border-[#E5DEBE]">
                            <div className="font-mono text-[9px] font-black uppercase text-[#2A231C]">
                                E-YANTRA
                            </div>
                            <div className="font-mono text-[8.5px] text-[#8A6D1E] font-bold">
                                Semi-Finals
                            </div>
                        </div>
                    </div>
                </div>

                {/* ============================================================= */}
                {/* 5. BOTTOM-CENTER: WHITE GRAPH PAPER "EDUCATION" + OPEN BOOK */}
                {/* Yellow washi tape at top, open book polaroid, 3 sticky notes */}
                {/* ============================================================= */}
                <div
                    onClick={safeClick(handleEducation)}
                    className="absolute left-[630px] top-[500px] w-[390px] h-[450px] rounded-lg shadow-2xl border cursor-pointer transition-all duration-300 transform rotate-[1.5deg] hover:rotate-0 hover:scale-102 bg-[#FFFFFF] text-[#1E1B15] border-[#D6CEC4] p-6 flex flex-col justify-between group"
                    style={{
                        backgroundImage:
                            "linear-gradient(#E8E3DB 1.5px, transparent 1.5px), linear-gradient(90deg, #E8E3DB 1.5px, transparent 1.5px)",
                        backgroundSize: "20px 20px",
                    }}
                    title="Click to Flip Open 3D Education Diary"
                >
                    {/* Orange/Yellow Washi Tape at Top */}
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#F4D03F]/90 border-x border-[#D4AC0D] shadow-sm transform rotate-[-1deg]" />

                    {/* Header & Open Book Polaroid */}
                    <div>
                        <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/15">
                            <h2 className="font-syne font-black text-2xl tracking-tight uppercase text-[#1E1B15]">
                                EDUCATION
                            </h2>
                            <span className="text-[10px] font-mono uppercase tracking-widest font-bold px-2.5 py-0.5 rounded bg-[#C9A227] text-black shadow-xs group-hover:scale-105 transition-transform shrink-0">
                                Open 3D Book 📖
                            </span>
                        </div>

                        {/* Open Book Polaroid + Notes */}
                        <div className="mt-4 flex gap-3 items-start">
                            {/* Open Book Polaroid on Left */}
                            <div className="w-[116px] shrink-0 p-1.5 pb-2.5 bg-[#FAF7F2] rounded shadow-md border border-black/15 transform rotate-[-4deg] group-hover:rotate-0 transition-transform relative">
                                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#BDC3C7] border border-[#7F8C8D] shadow-xs" />
                                <img
                                    src="/images/education-diary.jpg"
                                    alt="Education Diary"
                                    className="w-full h-auto block rounded-xs"
                                />
                                <div className="mt-1 text-center font-mono text-[8px] font-bold text-[#4A3326]">
                                    My Diary
                                </div>
                            </div>

                            {/* Sticky Notes 1 & 2 */}
                            <div className="flex-1 space-y-2">
                                <div className="p-2.5 rounded bg-[#FFFBEA] border border-[#E0D5B5] shadow-xs">
                                    <div className="font-mono text-[9px] font-black uppercase text-[#2A231C]">
                                        LAUNCH A SMALL CREATIVE PROJECT
                                    </div>
                                    <div className="text-[9px] font-mono text-[#C9A227] font-bold mt-0.5">
                                        SRM IST B.Tech CSE (9.39)
                                    </div>
                                </div>
                                <div className="p-2.5 rounded bg-[#FFFBEA] border border-[#E0D5B5] shadow-xs">
                                    <div className="font-mono text-[9px] font-black uppercase text-[#2A231C]">
                                        BUILD A HEALTHIER DAILY ROUTINE
                                    </div>
                                    <div className="text-[9px] font-mono text-[#6E6254] mt-0.5">
                                        Decentralized Systems &amp; Robotics
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Sticky Note 3 */}
                    <div className="p-2.5 rounded bg-[#FFFBEA] border border-[#E0D5B5] shadow-xs flex items-center justify-between">
                        <div>
                            <div className="font-mono text-[9.5px] font-black uppercase text-[#2A231C]">
                                LEARN A NEW SKILL THAT SUPPORTS MY GROWTH
                            </div>
                            <div className="text-[9px] font-mono text-[#C9A227] font-bold mt-0.5">
                                DAV Public School &bull; 94.6% Distinction &bull; CBSE
                            </div>
                        </div>
                        <span className="text-base">➔</span>
                    </div>
                </div>

                {/* ============================================================= */}
                {/* 6. BOTTOM-RIGHT: PEACH KRAFT SHEET "I WISH TO TRY" & "PLACES" */}
                {/* Sticky notes + 3 travel polaroids with red pushpins */}
                {/* ============================================================= */}
                <div
                    className="absolute left-[1050px] top-[460px] w-[640px] h-[490px] rounded-xl shadow-2xl border p-7 flex flex-col justify-between transition-all transform rotate-[-1deg] bg-[#FCE9D8] text-[#36271D] border-[#E9CCA8] relative"
                >
                    {/* Beige Round Tape at Top-Right */}
                    <div className="absolute -top-3.5 right-8 w-8 h-8 rounded-full bg-[#E5D2BA] border-2 border-[#CBB397] shadow-md flex items-center justify-center">
                        <span className="w-2 h-2 rounded-full bg-[#8A6D1E]" />
                    </div>

                    {/* Top Section: I WISH TO TRY */}
                    <div
                        onClick={safeClick(() => setActiveModal("wish-roadmap"))}
                        className="cursor-pointer group pb-3 border-b border-[#4A3326]/20"
                        title="Click to view Future Technical Roadmap"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="font-syne font-black text-2xl uppercase tracking-tight text-[#36271D]">
                                I WISH TO TRY
                            </h3>
                            <span className="text-[10px] font-mono font-bold text-[#C9A227] px-2 py-0.5 rounded bg-white/70 group-hover:scale-105 transition-transform">
                                Explore Roadmap ↗
                            </span>
                        </div>

                        {/* 3 Sticky Notes */}
                        <div className="grid grid-cols-3 gap-3">
                            <div className="p-2.5 rounded bg-white shadow-md border border-[#E8CDBC] transform rotate-[-1deg]">
                                <p className="font-mono text-[9.5px] font-black uppercase text-[#2A231C] leading-snug">
                                    MORNING JOURNALING FOR CLARITY
                                </p>
                            </div>
                            <div className="p-2.5 rounded bg-white shadow-md border border-[#E8CDBC] transform rotate-[1.5deg]">
                                <p className="font-mono text-[9.5px] font-black uppercase text-[#2A231C] leading-snug">
                                    A NEW HOBBY LIKE PAINTING OR PHOTOGRAPHY
                                </p>
                            </div>
                            <div className="p-2.5 rounded bg-white shadow-md border border-[#E8CDBC] transform rotate-[-1deg]">
                                <p className="font-mono text-[9.5px] font-black uppercase text-[#2A231C] leading-snug">
                                    SPEAKING CONFIDENTLY IN PUBLIC SETTINGS
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Section: PLACE I WANT TO GO */}
                    <div
                        onClick={safeClick(() => setActiveModal("travel"))}
                        className="cursor-pointer group pt-2"
                        title="Click to view Travel Destinations & Inspirations"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="font-syne font-black text-2xl uppercase tracking-tight text-[#36271D]">
                                PLACE I WANT TO GO
                            </h3>
                            <span className="text-[10px] font-mono font-bold text-[#C9A227] px-2 py-0.5 rounded bg-white/70 group-hover:scale-105 transition-transform">
                                View Destinations ✈
                            </span>
                        </div>

                        {/* 3 Polaroids with Red Pushpins + Caption Card */}
                        <div className="grid grid-cols-12 gap-3 items-end">
                            {/* Photo 1: Japan / Shibuya */}
                            <div className="col-span-3 p-2 pb-3 bg-white rounded shadow-md border border-black/10 transform rotate-[-2deg] relative">
                                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#C0392B] border border-[#962D22] shadow-xs" />
                                <div className="w-full h-20 bg-[#E8E2D6] rounded flex flex-col items-center justify-center text-2xl">
                                    🏮
                                </div>
                                <div className="mt-1 text-center font-mono text-[8px] font-bold text-[#36271D]">
                                    Shibuya
                                </div>
                            </div>

                            {/* Photo 2: Switzerland */}
                            <div className="col-span-3 p-2 pb-3 bg-white rounded shadow-md border border-black/10 transform rotate-[1.5deg] relative">
                                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#C0392B] border border-[#962D22] shadow-xs" />
                                <div className="w-full h-20 bg-[#E8E2D6] rounded flex flex-col items-center justify-center text-2xl">
                                    🏔️
                                </div>
                                <div className="mt-1 text-center font-mono text-[8px] font-bold text-[#36271D]">
                                    Swiss Alps
                                </div>
                            </div>

                            {/* White Caption Card as in PDF */}
                            <div className="col-span-3 p-2 rounded bg-white/95 shadow-md border border-[#E8CDBC] text-[8.5px] font-mono font-bold leading-tight text-[#36271D]">
                                <p>&bull; JAPAN FOR CULTURE AND INSPIRATION</p>
                                <p className="mt-1">&bull; SWITZERLAND FOR NATURE AND CALM</p>
                                <p className="mt-1">&bull; BALI FOR A RESET</p>
                            </div>

                            {/* Photo 3: Bali */}
                            <div className="col-span-3 p-2 pb-3 bg-white rounded shadow-md border border-black/10 transform rotate-[-2deg] relative">
                                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#C0392B] border border-[#962D22] shadow-xs" />
                                <div className="w-full h-20 bg-[#E8E2D6] rounded flex flex-col items-center justify-center text-2xl">
                                    🌴
                                </div>
                                <div className="mt-1 text-center font-mono text-[8px] font-bold text-[#36271D]">
                                    Bali Reset
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* ================================================================= */}
            {/* INTERACTIVE MODALS FOR FIELD TEST, VISION, ROADMAP & TRAVEL */}
            {/* ================================================================= */}
            <AnimatePresence>
                {activeModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                        onClick={() => setActiveModal(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.92, y: 15 }}
                            onClick={(e) => e.stopPropagation()}
                            className={
                                activeModal === "photo-gallery"
                                    ? "relative w-full max-w-2xl rounded-md bg-white text-[#2A231C] border border-black/10 p-4 sm:p-5 pb-6 shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
                                    : `relative w-full max-w-lg rounded-2xl border-4 p-6 sm:p-7 shadow-2xl transition-colors ${
                                          isDark
                                              ? "bg-[#141210] border-[#8A6D1E]/60 text-[#F5F0E6]"
                                              : "bg-[#FFF9F3] border-[#4A3326]/30 text-[#4A3326]"
                                      }`
                            }
                        >
                            {/* Top Pushpin on Polaroid Card */}
                            {activeModal === "photo-gallery" && (
                                <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#7D9D5B] border-2 border-[#556B2F] shadow-md flex items-center justify-center">
                                    <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
                                </span>
                            )}

                            {/* Close Button */}
                            <button
                                onClick={() => setActiveModal(null)}
                                className={`absolute top-3 right-3 z-20 w-8 h-8 rounded-full border flex items-center justify-center text-sm font-bold transition-colors ${
                                    activeModal === "photo-gallery"
                                        ? "bg-white/90 border-black/20 text-[#2A231C] hover:bg-[#C0392B] hover:text-white"
                                        : "border-current/25 hover:bg-[#C0392B] hover:text-white"
                                }`}
                            >
                                ✕
                            </button>

                            {/* Modal Content Switch */}
                            {activeModal === "photo-gallery" && (
                                <div>
                                    {/* Full Uncropped Photo inside White Polaroid Frame */}
                                    <div className="w-full rounded-xs overflow-hidden bg-[#F7F5F0] flex items-center justify-center">
                                        <img
                                            src={GALLERY_PHOTOS[galleryIndex].src}
                                            alt={GALLERY_PHOTOS[galleryIndex].label}
                                            className="w-full h-auto max-h-[60vh] object-contain block"
                                        />
                                    </div>

                                    {/* Polaroid Bottom White Margin Caption */}
                                    <div className="mt-4 text-center px-2">
                                        <h3 className="font-syne font-black text-base sm:text-lg uppercase tracking-wide text-[#2A231C]">
                                            {GALLERY_PHOTOS[galleryIndex].label}
                                        </h3>
                                        <p className="text-xs font-mono text-[#6E6254] mt-1">
                                            {GALLERY_PHOTOS[galleryIndex].desc}
                                        </p>
                                    </div>

                                    {/* Stack / Collage Thumbnail Switcher */}
                                    <div className="mt-4 pt-3 border-t border-black/10 flex items-center justify-between gap-2">
                                        <button
                                            onClick={() =>
                                                setGalleryIndex(
                                                    (i) => (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                                                )
                                            }
                                            className="px-3 py-1.5 rounded-full border border-black/20 font-mono text-xs text-[#2A231C] hover:bg-[#2A231C] hover:text-white transition-colors"
                                        >
                                            ← Prev
                                        </button>

                                        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                                            {GALLERY_PHOTOS.map((photo, idx) => (
                                                <button
                                                    key={photo.src}
                                                    onClick={() => setGalleryIndex(idx)}
                                                    className={`p-0.5 rounded border-2 transition-all bg-white ${
                                                        galleryIndex === idx
                                                            ? "border-[#C9A227] scale-105 shadow-sm"
                                                            : "border-transparent opacity-55 hover:opacity-100"
                                                    }`}
                                                >
                                                    <img
                                                        src={photo.src}
                                                        alt={photo.label}
                                                        className="h-9 w-auto object-contain rounded-xs"
                                                    />
                                                </button>
                                            ))}
                                        </div>

                                        <button
                                            onClick={() =>
                                                setGalleryIndex((i) => (i + 1) % GALLERY_PHOTOS.length)
                                            }
                                            className="px-3 py-1.5 rounded-full border border-black/20 font-mono text-xs text-[#2A231C] hover:bg-[#2A231C] hover:text-white transition-colors"
                                        >
                                            Next →
                                        </button>
                                    </div>
                                </div>
                            )}

                            {activeModal === "achievements" && (
                                <div>
                                    <div className="flex items-center gap-3 pb-3 border-b border-current/15">
                                        <span className="text-3xl">🏆</span>
                                        <div>
                                            <h3 className="font-syne font-black text-xl uppercase">
                                                Achievements &amp; Honors
                                            </h3>
                                            <p className="text-xs font-mono opacity-70">
                                                Competitions, Research &amp; Academic Distinction
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-4 space-y-2.5 text-xs font-mono">
                                        <div className="p-3 rounded-lg border border-current/10 bg-current/5">
                                            <div className="flex items-center justify-between">
                                                <span className="font-bold text-[#C9A227]">
                                                    🤖 DD Robocon — AIR 5
                                                </span>
                                                <span className="text-[10px] opacity-65">2026</span>
                                            </div>
                                            <div className="opacity-80 mt-1">
                                                Achieved All India Rank 5 in DD Robocon 2026.
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-lg border border-current/10 bg-current/5">
                                            <div className="flex items-center justify-between">
                                                <span className="font-bold text-[#C9A227]">
                                                    💻 Google Code to Learn
                                                </span>
                                                <span className="text-[10px] opacity-65">2018</span>
                                            </div>
                                            <div className="opacity-80 mt-1">
                                                Google Code to Learn 2018.
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-lg border border-current/10 bg-current/5">
                                            <div className="flex items-center justify-between">
                                                <span className="font-bold text-[#C9A227]">
                                                    🛡️ Smart India Hackathon (SIH) — College Level Selection
                                                </span>
                                                <span className="text-[10px] opacity-65">2026</span>
                                            </div>
                                            <div className="opacity-80 mt-1">
                                                Selected at the college level for Smart India Hackathon (SIH) 2026.
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-lg border border-current/10 bg-current/5">
                                            <div className="flex items-center justify-between">
                                                <span className="font-bold text-[#C9A227]">
                                                    🛸 e-Yantra — Semi-Finals
                                                </span>
                                                <span className="text-[10px] opacity-65">Robotics</span>
                                            </div>
                                            <div className="opacity-80 mt-1">
                                                Qualified for the e-Yantra Semi-Finals.
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-5 flex justify-end">
                                        <button
                                            onClick={() => {
                                                setActiveModal(null);
                                                handleProjects();
                                            }}
                                            className="px-4 py-2 rounded-full bg-[#C9A227] text-black font-mono text-xs font-bold uppercase tracking-wider"
                                        >
                                            Explore Projects on Conveyor ➔
                                        </button>
                                    </div>
                                </div>
                            )}

                            {activeModal === "publication" && (
                                <div>
                                    <div className="flex items-center gap-3 pb-3 border-b border-current/15">
                                        <span className="text-3xl">📄</span>
                                        <div>
                                            <h3 className="font-syne font-black text-lg sm:text-xl uppercase leading-tight">
                                                DeepSight: AI-Driven Navigation Assistance for the Visually Impaired
                                            </h3>
                                            <p className="text-xs font-mono text-[#C9A227] font-bold mt-0.5">
                                                Best Paper Award &bull; ICBSII 2026 &bull; SSN College of Engineering (Mar 9–11, 2026)
                                            </p>
                                        </div>
                                    </div>
                                    {/* Full Uncropped Publication & Certificate Photos */}
                                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                                        <div className="rounded-lg overflow-hidden border border-current/15 bg-black/30 p-1 flex items-center justify-center">
                                            <img
                                                src="/images/Publication.jpg"
                                                alt="DeepSight Publication Showcase"
                                                className="w-full h-auto max-h-40 object-contain rounded-xs"
                                            />
                                        </div>
                                        <div className="rounded-lg overflow-hidden border border-current/15 bg-black/30 p-1 flex items-center justify-center">
                                            <img
                                                src="/images/Publication certificate.jpg"
                                                alt="ICBSII 2026 Best Paper Award Certificate"
                                                className="w-full h-auto max-h-40 object-contain rounded-xs"
                                            />
                                        </div>
                                    </div>
                                    <div className="mt-4 space-y-2 text-xs font-mono leading-relaxed opacity-90">
                                        <div className="flex items-start gap-2">
                                            <span className="text-[#C9A227] font-bold">&bull;</span>
                                            <span>Designed a real-time assistive navigation system using LiteMono depth estimation and YOLO-based object detection.</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-[#C9A227] font-bold">&bull;</span>
                                            <span>Implemented path planning with audio-based feedback for visually impaired users using a wearable camera system.</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-[#C9A227] font-bold">&bull;</span>
                                            <span>Deployed solution on Raspberry Pi Zero with optimized edge inference for low-power real-time performance.</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-[#C9A227] font-bold">&bull;</span>
                                            <span>Research paper accepted at ICBSII 2026 (SSN College of Engineering, March 9–11, 2026).</span>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex flex-wrap gap-1.5 text-[10px] font-mono">
                                        {["Python", "OpenCV", "LiteMono", "YOLO", "Raspberry Pi", "Edge AI", "Computer Vision"].map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2.5 py-1 rounded bg-[#C9A227]/20 text-[#C9A227]"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="mt-5 flex justify-end">
                                        <button
                                            onClick={() => {
                                                setActiveModal(null);
                                                handleProjects();
                                            }}
                                            className="px-4 py-2 rounded-full bg-[#C9A227] text-black font-mono text-xs font-bold uppercase tracking-wider"
                                        >
                                            View DeepSight on Conveyor ➔
                                        </button>
                                    </div>
                                </div>
                            )}

                            {activeModal === "wish-roadmap" && (
                                <div>
                                    <div className="flex items-center gap-3 pb-3 border-b border-current/15">
                                        <span className="text-3xl">🎯</span>
                                        <div>
                                            <h3 className="font-syne font-black text-xl uppercase">
                                                Roadmap &amp; Aspirations
                                            </h3>
                                            <p className="text-xs font-mono opacity-70">
                                                What I Wish to Try &amp; Explore
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-4 space-y-2.5 text-xs font-mono">
                                        <div className="p-3 rounded-lg border border-current/10 bg-current/5">
                                            <div className="font-bold text-[#C9A227]">
                                                1. Decentralized Multi-Agent Swarms
                                            </div>
                                            <div className="opacity-75 mt-0.5">
                                                Running peer-to-peer consensus directly on physical robotic agents without central controllers.
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-lg border border-current/10 bg-current/5">
                                            <div className="font-bold text-[#C9A227]">
                                                2. Zero-Knowledge State Proofs
                                            </div>
                                            <div className="opacity-75 mt-0.5">
                                                Verifying robot spatial boundaries with zk-SNARKs for trustless audit trails.
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-lg border border-current/10 bg-current/5">
                                            <div className="font-bold text-[#C9A227]">
                                                3. Technical Writing &amp; Speaking
                                            </div>
                                            <div className="opacity-75 mt-0.5">
                                                Sharing robotics &amp; blockchain research at global open-source engineering conferences.
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeModal === "travel" && (
                                <div>
                                    <div className="flex items-center gap-3 pb-3 border-b border-current/15">
                                        <span className="text-3xl">✈️</span>
                                        <div>
                                            <h3 className="font-syne font-black text-xl uppercase">
                                                Places I Want to Go
                                            </h3>
                                            <p className="text-xs font-mono opacity-70">
                                                Global Culture, Nature &amp; Reset
                                            </p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2.5 mt-4 text-center font-mono text-xs">
                                        <div className="p-3 rounded-lg border border-current/10 bg-current/5">
                                            <div className="text-2xl mb-1">🇯🇵</div>
                                            <div className="font-bold text-[#C9A227]">Japan</div>
                                            <div className="text-[10px] opacity-70 mt-1">
                                                Culture, robotics hubs &amp; Tokyo inspiration
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-lg border border-current/10 bg-current/5">
                                            <div className="text-2xl mb-1">🇨🇭</div>
                                            <div className="font-bold text-[#C9A227]">Switzerland</div>
                                            <div className="text-[10px] opacity-70 mt-1">
                                                Alpine nature &amp; tranquil focus
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-lg border border-current/10 bg-current/5">
                                            <div className="text-2xl mb-1">🇮🇩</div>
                                            <div className="font-bold text-[#C9A227]">Bali</div>
                                            <div className="text-[10px] opacity-70 mt-1">
                                                Mindfulness &amp; peaceful reset
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
