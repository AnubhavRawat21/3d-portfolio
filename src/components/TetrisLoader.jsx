"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

// Classic 7 Tetromino shapes and their relative matrix blocks
const PIECES = [
    // I piece
    {
        name: "I",
        color: "#C9A227", // Gold
        blocks: [
            [0, 1],
            [1, 1],
            [2, 1],
            [3, 1],
        ],
    },
    // O piece
    {
        name: "O",
        color: "#FFB088", // Peach/Amber
        blocks: [
            [1, 0],
            [2, 0],
            [1, 1],
            [2, 1],
        ],
    },
    // T piece
    {
        name: "T",
        color: "#F5F0E6", // Alabaster
        blocks: [
            [1, 0],
            [0, 1],
            [1, 1],
            [2, 1],
        ],
    },
    // L piece
    {
        name: "L",
        color: "#8A6D1E", // Bronze
        blocks: [
            [2, 0],
            [0, 1],
            [1, 1],
            [2, 1],
        ],
    },
    // J piece
    {
        name: "J",
        color: "#FFD8B1", // Soft apricot
        blocks: [
            [0, 0],
            [0, 1],
            [1, 1],
            [2, 1],
        ],
    },
    // S piece
    {
        name: "S",
        color: "#C9A227",
        blocks: [
            [1, 0],
            [2, 0],
            [0, 1],
            [1, 1],
        ],
    },
    // Z piece
    {
        name: "Z",
        color: "#FFB088",
        blocks: [
            [0, 0],
            [1, 0],
            [1, 1],
            [2, 1],
        ],
    },
];

const COLS = 10;
const ROWS = 16;
const CELL_SIZE = 20;

export default function TetrisLoader({ onComplete, theme = "dark" }) {
    const canvasRef = useRef(null);
    const [progress, setProgress] = useState(0);
    const [statusText, setStatusText] = useState("INITIALIZING CORE...");
    const isDark = theme === "dark";

    // Progress counter: 0 -> 100% over ~2.8 seconds
    useEffect(() => {
        const startTime = performance.now();
        const duration = 2800; // 2.8s

        const interval = setInterval(() => {
            const elapsed = performance.now() - startTime;
            const p = Math.min(100, Math.floor((elapsed / duration) * 100));
            setProgress(p);

            if (p < 25) {
                setStatusText("INITIALIZING NEURAL HEURISTICS...");
            } else if (p < 55) {
                setStatusText("COMPILING BLOCKCHAIN LEDGER...");
            } else if (p < 85) {
                setStatusText("CALIBRATING SWARM KINEMATICS...");
            } else if (p < 100) {
                setStatusText("OPTIMIZING INTERFACE MATRIX...");
            } else {
                setStatusText("SYSTEM READY. BREACHING GATEWAY...");
            }

            if (p >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    if (onComplete) onComplete();
                }, 400);
            }
        }, 30);

        return () => clearInterval(interval);
    }, [onComplete]);

    // Canvas Tetris Animation: Falling blocks, landing, locking, and line clears
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Grid state: 0 = empty, string = color
        const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(null));

        let currentPiece = null;
        let pieceX = 3;
        let pieceY = 0;
        let dropTimer = 0;
        let animId = 0;

        function spawnPiece() {
            const template = PIECES[Math.floor(Math.random() * PIECES.length)];
            currentPiece = {
                ...template,
                blocks: template.blocks.map(([x, y]) => [x, y]),
            };
            pieceX = Math.floor(Math.random() * (COLS - 3));
            pieceY = -2;
        }

        spawnPiece();

        function canMove(px, py, blocks) {
            for (const [bx, by] of blocks) {
                const gx = px + bx;
                const gy = py + by;
                if (gx < 0 || gx >= COLS || gy >= ROWS) return false;
                if (gy >= 0 && grid[gy][gx] !== null) return false;
            }
            return true;
        }

        function lockPiece() {
            if (!currentPiece) return;
            for (const [bx, by] of currentPiece.blocks) {
                const gx = pieceX + bx;
                const gy = pieceY + by;
                if (gy >= 0 && gy < ROWS && gx >= 0 && gx < COLS) {
                    grid[gy][gx] = currentPiece.color;
                }
            }

            // Check for completed rows to clear
            for (let r = ROWS - 1; r >= 0; r--) {
                if (grid[r].every((cell) => cell !== null)) {
                    grid.splice(r, 1);
                    grid.unshift(Array(COLS).fill(null));
                    r++; // check same row index again after splice
                }
            }

            spawnPiece();
        }

        let lastTime = performance.now();

        function render(now) {
            const dt = now - lastTime;
            lastTime = now;

            dropTimer += dt;
            // Drop speed accelerates slightly with progress
            const speed = Math.max(70, 160 - progress);
            if (dropTimer > speed) {
                dropTimer = 0;
                if (currentPiece && canMove(pieceX, pieceY + 1, currentPiece.blocks)) {
                    pieceY++;
                } else {
                    lockPiece();
                }
            }

            // Clear frame
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw grid background & guidelines
            ctx.fillStyle = isDark ? "#0A0A0A" : "#F7EFE7";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Subtle matrix grid dots/lines
            ctx.strokeStyle = isDark ? "rgba(201, 162, 39, 0.08)" : "rgba(74, 51, 38, 0.08)";
            ctx.lineWidth = 1;
            for (let x = 0; x <= COLS; x++) {
                ctx.beginPath();
                ctx.moveTo(x * CELL_SIZE, 0);
                ctx.lineTo(x * CELL_SIZE, ROWS * CELL_SIZE);
                ctx.stroke();
            }
            for (let y = 0; y <= ROWS; y++) {
                ctx.beginPath();
                ctx.moveTo(0, y * CELL_SIZE);
                ctx.lineTo(COLS * CELL_SIZE, y * CELL_SIZE);
                ctx.stroke();
            }

            // Helper to draw beveled Tetris block with glowing borders
            function drawBlock(x, y, color) {
                const px = x * CELL_SIZE;
                const py = y * CELL_SIZE;
                const pad = 1.5;

                // Main body
                ctx.fillStyle = color;
                ctx.fillRect(px + pad, py + pad, CELL_SIZE - pad * 2, CELL_SIZE - pad * 2);

                // Top & left bevel highlight
                ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
                ctx.fillRect(px + pad, py + pad, CELL_SIZE - pad * 2, 2.5);
                ctx.fillRect(px + pad, py + pad, 2.5, CELL_SIZE - pad * 2);

                // Bottom & right shadow
                ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
                ctx.fillRect(px + pad, py + CELL_SIZE - pad - 2.5, CELL_SIZE - pad * 2, 2.5);
                ctx.fillRect(px + CELL_SIZE - pad - 2.5, py + pad, 2.5, CELL_SIZE - pad * 2);
            }

            // Draw locked grid blocks
            for (let r = 0; r < ROWS; r++) {
                for (let c = 0; c < COLS; c++) {
                    if (grid[r][c]) {
                        drawBlock(c, r, grid[r][c]);
                    }
                }
            }

            // Draw ghost piece (projection at bottom)
            if (currentPiece) {
                let ghostY = pieceY;
                while (canMove(pieceX, ghostY + 1, currentPiece.blocks)) {
                    ghostY++;
                }
                ctx.strokeStyle = isDark ? "rgba(201, 162, 39, 0.3)" : "rgba(74, 51, 38, 0.25)";
                ctx.lineWidth = 1.5;
                for (const [bx, by] of currentPiece.blocks) {
                    const gx = pieceX + bx;
                    const gy = ghostY + by;
                    if (gy >= 0) {
                        ctx.strokeRect(
                            gx * CELL_SIZE + 2,
                            gy * CELL_SIZE + 2,
                            CELL_SIZE - 4,
                            CELL_SIZE - 4
                        );
                    }
                }

                // Draw active falling piece
                for (const [bx, by] of currentPiece.blocks) {
                    const gx = pieceX + bx;
                    const gy = pieceY + by;
                    if (gy >= 0) {
                        drawBlock(gx, gy, currentPiece.color);
                    }
                }
            }

            animId = requestAnimationFrame(render);
        }

        animId = requestAnimationFrame(render);
        return () => cancelAnimationFrame(animId);
    }, [progress, isDark]);

    // Segmented block bar calculation (e.g. 20 blocks total)
    const totalSegments = 24;
    const filledSegments = Math.round((progress / 100) * totalSegments);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{
                opacity: 0,
                scale: 1.05,
                filter: "blur(8px)",
                transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
            }}
            className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center p-6 select-none transition-colors duration-500 ${
                isDark ? "bg-[#0C0C0C] text-[#F5F0E6]" : "bg-[#FFF4EC] text-[#4A3326]"
            }`}
        >
            {/* Ambient Background Gold Glow */}
            <div
                className={`absolute w-[500px] h-[500px] blur-[150px] rounded-full pointer-events-none transition-opacity duration-500 ${
                    isDark ? "bg-[#C9A227]/12 opacity-80" : "bg-[#FFB088]/20 opacity-60"
                }`}
            />

            {/* Terminal Top Bar */}
            <div className="flex flex-col items-center text-center mb-6 z-10">
                <div
                    className={`flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-mono tracking-widest uppercase mb-3 ${
                        isDark
                            ? "bg-[#141210] border-[#8A6D1E]/40 text-[#C9A227]"
                            : "bg-[#F7ECE3] border-[#FFB088]/50 text-[#4A3326]"
                    }`}
                >
                    <span className="w-2 h-2 rounded-full bg-[#C9A227] animate-ping" />
                    SYSTEM BOOT // TETRIS MATRIX
                </div>
                <h2 className="text-xl sm:text-2xl font-anton tracking-wider text-[#C9A227]">
                    ANUBHAV RAWAT
                </h2>
            </div>

            {/* Tetris Board Container */}
            <div
                className={`relative p-2.5 rounded-2xl border backdrop-blur-md shadow-2xl transition-all duration-300 z-10 ${
                    isDark
                        ? "bg-[#100E0C]/90 border-[#8A6D1E]/40 shadow-[0_0_40px_rgba(201,162,39,0.15)]"
                        : "bg-[#FDFBF7]/90 border-[#4A3326]/15 shadow-[0_15px_35px_rgba(74,51,38,0.1)]"
                }`}
            >
                {/* Corner Accents */}
                <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-[#C9A227]" />
                <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-[#C9A227]" />
                <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-[#C9A227]" />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-[#C9A227]" />

                <canvas
                    ref={canvasRef}
                    width={COLS * CELL_SIZE}
                    height={ROWS * CELL_SIZE}
                    className="rounded-lg block"
                />
            </div>

            {/* Progress Section: 0-100% Display & Segmented Bar */}
            <div className="flex flex-col items-center text-center mt-6 z-10 w-full max-w-xs">
                {/* Large Monospace Percentage Counter */}
                <div className="flex items-baseline gap-1 font-mono">
                    <span className="text-4xl sm:text-5xl font-black text-[#C9A227] tracking-tight">
                        {progress.toString().padStart(3, "0")}
                    </span>
                    <span className="text-lg font-bold text-[#8A6D1E]">%</span>
                </div>

                {/* Segmented Block Progress Bar */}
                <div className="flex gap-1 mt-3 w-full justify-center">
                    {Array.from({ length: totalSegments }).map((_, i) => (
                        <div
                            key={i}
                            className={`h-2 flex-1 rounded-xs transition-colors duration-150 ${
                                i < filledSegments
                                    ? "bg-[#C9A227] shadow-[0_0_8px_rgba(201,162,39,0.7)]"
                                    : isDark
                                    ? "bg-[#221D16]"
                                    : "bg-[#E2D5C8]"
                            }`}
                        />
                    ))}
                </div>

                {/* Dynamic Status Log */}
                <p
                    className={`mt-3 text-[11px] font-mono tracking-widest uppercase transition-colors duration-200 ${
                        isDark ? "text-[#a3998c]" : "text-[#756455]"
                    }`}
                >
                    {statusText}
                </p>
            </div>
        </motion.div>
    );
}

