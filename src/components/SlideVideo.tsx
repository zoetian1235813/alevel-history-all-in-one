import React, { useRef, useState, useEffect, useMemo } from "react";
import { Player, PlayerRef } from "@remotion/player";
import confetti from "canvas-confetti";
import { playSuccessSound, playErrorSound, playCelebrateSound } from "../lib/audio";
import {
  AbsoluteFill,
  useVideoConfig,
  useCurrentFrame,
  interpolate,
  spring,
  Sequence,
} from "remotion";

// --- Subtitles Component ---
const Subtitles: React.FC<{ script: string; totalFrames: number }> = ({ script, totalFrames }) => {
  const frame = useCurrentFrame();
  const words = useMemo(() => script.split(' ').filter(w => w.trim() !== ''), [script]);
  
  if (words.length === 0) return null;
  
  const chunkSize = 5;
  const chunks = [];
  for (let i = 0; i < words.length; i += chunkSize) {
    chunks.push(words.slice(i, i + chunkSize).join(' '));
  }
  
  const framesPerChunk = totalFrames / Math.max(1, chunks.length);
  const currentChunkIndex = Math.min(Math.floor(frame / framesPerChunk), Math.max(0, chunks.length - 1));
  const chunkToDisplay = chunks[currentChunkIndex] || "";

  return (
    <div style={{
      position: 'absolute',
      bottom: '8%',
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      zIndex: 100,
      pointerEvents: 'none'
    }}>
      <div style={{
        background: 'rgba(0,0,0,0.85)',
        color: '#FDF500',
        padding: '12px 24px',
        borderRadius: '12px',
        fontSize: '36px',
        fontWeight: 900,
        fontFamily: 'Inter',
        textAlign: 'center',
        maxWidth: '85%',
        textTransform: 'uppercase',
        letterSpacing: '2px',
        border: '2px solid #333',
        textShadow: '2px 2px 0 #000'
      }}>
        {chunkToDisplay}
      </div>
    </div>
  );
};

// --- SHOT 1: Hook ---
const HookShot: React.FC<{ title: string }> = ({ title }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const scale = spring({ fps, frame, config: { damping: 12 } });
  const opacity = interpolate(frame, [0, 10, durationInFrames - 20, durationInFrames], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0A0A", justifyContent: "center", alignItems: "center" }}>
      <div style={{ opacity, textAlign: "center", width: "80%", fontWeight: 900, textTransform: "uppercase", lineHeight: 1 }}>
        <h1 style={{ color: "#E03A3A", margin: 0, fontSize: "140px", transform: `scale(${scale})`, letterSpacing: "-4px" }}>
          THE CRISIS
        </h1>
        <div style={{ color: "#FFF", fontSize: "60px", marginTop: "30px", letterSpacing: "2px" }}>
          {title}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- SHOT 2: A-Level Framing ---
const ALevelFramingShot: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const opacity = interpolate(frame, [0, 15, durationInFrames - 20, durationInFrames], [0, 1, 1, 0]);
  const y = interpolate(frame, [0, 20], [50, 0], { extrapolateRight: "clamp" });
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#FDF500", color: "#1A1A1A", justifyContent: "center", alignItems: "center" }}>
      <AbsoluteFill style={{ opacity: 0.1, backgroundImage: "radial-gradient(#1A1A1A 2px, transparent 2px)", backgroundSize: "30px 30px" }} />
      <div style={{ opacity, transform: `translateY(${y}px) rotate(-2deg)`, textAlign: "center", border: "10px solid #1A1A1A", padding: "50px", backgroundColor: "#FDF500", boxShadow: "20px 20px 0 0 #1A1A1A" }}>
        <h2 style={{ fontSize: "110px", margin: 0, color: "#1A1A1A", fontWeight: 900, letterSpacing: "-4px" }}>A-LEVEL</h2>
        <p style={{ fontSize: "50px", margin: 0, fontWeight: 900, letterSpacing: "10px", borderTop: "8px solid #1A1A1A", paddingTop: "20px" }}>HISTORY IN-DEPTH</p>
      </div>
    </AbsoluteFill>
  );
};

// --- SHOT 3: Concept Detail (Replaces Context Compression & Isolation) ---
const ConceptDetailShot: React.FC<{ title: string; points: React.ReactNode[]; index: number }> = ({ title, points, index }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const opacityFade = interpolate(frame, [0, 20, durationInFrames - 30, durationInFrames], [0, 1, 1, 0]);
  
  const pointFrames = Math.max(120, Math.floor((durationInFrames - 60) / Math.max(1, points.length)));
  const currentPointIndex = Math.min(Math.floor(Math.max(0, frame - 60) / pointFrames), Math.max(0, points.length - 1));
  const pointOffset = Math.max(0, frame - 60) % pointFrames;

  const textY = interpolate(pointOffset, [0, 20], [60, 0], { extrapolateRight: "clamp" });
  const textOpacity = interpolate(pointOffset, [0, 20, pointFrames - 20, pointFrames], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: index % 2 === 0 ? "#1A1A1A" : "#0A0A0A", color: "white", padding: "60px", justifyContent: "center", alignItems: "center", overflow: "hidden", opacity: opacityFade }}>
      <style>{`
        .highlight-b-text b, .highlight-b-text strong {
          background-color: #FDF500;
          color: #1A1A1A;
          padding: 2px 12px;
          border-radius: 4px;
          text-shadow: none;
          display: inline-block;
          font-weight: 900;
          margin: 0 4px;
          box-shadow: 4px 4px 0 0 rgba(0,0,0,0.5);
        }
      `}</style>

      <div style={{ position: "absolute", top: "20px", left: "20px", color: "rgba(255,255,255,0.03)", fontSize: "160px", fontWeight: 900, whiteSpace: "nowrap", transform: `translateX(${-frame * 1.5}px)` }}>
        KNOWLEDGE DETAIL {title.toUpperCase()}
      </div>
      
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", top: "-15%" }}>
        <div style={{ fontSize: "40px", fontWeight: 900, color: "#E03A3A", letterSpacing: "8px", borderBottom: "4px solid #C44D32", paddingBottom: "10px", marginBottom: "40px" }}>
          CORE CONCEPT {index + 1}
        </div>
        <h1 style={{ fontSize: "70px", margin: "0 60px", fontWeight: 900, textTransform: "uppercase", textAlign: "center", color: "#FFF", textShadow: "6px 6px 0 #000" }}>
          {title}
        </h1>
      </AbsoluteFill>

      {frame > 60 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", top: "20%" }}>
          <div style={{ position: "absolute", top: "0%", fontSize: "30px", fontWeight: 900, color: "#FDF500", letterSpacing: "6px" }}>
            POINT {currentPointIndex + 1}/{points.length}
          </div>
          <div className="highlight-b-text" style={{ opacity: textOpacity, transform: `translateY(${textY}px)`, fontSize: "48px", maxWidth: "85%", textAlign: "center", fontWeight: 700, lineHeight: 1.5, color: "#FFF", zIndex: 10, textShadow: "4px 4px 0 #000", marginTop: "60px" }}>
            {points[currentPointIndex] || "Historical development occurs here."}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// --- SHOT 4: Visual Evidence Slow Pan ---
const ExtendedEvidenceShot: React.FC<{ imageSrc?: string; title: string }> = ({ imageSrc, title }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.4]); // slower, larger zoom
  const panX = interpolate(frame, [0, durationInFrames], [0, -100]);
  const panY = interpolate(frame, [0, durationInFrames], [0, -50]);
  const opacityFade = interpolate(frame, [0, 20, durationInFrames - 30, durationInFrames], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", overflow: "hidden", opacity: opacityFade }}>
      {imageSrc ? (
        <img src={imageSrc} crossOrigin="anonymous" referrerPolicy="no-referrer" style={{ width: "140%", height: "140%", objectFit: "cover", transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`, filter: "contrast(1.2) brightness(0.8)", position: "absolute", top: "-20%", left: "-20%" }} />
      ) : (
        <div style={{ width: "100%", height: "100%", background: "#222", position: "absolute" }} />
      )}
      
      {/* Target/OCR Box */}
      <div style={{ position: "absolute", top: "20%", left: "10%", border: "8px solid #FDF500", width: `${interpolate(frame, [40, 100], [0, 600], {extrapolateRight: "clamp"})}px`, height: "250px", opacity: interpolate(frame, [40, 60], [0, 1]), transition: "all 0.1s" }} />
      
      {/* Label above OCR box */}
      <div style={{ position: "absolute", top: "20%", left: "10%", backgroundColor: "#FDF500", color: "#000", padding: "18px 35px", fontSize: "45px", fontWeight: 900, opacity: interpolate(frame, [80, 110], [0, 1]), transform: "translateY(-100%)", boxShadow: "12px 12px 0 0 rgba(0,0,0,0.5)" }}>
        EVIDENCE LOCKED
      </div>

      {/* Concept Small Window */}
      <div style={{ 
        position: "absolute", 
        top: "45%", 
        left: "10%", 
        backgroundColor: "rgba(0,0,0,0.9)", 
        border: "6px solid #E03A3A", 
        color: "#FFF", 
        padding: "30px 40px", 
        fontSize: "32px", 
        fontWeight: 700, 
        opacity: interpolate(frame, [110, 150], [0, 1]), 
        maxWidth: "600px", 
        lineHeight: 1.5,
        boxShadow: "15px 15px 0 0 rgba(224,58,58,0.5)"
      }}>
        <span style={{ color: "#FDF500", fontWeight: 900, fontSize: "24px", display: "block", marginBottom: "15px", letterSpacing: "5px", textTransform: "uppercase" }}>TARGET CONCEPT</span>
        {title}
      </div>
    </AbsoluteFill>
  );
};

// --- SHOT 5: Exam Translation ---
const ExamTranslationShot: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const glitchX = frame % 8 === 0 ? (Math.random() * 20 - 10) : 0;
  const glitchY = frame % 8 === 0 ? (Math.random() * 20 - 10) : 0;
  const opacity = interpolate(frame, [0, 20, durationInFrames - 30, durationInFrames], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", color: "#fff", justifyContent: "center", alignItems: "center" }}>
      <AbsoluteFill style={{ opacity: 0.15, backgroundImage: "linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .3) 25%, rgba(255, 255, 255, .3) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .3) 75%, rgba(255, 255, 255, .3) 76%, transparent 77%, transparent)", backgroundSize: "60px 60px" }} />
      
      <div style={{ opacity, transform: `translate(${glitchX}px, ${glitchY}px)`, textAlign: "center" }}>
        <h1 style={{ fontSize: "160px", color: "#FDF500", textTransform: "uppercase", fontWeight: 900, margin: 0, letterSpacing: "-4px", textShadow: "8px 8px 0 #E03A3A" }}>THIS MATTERS</h1>
        <h2 style={{ fontSize: "110px", color: "#FFF", textTransform: "uppercase", fontWeight: 900, margin: 0, marginTop: "-20px", textShadow: "6px 6px 0 #000" }}>FOR PAPER EXAMS</h2>
        <div style={{ marginTop: "80px", border: "8px dashed #FFF", padding: "50px", display: "inline-block", backgroundColor: "#1A1A1A" }}>
          <p style={{ fontSize: "50px", margin: 0, fontWeight: 900, color: "#FDF500" }}>USE THIS TO EVALUATE</p>
          <p style={{ fontSize: "50px", margin: 0, fontWeight: 900, color: "#FFF" }}>HISTORICAL SOURCES</p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- SHOT 6: Final Grand Summary ---
const GrandSummaryShot: React.FC<{ titles: string[] }> = ({ titles }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const opacity = interpolate(frame, [0, 30, durationInFrames - 30, durationInFrames], [0, 1, 1, 0], { extrapolateRight: "clamp" });
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#1A1A1A", color: "#FFF", padding: "80px", justifyContent: "center" }}>
      <AbsoluteFill style={{ opacity: 0.05, backgroundImage: "repeating-linear-gradient(45deg, #FFF 0, #FFF 4px, transparent 4px, transparent 20px)" }} />
      
      <div style={{ opacity, zIndex: 10, display: "flex", flexDirection: "column", height: "100%", justifyContent: "center", paddingLeft: "10%" }}>
        <h2 style={{ fontSize: "80px", color: "#FDF500", margin: 0, marginBottom: "30px", textTransform: "uppercase", letterSpacing: "6px" }}>
          UNIT TAKEAWAYS
        </h2>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "35px", maxWidth: "85%" }}>
          {titles.map((t, i) => {
            const ptStartFrame = 60 + i * 50;
            const ptOpacity = interpolate(frame, [ptStartFrame, ptStartFrame + 30], [0, 1], { extrapolateRight: "clamp" });
            const ptX = interpolate(frame, [ptStartFrame, ptStartFrame + 30], [80, 0], { extrapolateRight: "clamp" });
            
            return (
              <div key={i} className="highlight-b-text" style={{ opacity: ptOpacity, transform: `translateX(${ptX}px)`, fontSize: "40px", fontWeight: 700, display: "flex", alignItems: "flex-start", gap: "25px" }}>
                <div style={{ color: "#E03A3A", fontWeight: 900, marginTop: "4px" }}>{i + 1}.</div>
                <div style={{ lineHeight: 1.4, borderBottom: "2px solid rgba(255,255,255,0.1)", paddingBottom: "10px" }}>{t}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --- Scene Assembly ---
const Scene: React.FC<{ slideData: any; allSlides?: any[] }> = ({ slideData, allSlides }) => {
  const slides = allSlides && allSlides.length > 0 ? allSlides : [slideData];
  const combinedScript = slides.map(s => s.narrationScript).filter(Boolean).join(" ");
  
  // Frame allocations for a much longer, more detailed video
  const fade = 30; // smooth 1-second overlaps
  
  // Base shots
  const hookDur = 240; // 8s
  const apDur = 210;   // 7s
  const examDur = 240; // 8s
  const titles = slides.map(s => s.title);
  const summaryDur = 240 + titles.length * 90; 

  // Compute slide-specific durations
  const slideSequences = slides.map((s) => {
    const ptsCount = s.points?.length || 1;
    // heavily detailed points mapping: 240 frames (8s) per point, plus 60 frames padding
    const detailDur = 60 + ptsCount * 240;
    // evidence scan duration
    const evidenceDur = 360; // 12 seconds per image scan
    
    return {
      slide: s,
      detailDur,
      evidenceDur,
      totalSlideDur: detailDur + evidenceDur
    };
  });

  const totalFrames = hookDur + apDur + slideSequences.reduce((acc, curr) => acc + curr.totalSlideDur, 0) + examDur + summaryDur;

  let currentStart = 0;
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#000", fontFamily: '"Inter", sans-serif' }}>
      <Sequence from={currentStart} durationInFrames={hookDur + fade}>
        <HookShot title={slideData.title} />
      </Sequence>
      
      <Sequence from={(currentStart += hookDur)} durationInFrames={apDur + fade}>
        <ALevelFramingShot />
      </Sequence>

      {slideSequences.map((seq, i) => {
        const detailStart = currentStart;
        const evidenceStart = detailStart + seq.detailDur;
        currentStart += seq.totalSlideDur;

        return (
          <React.Fragment key={i}>
            <Sequence from={detailStart} durationInFrames={seq.detailDur + fade}>
              <ConceptDetailShot title={seq.slide.title} points={seq.slide.points || []} index={i} />
            </Sequence>

            <Sequence from={evidenceStart} durationInFrames={seq.evidenceDur + fade}>
              <ExtendedEvidenceShot imageSrc={seq.slide.imagePlaceholder} title={seq.slide.title} />
            </Sequence>
          </React.Fragment>
        );
      })}

      <Sequence from={(currentStart)} durationInFrames={examDur + fade}>
        <ExamTranslationShot />
      </Sequence>

      <Sequence from={(currentStart += examDur)} durationInFrames={summaryDur}>
        <GrandSummaryShot titles={titles} />
      </Sequence>

      {/* Global Subtitles Overlay stretching the whole video */}
      {combinedScript && (
        <Subtitles script={combinedScript} totalFrames={totalFrames} />
      )}
    </AbsoluteFill>
  );
};

// --- Main Player Component ---
export default function SlideVideo({ slideData, allSlides }: { slideData: any; allSlides?: any[] }) {
  const stringifiedSlides = JSON.stringify(allSlides && allSlides.length > 0 ? allSlides : [slideData]);
  const slides = useMemo(() => JSON.parse(stringifiedSlides), [stringifiedSlides]);
  const combinedScript = useMemo(() => slides.map((s: any) => s.narrationScript).filter(Boolean).join(" "), [slides]);
  
  const hookDur = 240;
  const apDur = 210;
  const examDur = 240;
  const titles = useMemo(() => slides.map((s: any) => s.title), [slides]);
  const summaryDur = 240 + titles.length * 90; 

  const slideSequences = useMemo(() => slides.map((s: any) => {
    const ptsCount = s.points?.length || 1;
    const detailDur = 60 + ptsCount * 240;
    const evidenceDur = 360;
    return {
      slide: s,
      detailDur,
      evidenceDur,
      totalSlideDur: detailDur + evidenceDur
    };
  }), [slides]);

  const totalSlideDur = slideSequences.reduce((acc, curr) => acc + curr.totalSlideDur, 0);
  const totalFrames = hookDur + apDur + totalSlideDur + examDur + summaryDur;
  
  const playerRef = useRef<PlayerRef>(null);
  
  // Create triggers for each slide
  const triggers = useMemo(() => {
    const t = [];
    let currentStart = hookDur + apDur + 30; // added fade
    for (let i = 0; i < slideSequences.length; i++) {
        currentStart += slideSequences[i].totalSlideDur;
        // Trigger right at the end of this slide's evidence shot
        t.push({
            frame: currentStart - 10,
            answered: false,
            slideIndex: i,
            slideTitle: slideSequences[i].slide.title
        });
    }
    return t;
  }, [slideSequences, hookDur, apDur]);

  const [activeTriggers, setActiveTriggers] = useState(triggers);
  const [currentTriggerIndex, setCurrentTriggerIndex] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveTriggers(triggers);
    setCurrentTriggerIndex(null);
  }, [triggers]);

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
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleCorrectAnswer = () => {
    if (currentTriggerIndex !== null) {
        playSuccessSound();
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 }
        });
        const newTriggers = [...activeTriggers];
        newTriggers[currentTriggerIndex].answered = true;
        setActiveTriggers(newTriggers);
        setCurrentTriggerIndex(null);
        playerRef.current?.play();
    }
  };

  const [feedbackError, setFeedbackError] = useState(false);

  const handleWrongAnswer = () => {
    playErrorSound();
    setFeedbackError(true);
    setTimeout(() => setFeedbackError(false), 500);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement && containerRef.current) {
      containerRef.current.requestFullscreen().catch(err => {
        console.error("Error attempting to enable fullscreen:", err);
      });
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  };

  if (!slideData) return null;

  return (
    <div 
      ref={containerRef}
      className={`w-full relative shadow-[4px_4px_0_0_#1A1A1A] overflow-hidden group flex items-center justify-center bg-black ${isFullscreen ? 'h-screen' : 'h-full border-2 border-[#1A1A1A] rounded'}`}
    >
      <div className="absolute top-4 right-4 z-50 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={(e) => { e.stopPropagation(); toggleFullscreen(); }}
          className="bg-black/50 hover:bg-black/80 text-white px-4 py-2 rounded backdrop-blur border border-white/20 uppercase text-xs font-bold tracking-widest transition-colors cursor-pointer"
        >
          {isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
        </button>
      </div>
      
      <Player
        ref={playerRef}
        component={Scene}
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
          objectFit: "contain"
        }}
      />
      
      {currentTriggerIndex !== null && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-8 z-[60]">
          <div className={`bg-[#1A1A1A] text-white max-w-3xl w-full rounded p-8 md:p-12 border-2 border-[#E03A3A] shadow-[8px_8px_0_0_#E03A3A] relative overflow-hidden ${feedbackError ? 'animate-shake' : ''}`}>
            {feedbackError && (
               <div className="absolute inset-0 border-4 border-red-500 pointer-events-none z-50 transition-opacity" />
            )}
            <h3 className="text-sm font-black text-[#E03A3A] tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-3 h-3 bg-[#E03A3A] inline-block animate-pulse"></span>
              Knowledge Check {currentTriggerIndex + 1}/{activeTriggers.length}
            </h3>
            
            <h2 className="text-3xl md:text-4xl font-black mb-10 leading-tight tracking-tight">
              Based on the material covering {"\""}{activeTriggers[currentTriggerIndex].slideTitle}{"\""}, what is the most significant historical takeaway?
            </h2>
            
            <div className="flex flex-col gap-4 relative z-10 font-sans">
              <button 
                onClick={(e) => { e.stopPropagation(); handleWrongAnswer(); }} 
                className="text-left w-full p-4 border-2 border-white/20 hover:border-white hover:bg-white/5 font-sans text-lg font-bold transition-all text-gray-300 hover:text-white cursor-pointer"
              >
                A) Complete disregard of chronological events without historical justification.
              </button>
              
              <button 
                onClick={(e) => { e.stopPropagation(); handleWrongAnswer(); }} 
                className="text-left w-full p-4 border-2 border-white/20 hover:border-white hover:bg-white/5 font-sans text-lg font-bold transition-all text-gray-300 hover:text-white cursor-pointer"
              >
                B) A minor shift in terminology that has little impact on the overarching historical narrative.
              </button>

              <button 
                onClick={(e) => { e.stopPropagation(); handleCorrectAnswer(); }} 
                className="text-left w-full p-4 border-2 border-white/20 hover:border-[#FDF500] hover:bg-[#FDF500]/10 font-sans text-lg font-bold transition-all text-gray-300 hover:text-[#FDF500] cursor-pointer"
              >
                C) It acts as a primary catalyst for structural changes, essential for evaluating source provenance.
              </button>

              <button 
                onClick={(e) => { e.stopPropagation(); handleWrongAnswer(); }} 
                className="text-left w-full p-4 border-2 border-white/20 hover:border-white hover:bg-white/5 font-sans text-lg font-bold transition-all text-gray-300 hover:text-white cursor-pointer"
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


