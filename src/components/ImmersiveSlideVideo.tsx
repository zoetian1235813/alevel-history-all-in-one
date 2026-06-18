import React, { useRef, useState, useEffect, useMemo } from "react";
import { Player, PlayerRef } from "@remotion/player";
import confetti from "canvas-confetti";
import { playSuccessSound, playErrorSound } from "../lib/audio";
import {
  AbsoluteFill,
  useVideoConfig,
  useCurrentFrame,
  interpolate,
  spring,
  Sequence,
  Easing,
} from "remotion";

// ============================================================
// IMMERSIVE SLIDE VIDEO
// Production logic adapted from XHS viral video format:
//   Structure: 3-act narrative arc
//   Rhythm: 60-90s "breathing cycles" per knowledge segment
//   Visual: Dark immersive palette + historical imagery
//   Info: Knowledge embedded in narrative, not listed
// ============================================================

// --- Color System ---
const IMMERSIVE = {
  bg: "#0f1923",
  bgGradient: "linear-gradient(135deg, #0f1923 0%, #1a2a3a 50%, #0d2137 100%)",
  text: "#e8e8e8",
  textMuted: "rgba(232,232,232,0.6)",
  accent: "#007fa3",       // Edexcel teal
  accentDark: "#005a70",
  accentLight: "#e6f2f6",
  highlight: "#d4a574",    // Warm gold for key terms
  overlay: "rgba(15,25,35,0.75)",
  overlayHeavy: "rgba(10,15,20,0.88)",
  quoteFont: "'Playfair Display', 'Georgia', serif",
  bodyFont: "'Inter', sans-serif",
};

// --- Immersive Subtitles ---
const ImmersiveSubtitles: React.FC<{ script: string; totalFrames: number }> = ({ script, totalFrames }) => {
  const frame = useCurrentFrame();
  const words = useMemo(() => script.split(' ').filter(w => w.trim() !== ''), [script]);
  
  if (words.length === 0) return null;
  
  const chunkSize = 6;
  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += chunkSize) {
    chunks.push(words.slice(i, i + chunkSize).join(' '));
  }
  
  const framesPerChunk = totalFrames / Math.max(1, chunks.length);
  const currentChunkIndex = Math.min(Math.floor(frame / framesPerChunk), Math.max(0, chunks.length - 1));
  const chunkToDisplay = chunks[currentChunkIndex] || "";
  
  // Fade within each chunk
  const chunkLocalFrame = frame % framesPerChunk;
  const chunkOpacity = interpolate(chunkLocalFrame, [0, 8, framesPerChunk - 8, framesPerChunk], [0, 1, 1, 0.3], { extrapolateRight: "clamp" });

  return (
    <div style={{
      position: 'absolute',
      bottom: '6%',
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      zIndex: 100,
      pointerEvents: 'none'
    }}>
      <div style={{
        background: 'rgba(0,0,0,0.7)',
        backdropFilter: 'blur(8px)',
        color: '#fff',
        padding: '10px 28px',
        borderRadius: '8px',
        fontSize: '28px',
        fontWeight: 500,
        fontFamily: IMMERSIVE.bodyFont,
        textAlign: 'center',
        maxWidth: '80%',
        letterSpacing: '0.5px',
        lineHeight: 1.5,
        opacity: chunkOpacity,
        borderBottom: `2px solid ${IMMERSIVE.accent}`,
      }}>
        {chunkToDisplay}
      </div>
    </div>
  );
};

// --- SHOT 1: Atmosphere Open (定调) ---
// Full-screen historical image fading in with dark overlay + period label
const AtmosphereOpen: React.FC<{ imageSrc?: string; period?: string }> = ({ imageSrc, period }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  
  const imageOpacity = interpolate(frame, [0, 40], [0, 1], { extrapolateRight: "clamp" });
  const overlayOpacity = interpolate(frame, [0, 30], [1, 0.65], { extrapolateRight: "clamp" });
  const zoom = interpolate(frame, [0, durationInFrames], [1.05, 1.15], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], { extrapolateRight: "clamp" });
  
  // Period label spring
  const labelY = spring({ fps, frame: Math.max(0, frame - 30), config: { damping: 15, stiffness: 80 } });
  
  return (
    <AbsoluteFill style={{ background: IMMERSIVE.bg, opacity: fadeOut }}>
      {imageSrc && (
        <img
          src={imageSrc}
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
          style={{
            width: "120%",
            height: "120%",
            objectFit: "cover",
            position: "absolute",
            top: "-10%",
            left: "-10%",
            opacity: imageOpacity,
            transform: `scale(${zoom})`,
            filter: "saturate(0.7) brightness(0.6)",
          }}
        />
      )}
      {/* Dark gradient overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(180deg, rgba(15,25,35,${overlayOpacity}) 0%, rgba(15,25,35,0.4) 50%, rgba(15,25,35,${overlayOpacity}) 100%)`,
      }} />
      
      {/* Period label */}
      {period && (
        <div style={{
          position: "absolute",
          bottom: "15%",
          left: "8%",
          transform: `translateY(${interpolate(labelY, [0, 1], [40, 0])}px)`,
          opacity: interpolate(labelY, [0, 1], [0, 1]),
        }}>
          <div style={{
            fontSize: "16px",
            fontFamily: IMMERSIVE.bodyFont,
            fontWeight: 500,
            color: IMMERSIVE.accent,
            letterSpacing: "6px",
            textTransform: "uppercase",
            marginBottom: "8px",
          }}>
            EDEXCEL A-LEVEL HISTORY
          </div>
          <div style={{
            fontSize: "22px",
            fontFamily: IMMERSIVE.bodyFont,
            fontWeight: 400,
            color: IMMERSIVE.textMuted,
            letterSpacing: "2px",
          }}>
            {period}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// --- SHOT 2: Narrative Hook (破题) ---
// Title appears with narrative weight — not just text, but a statement
const NarrativeHook: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  
  const titleScale = spring({ fps, frame, config: { damping: 18, stiffness: 60 } });
  const titleOpacity = interpolate(frame, [0, 20, durationInFrames - 15, durationInFrames], [0, 1, 1, 0]);
  const lineWidth = spring({ fps, frame: Math.max(0, frame - 15), config: { damping: 20, stiffness: 40 } });
  const subtitleOpacity = interpolate(frame, [25, 50], [0, 1], { extrapolateRight: "clamp" });
  
  return (
    <AbsoluteFill style={{ background: IMMERSIVE.bgGradient, justifyContent: "center", alignItems: "center" }}>
      {/* Subtle texture */}
      <div style={{
        position: "absolute",
        inset: 0,
        opacity: 0.03,
        backgroundImage: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />
      
      <div style={{ opacity: titleOpacity, textAlign: "center", width: "80%", zIndex: 10 }}>
        <h1 style={{
          color: IMMERSIVE.text,
          margin: 0,
          fontSize: "72px",
          fontWeight: 700,
          fontFamily: IMMERSIVE.quoteFont,
          transform: `scale(${interpolate(titleScale, [0, 1], [0.9, 1])})`,
          letterSpacing: "-1px",
          lineHeight: 1.2,
        }}>
          {title}
        </h1>
        
        {/* Animated underline */}
        <div style={{
          width: `${interpolate(lineWidth, [0, 1], [0, 200])}px`,
          height: "3px",
          background: `linear-gradient(90deg, transparent, ${IMMERSIVE.accent}, transparent)`,
          margin: "24px auto 0",
        }} />
        
        {subtitle && (
          <p style={{
            color: IMMERSIVE.textMuted,
            fontSize: "24px",
            fontFamily: IMMERSIVE.bodyFont,
            fontWeight: 400,
            marginTop: "20px",
            opacity: subtitleOpacity,
            letterSpacing: "1px",
          }}>
            {subtitle}
          </p>
        )}
      </div>
    </AbsoluteFill>
  );
};

// --- SHOT 3: Breathing Narration (核心 — 呼吸周期叙事) ---
// Each point gets its own breathing cycle:
//   Inhale (fade-in) → Hold (display) → Exhale (fade-out) → Pause
const BreathingNarration: React.FC<{
  title: string;
  points: React.ReactNode[];
  imageSrc?: string;
  index: number;
}> = ({ title, points, imageSrc, index }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  
  // Overall fade
  const containerOpacity = interpolate(frame, [0, 20, durationInFrames - 20, durationInFrames], [0, 1, 1, 0]);
  
  // Breathing cycle per point
  const framesPerPoint = Math.max(180, Math.floor((durationInFrames - 90) / Math.max(1, points.length)));
  const currentPointIdx = Math.min(
    Math.floor(Math.max(0, frame - 60) / framesPerPoint),
    Math.max(0, points.length - 1)
  );
  const pointLocalFrame = Math.max(0, frame - 60) % framesPerPoint;
  
  // Breathing phases within each point
  const inhale = 25;   // fade in
  const hold = framesPerPoint - 55; // main display
  const exhale = 20;   // fade out
  // pause = 10 frames (implicit gap)
  
  const pointOpacity = interpolate(
    pointLocalFrame,
    [0, inhale, inhale + hold, inhale + hold + exhale],
    [0, 1, 1, 0],
    { extrapolateRight: "clamp" }
  );
  const pointY = interpolate(pointLocalFrame, [0, inhale], [20, 0], { extrapolateRight: "clamp" });
  
  // Background image subtle presence
  const bgZoom = interpolate(frame, [0, durationInFrames], [1, 1.08]);
  
  // Point counter pulse
  const counterScale = spring({ fps, frame: pointLocalFrame, config: { damping: 12, stiffness: 100 } });
  
  return (
    <AbsoluteFill style={{ background: IMMERSIVE.bg, opacity: containerOpacity }}>
      {/* Background image layer — very subtle */}
      {imageSrc && (
        <>
          <img
            src={imageSrc}
            crossOrigin="anonymous"
            referrerPolicy="no-referrer"
            style={{
              width: "120%",
              height: "120%",
              objectFit: "cover",
              position: "absolute",
              top: "-10%",
              left: "-10%",
              opacity: 0.12,
              transform: `scale(${bgZoom})`,
              filter: "saturate(0.3) brightness(0.5) blur(2px)",
            }}
          />
          <div style={{ position: "absolute", inset: 0, background: IMMERSIVE.overlayHeavy }} />
        </>
      )}
      
      {/* CSS for highlight styling */}
      <style>{`
        .immersive-point b, .immersive-point strong {
          color: ${IMMERSIVE.highlight};
          font-weight: 700;
        }
        .immersive-point a {
          color: ${IMMERSIVE.accent};
          text-decoration: none;
          border-bottom: 1px solid ${IMMERSIVE.accent};
          padding-bottom: 1px;
        }
        .immersive-point .bg-yellow-200 {
          background: rgba(212,165,116,0.25) !important;
          color: ${IMMERSIVE.highlight} !important;
          border-radius: 4px;
          padding: 2px 8px !important;
        }
        .immersive-point .bg-gray-200 {
          background: rgba(0,127,163,0.2) !important;
          color: ${IMMERSIVE.accentLight} !important;
          border-radius: 4px;
          padding: 2px 8px !important;
        }
        .immersive-point .text-edexcel-dark {
          color: ${IMMERSIVE.accent} !important;
        }
        .immersive-point .text-\\[\\#C44D32\\] {
          color: ${IMMERSIVE.highlight} !important;
        }
        .immersive-point .text-\\[\\#1A1A1A\\] {
          color: ${IMMERSIVE.text} !important;
        }
      `}</style>
      
      {/* Section label — top left */}
      <div style={{
        position: "absolute",
        top: "60px",
        left: "80px",
        zIndex: 20,
      }}>
        <div style={{
          fontSize: "13px",
          fontFamily: IMMERSIVE.bodyFont,
          fontWeight: 600,
          color: IMMERSIVE.accent,
          letterSpacing: "4px",
          textTransform: "uppercase",
          marginBottom: "6px",
        }}>
          CONCEPT {index + 1}
        </div>
        <div style={{
          fontSize: "28px",
          fontFamily: IMMERSIVE.quoteFont,
          fontWeight: 600,
          color: IMMERSIVE.text,
          maxWidth: "600px",
          lineHeight: 1.3,
        }}>
          {title}
        </div>
        <div style={{
          width: "60px",
          height: "2px",
          background: IMMERSIVE.accent,
          marginTop: "12px",
        }} />
      </div>
      
      {/* Main content area */}
      {frame > 60 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <div style={{
            maxWidth: "75%",
            textAlign: "center",
            zIndex: 20,
            marginTop: "40px",
          }}>
            {/* Point counter */}
            <div style={{
              fontSize: "14px",
              fontFamily: IMMERSIVE.bodyFont,
              fontWeight: 500,
              color: IMMERSIVE.textMuted,
              letterSpacing: "3px",
              marginBottom: "24px",
              transform: `scale(${interpolate(counterScale, [0, 1], [0.8, 1])})`,
            }}>
              {currentPointIdx + 1} / {points.length}
            </div>
            
            {/* The point content */}
            <div
              className="immersive-point"
              style={{
                opacity: pointOpacity,
                transform: `translateY(${pointY}px)`,
                fontSize: "40px",
                fontWeight: 500,
                lineHeight: 1.6,
                color: IMMERSIVE.text,
                fontFamily: IMMERSIVE.bodyFont,
              }}
            >
              {points[currentPointIdx] || ""}
            </div>
          </div>
        </AbsoluteFill>
      )}
      
      {/* Bottom progress bar */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: `${interpolate(frame, [0, durationInFrames], [0, 100])}%`,
        height: "3px",
        background: `linear-gradient(90deg, ${IMMERSIVE.accentDark}, ${IMMERSIVE.accent})`,
      }} />
    </AbsoluteFill>
  );
};

// --- SHOT 4: Evidence Immersion ---
// Full-screen historical image with Ken Burns + narrative overlay
const EvidenceImmersion: React.FC<{ imageSrc?: string; title: string; narration?: string }> = ({ imageSrc, title, narration }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.25]);
  const panX = interpolate(frame, [0, durationInFrames], [0, -60]);
  const panY = interpolate(frame, [0, durationInFrames], [0, -30]);
  const containerOpacity = interpolate(frame, [0, 30, durationInFrames - 20, durationInFrames], [0, 1, 1, 0]);
  const captionOpacity = interpolate(frame, [40, 80], [0, 1], { extrapolateRight: "clamp" });
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#000", overflow: "hidden", opacity: containerOpacity }}>
      {imageSrc ? (
        <img
          src={imageSrc}
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
          style={{
            width: "140%",
            height: "140%",
            objectFit: "cover",
            transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
            filter: "contrast(1.1) brightness(0.7) saturate(0.8)",
            position: "absolute",
            top: "-20%",
            left: "-20%",
          }}
        />
      ) : (
        <div style={{ width: "100%", height: "100%", background: IMMERSIVE.bgGradient, position: "absolute" }} />
      )}
      
      {/* Bottom gradient for text readability */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: "50%",
        background: "linear-gradient(transparent, rgba(0,0,0,0.85))",
      }} />
      
      {/* Caption overlay */}
      <div style={{
        position: "absolute",
        bottom: "12%",
        left: "8%",
        right: "8%",
        opacity: captionOpacity,
        zIndex: 10,
      }}>
        <div style={{
          fontSize: "14px",
          fontFamily: IMMERSIVE.bodyFont,
          fontWeight: 600,
          color: IMMERSIVE.accent,
          letterSpacing: "4px",
          textTransform: "uppercase",
          marginBottom: "12px",
        }}>
          HISTORICAL EVIDENCE
        </div>
        <div style={{
          fontSize: "36px",
          fontFamily: IMMERSIVE.quoteFont,
          fontWeight: 600,
          color: "#fff",
          lineHeight: 1.3,
          maxWidth: "700px",
        }}>
          {title}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- SHOT 5: Key Insight (金句) ---
// Large centered quote-style text with breathing animation
const KeyInsight: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  
  const scale = spring({ fps, frame, config: { damping: 20, stiffness: 50 } });
  const opacity = interpolate(frame, [0, 20, durationInFrames - 15, durationInFrames], [0, 1, 1, 0]);
  
  // Gentle breathing pulse
  const breathe = interpolate(
    frame % 60,
    [0, 30, 60],
    [1, 1.015, 1],
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ background: IMMERSIVE.bgGradient, justifyContent: "center", alignItems: "center" }}>
      {/* Decorative elements */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "500px",
        height: "500px",
        border: `1px solid rgba(0,127,163,0.1)`,
        borderRadius: "50%",
        opacity: interpolate(frame, [0, 40], [0, 0.5], { extrapolateRight: "clamp" }),
      }} />
      
      <div style={{
        opacity,
        transform: `scale(${interpolate(scale, [0, 1], [0.85, 1]) * breathe})`,
        textAlign: "center",
        width: "75%",
        zIndex: 10,
      }}>
        {/* Quote mark */}
        <div style={{
          fontSize: "80px",
          fontFamily: IMMERSIVE.quoteFont,
          color: IMMERSIVE.accent,
          opacity: 0.4,
          lineHeight: 0.5,
          marginBottom: "20px",
        }}>
          "
        </div>
        
        <p style={{
          color: IMMERSIVE.text,
          fontSize: "42px",
          fontFamily: IMMERSIVE.quoteFont,
          fontWeight: 500,
          fontStyle: "italic",
          lineHeight: 1.5,
          margin: 0,
        }}>
          {text}
        </p>
        
        {/* Underline accent */}
        <div style={{
          width: "80px",
          height: "2px",
          background: IMMERSIVE.accent,
          margin: "30px auto 0",
        }} />
      </div>
    </AbsoluteFill>
  );
};

// --- SHOT 6: Exam Connect ---
// Concise, practical exam relevance — not aggressive, thoughtful
const ExamConnect: React.FC<{ title: string }> = ({ title }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  
  const opacity = interpolate(frame, [0, 20, durationInFrames - 15, durationInFrames], [0, 1, 1, 0]);
  const badgeScale = spring({ fps, frame, config: { damping: 15 } });
  const textY = spring({ fps, frame: Math.max(0, frame - 15), config: { damping: 18, stiffness: 60 } });
  
  return (
    <AbsoluteFill style={{ background: IMMERSIVE.bgGradient, justifyContent: "center", alignItems: "center" }}>
      <div style={{ opacity, textAlign: "center", width: "80%", zIndex: 10 }}>
        {/* Badge */}
        <div style={{
          display: "inline-block",
          background: IMMERSIVE.accent,
          color: "#fff",
          padding: "8px 24px",
          borderRadius: "4px",
          fontSize: "14px",
          fontFamily: IMMERSIVE.bodyFont,
          fontWeight: 700,
          letterSpacing: "3px",
          textTransform: "uppercase",
          transform: `scale(${interpolate(badgeScale, [0, 1], [0.8, 1])})`,
          marginBottom: "30px",
        }}>
          EXAM RELEVANCE
        </div>
        
        <h2 style={{
          color: IMMERSIVE.text,
          fontSize: "48px",
          fontFamily: IMMERSIVE.bodyFont,
          fontWeight: 600,
          margin: 0,
          lineHeight: 1.3,
          transform: `translateY(${interpolate(textY, [0, 1], [30, 0])}px)`,
          opacity: interpolate(textY, [0, 1], [0, 1]),
        }}>
          Use this to evaluate historical sources and build top-tier essays
        </h2>
        
        <p style={{
          color: IMMERSIVE.textMuted,
          fontSize: "22px",
          fontFamily: IMMERSIVE.bodyFont,
          fontWeight: 400,
          marginTop: "20px",
          transform: `translateY(${interpolate(textY, [0, 1], [30, 0])}px)`,
          opacity: interpolate(textY, [0, 1], [0, 0.8]),
        }}>
          {title}
        </p>
      </div>
    </AbsoluteFill>
  );
};

// --- SHOT 7: Brand Outro ---
const BrandOutro: React.FC<{ nextTitle?: string }> = ({ nextTitle }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  
  const opacity = interpolate(frame, [0, 25, durationInFrames - 10, durationInFrames], [0, 1, 1, 0]);
  const logoScale = spring({ fps, frame, config: { damping: 15, stiffness: 60 } });
  const nextOpacity = interpolate(frame, [50, 80], [0, 1], { extrapolateRight: "clamp" });
  
  return (
    <AbsoluteFill style={{
      background: `linear-gradient(135deg, ${IMMERSIVE.accentDark} 0%, ${IMMERSIVE.accent} 50%, #00a3b3 100%)`,
      justifyContent: "center",
      alignItems: "center",
    }}>
      <div style={{ opacity, textAlign: "center", zIndex: 10 }}>
        {/* Brand */}
        <div style={{
          transform: `scale(${interpolate(logoScale, [0, 1], [0.7, 1])})`,
        }}>
          <div style={{
            fontSize: "18px",
            fontFamily: IMMERSIVE.bodyFont,
            fontWeight: 400,
            color: "rgba(255,255,255,0.7)",
            letterSpacing: "6px",
            textTransform: "uppercase",
            marginBottom: "12px",
          }}>
            PEARSON
          </div>
          <div style={{
            fontSize: "52px",
            fontFamily: IMMERSIVE.bodyFont,
            fontWeight: 800,
            color: "#fff",
            letterSpacing: "-1px",
          }}>
            Edexcel
          </div>
          <div style={{
            fontSize: "16px",
            fontFamily: IMMERSIVE.bodyFont,
            fontWeight: 500,
            color: "rgba(255,255,255,0.8)",
            letterSpacing: "4px",
            textTransform: "uppercase",
            marginTop: "8px",
          }}>
            A-LEVEL HISTORY
          </div>
        </div>
        
        {/* Next slide preview */}
        {nextTitle && (
          <div style={{
            marginTop: "60px",
            opacity: nextOpacity,
          }}>
            <div style={{
              fontSize: "13px",
              fontFamily: IMMERSIVE.bodyFont,
              fontWeight: 500,
              color: "rgba(255,255,255,0.5)",
              letterSpacing: "3px",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}>
              COMING NEXT
            </div>
            <div style={{
              fontSize: "24px",
              fontFamily: IMMERSIVE.quoteFont,
              fontWeight: 500,
              color: "#fff",
              fontStyle: "italic",
            }}>
              {nextTitle}
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// SCENE ASSEMBLY — Breathing Narrative Structure
// ============================================================
const ImmersiveScene: React.FC<{ slideData: any; allSlides?: any[] }> = ({ slideData, allSlides }) => {
  const slides = allSlides && allSlides.length > 0 ? allSlides : [slideData];
  const combinedScript = slides.map(s => s.narrationScript).filter(Boolean).join(" ");
  
  // Frame allocations (30fps)
  const atmosphereDur = 90;    // 3s — cinematic open
  const hookDur = 150;         // 5s — title reveal
  const examDur = 180;         // 6s — exam connection
  const outroDur = 120;        // 4s — brand outro
  
  const slideSequences = slides.map((s: any) => {
    const ptsCount = s.points?.length || 1;
    // Breathing narration: ~6s per point (180 frames) + 90 frames setup
    const narrationDur = 90 + ptsCount * 180;
    // Evidence immersion: 15s
    const evidenceDur = 450;
    // Key insight: 4s
    const insightDur = 120;
    
    return {
      slide: s,
      narrationDur,
      evidenceDur,
      insightDur,
      totalSlideDur: narrationDur + evidenceDur + insightDur,
    };
  });
  
  const totalFrames = atmosphereDur + hookDur +
    slideSequences.reduce((acc, curr) => acc + curr.totalSlideDur, 0) +
    examDur + outroDur;
  
  let cursor = 0;
  const nextSlideTitle = slides.length > 1 ? slides[slides.length - 1].title : undefined;
  
  return (
    <AbsoluteFill style={{ backgroundColor: IMMERSIVE.bg, fontFamily: IMMERSIVE.bodyFont }}>
      {/* Shot 1: Atmosphere Open */}
      <Sequence from={cursor} durationInFrames={atmosphereDur + 15}>
        <AtmosphereOpen
          imageSrc={slideData.imagePlaceholder}
          period={slideData.title}
        />
      </Sequence>
      
      {/* Shot 2: Narrative Hook */}
      <Sequence from={(cursor += atmosphereDur)} durationInFrames={hookDur + 15}>
        <NarrativeHook title={slideData.title} />
      </Sequence>
      
      {cursor += hookDur}
      
      {/* Shots 3-5 per slide: Breathing Narration → Evidence → Insight */}
      {slideSequences.map((seq, i) => {
        const narrationStart = cursor;
        const evidenceStart = narrationStart + seq.narrationDur;
        const insightStart = evidenceStart + seq.evidenceDur;
        cursor += seq.totalSlideDur;
        
        const insightText = seq.slide.teacherNote || seq.slide.title;
        
        return (
          <React.Fragment key={i}>
            <Sequence from={narrationStart} durationInFrames={seq.narrationDur + 15}>
              <BreathingNarration
                title={seq.slide.title}
                points={seq.slide.points || []}
                imageSrc={seq.slide.imagePlaceholder}
                index={i}
              />
            </Sequence>
            
            <Sequence from={evidenceStart} durationInFrames={seq.evidenceDur + 15}>
              <EvidenceImmersion
                imageSrc={seq.slide.imagePlaceholder}
                title={seq.slide.title}
                narration={seq.slide.narrationScript}
              />
            </Sequence>
            
            <Sequence from={insightStart} durationInFrames={seq.insightDur + 15}>
              <KeyInsight text={insightText} />
            </Sequence>
          </React.Fragment>
        );
      })}
      
      {/* Shot 6: Exam Connect */}
      <Sequence from={cursor} durationInFrames={examDur + 15}>
        <ExamConnect title={slideData.title} />
      </Sequence>
      
      {/* Shot 7: Brand Outro */}
      <Sequence from={(cursor += examDur)} durationInFrames={outroDur}>
        <BrandOutro nextTitle={nextSlideTitle} />
      </Sequence>
      
      {/* Global Subtitles */}
      {combinedScript && (
        <ImmersiveSubtitles script={combinedScript} totalFrames={totalFrames} />
      )}
    </AbsoluteFill>
  );
};

// ============================================================
// MAIN PLAYER COMPONENT (Public API — drop-in parallel to SlideVideo)
// ============================================================
export default function ImmersiveSlideVideo({ slideData, allSlides }: { slideData: any; allSlides?: any[] }) {
  const stringifiedSlides = JSON.stringify(allSlides && allSlides.length > 0 ? allSlides : [slideData]);
  const slides = useMemo(() => JSON.parse(stringifiedSlides), [stringifiedSlides]);
  
  // Calculate total frames
  const atmosphereDur = 90;
  const hookDur = 150;
  const examDur = 180;
  const outroDur = 120;
  
  const slideSequences = useMemo(() => slides.map((s: any) => {
    const ptsCount = s.points?.length || 1;
    const narrationDur = 90 + ptsCount * 180;
    const evidenceDur = 450;
    const insightDur = 120;
    return { narrationDur, evidenceDur, insightDur, totalSlideDur: narrationDur + evidenceDur + insightDur };
  }), [slides]);
  
  const totalSlideDur = slideSequences.reduce((acc: number, curr: any) => acc + curr.totalSlideDur, 0);
  const totalFrames = atmosphereDur + hookDur + totalSlideDur + examDur + outroDur;
  
  const playerRef = useRef<PlayerRef>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Knowledge check triggers (reuse SlideVideo logic)
  const triggers = useMemo(() => {
    const t: any[] = [];
    let currentStart = atmosphereDur + hookDur;
    for (let i = 0; i < slideSequences.length; i++) {
      currentStart += slideSequences[i].totalSlideDur;
      t.push({
        frame: currentStart - 10,
        answered: false,
        slideIndex: i,
        slideTitle: slides[i]?.title || '',
      });
    }
    return t;
  }, [slideSequences, slides, atmosphereDur, hookDur]);
  
  const [activeTriggers, setActiveTriggers] = useState(triggers);
  const [currentTriggerIndex, setCurrentTriggerIndex] = useState<number | null>(null);
  const [feedbackError, setFeedbackError] = useState(false);
  
  useEffect(() => {
    setActiveTriggers(triggers);
    setCurrentTriggerIndex(null);
  }, [triggers]);
  
  // Frame monitoring for knowledge checks
  useEffect(() => {
    let animationFrameId: number;
    const checkFrame = () => {
      if (playerRef.current) {
        const currentFrame = playerRef.current.getCurrentFrame();
        if (currentTriggerIndex === null) {
          for (let i = 0; i < activeTriggers.length; i++) {
            const t = activeTriggers[i];
            if (!t.answered && currentFrame >= t.frame && currentFrame < t.frame + 30) {
              playerRef.current.pause();
              setCurrentTriggerIndex(i);
              break;
            }
          }
        }
      }
      animationFrameId = requestAnimationFrame(checkFrame);
    };
    animationFrameId = requestAnimationFrame(checkFrame);
    return () => cancelAnimationFrame(animationFrameId);
  }, [activeTriggers, currentTriggerIndex]);
  
  useEffect(() => {
    const handleFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);
  
  const handleCorrectAnswer = () => {
    if (currentTriggerIndex !== null) {
      playSuccessSound();
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      const newTriggers = [...activeTriggers];
      newTriggers[currentTriggerIndex].answered = true;
      setActiveTriggers(newTriggers);
      setCurrentTriggerIndex(null);
      playerRef.current?.play();
    }
  };
  
  const handleWrongAnswer = () => {
    playErrorSound();
    setFeedbackError(true);
    setTimeout(() => setFeedbackError(false), 500);
  };
  
  const toggleFullscreen = () => {
    if (!document.fullscreenElement && containerRef.current) {
      containerRef.current.requestFullscreen().catch(console.error);
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  };
  
  if (!slideData) return null;
  
  return (
    <div
      ref={containerRef}
      className={`w-full relative overflow-hidden group flex items-center justify-center bg-[#0f1923] ${
        isFullscreen ? 'h-screen' : 'h-full rounded-lg border border-[#1a3a4a]'
      }`}
      style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.4)" }}
    >
      {/* Fullscreen toggle */}
      <div className="absolute top-4 right-4 z-50 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => { e.stopPropagation(); toggleFullscreen(); }}
          className="bg-[#007fa3]/60 hover:bg-[#007fa3]/90 text-white px-4 py-2 rounded-md backdrop-blur text-xs font-medium tracking-wider transition-colors cursor-pointer"
        >
          {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
        </button>
      </div>
      
      {/* Immersive mode badge */}
      <div className="absolute top-4 left-4 z-50">
        <div className="bg-[#007fa3]/20 backdrop-blur border border-[#007fa3]/30 text-[#e6f2f6] px-3 py-1.5 rounded-md text-xs font-medium tracking-wider">
          ✦ IMMERSIVE MODE
        </div>
      </div>
      
      <Player
        ref={playerRef}
        component={ImmersiveScene}
        inputProps={{ slideData, allSlides }}
        durationInFrames={totalFrames}
        compositionWidth={1920}
        compositionHeight={1080}
        fps={30}
        controls
        style={{
          width: "100%",
          maxHeight: isFullscreen ? "100vh" : "100%",
          aspectRatio: "16/9",
          objectFit: "contain",
        }}
      />
      
      {/* Knowledge Check Overlay — Immersive styled */}
      {currentTriggerIndex !== null && (
        <div className="absolute inset-0 bg-[#0f1923]/90 backdrop-blur-lg flex flex-col items-center justify-center p-4 md:p-8 z-[60]">
          <div className={`bg-[#1a2a3a] text-white max-w-3xl w-full rounded-lg p-8 md:p-12 border border-[#007fa3]/30 relative overflow-hidden ${feedbackError ? 'animate-shake' : ''}`}
            style={{ boxShadow: "0 8px 40px rgba(0,127,163,0.15)" }}
          >
            {feedbackError && (
              <div className="absolute inset-0 border-2 border-red-500/60 rounded-lg pointer-events-none z-50 transition-opacity" />
            )}
            
            <h3 className="text-xs font-semibold text-[#007fa3] tracking-[4px] uppercase mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#007fa3] rounded-full inline-block animate-pulse"></span>
              Knowledge Check {currentTriggerIndex + 1}/{activeTriggers.length}
            </h3>
            
            <h2 className="text-2xl md:text-3xl font-semibold mb-10 leading-relaxed" style={{ fontFamily: IMMERSIVE.quoteFont }}>
              Based on the material covering "{activeTriggers[currentTriggerIndex].slideTitle}", what is the most significant historical takeaway?
            </h2>
            
            <div className="flex flex-col gap-3 relative z-10 font-sans">
              <button
                onClick={(e) => { e.stopPropagation(); handleWrongAnswer(); }}
                className="text-left w-full p-4 border border-white/10 hover:border-[#007fa3]/50 hover:bg-[#007fa3]/5 text-base font-medium transition-all text-gray-400 hover:text-white rounded-md cursor-pointer"
              >
                A) Complete disregard of chronological events without historical justification.
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); handleWrongAnswer(); }}
                className="text-left w-full p-4 border border-white/10 hover:border-[#007fa3]/50 hover:bg-[#007fa3]/5 text-base font-medium transition-all text-gray-400 hover:text-white rounded-md cursor-pointer"
              >
                B) A minor shift in terminology with little impact on the overarching narrative.
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); handleCorrectAnswer(); }}
                className="text-left w-full p-4 border border-white/10 hover:border-[#007fa3] hover:bg-[#007fa3]/10 text-base font-medium transition-all text-gray-400 hover:text-[#e6f2f6] rounded-md cursor-pointer"
              >
                C) It acts as a primary catalyst for structural changes, essential for evaluating source provenance.
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); handleWrongAnswer(); }}
                className="text-left w-full p-4 border border-white/10 hover:border-[#007fa3]/50 hover:bg-[#007fa3]/5 text-base font-medium transition-all text-gray-400 hover:text-white rounded-md cursor-pointer"
              >
                D) Justifying simple memorization rather than fostering critical analysis of primary evidence.
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
