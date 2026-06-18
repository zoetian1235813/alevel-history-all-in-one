import { renderToString } from "react-dom/server";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Video,
  Wand2,
  X,
} from "lucide-react";
import { Period, Slide } from "../../types/slides";
import { exportElementToPDF } from "../../lib/pdf";
import SlideVideo from "../../components/SlideVideo";
import ImmersiveSlideVideo from "../../components/ImmersiveSlideVideo";

interface PresentationOverlayProps {
  presentationMode: { period: Period; currentSlide: number };
  setPresentationMode: (v: { period: Period; currentSlide: number } | null) => void;
  currentSlideData: Slide;
  progress: number;
  visiblePoints: number;
  handleNextSlide: () => void;
  handlePrevSlide: () => void;
  showNotes: boolean;
  setShowNotes: (v: boolean) => void;
  aiStudioMode: boolean;
  setAiStudioMode: (v: boolean) => void;
  immersiveMode: boolean;
  setImmersiveMode: (v: boolean) => void;
  generatedVideos: Record<string, boolean>;
  setGeneratedVideos: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
}

export default function PresentationOverlay({
  presentationMode,
  setPresentationMode,
  currentSlideData,
  progress,
  visiblePoints,
  handleNextSlide,
  handlePrevSlide,
  showNotes,
  setShowNotes,
  aiStudioMode,
  setAiStudioMode,
  immersiveMode,
  setImmersiveMode,
  generatedVideos,
  setGeneratedVideos,
}: PresentationOverlayProps) {
  const exportSlidesAsHtml = () => {
    const slidesHtml = presentationMode.period.slides
      .map((s, i) => {
        const pointsHtml = s.points
          .map((p) => `<li>${renderToString(<>{p}</>)}</li>`)
          .join("");

        return `
        <section class="slide" id="slide-${i}">
          <div class="content flex-row">
            <div class="text-col">
              <h2>${s.title}</h2>
              <ul>${pointsHtml}</ul>
              ${s.teacherNote ? `<div class="note"><strong>Teacher Note:</strong> ${s.teacherNote}</div>` : ""}
              ${s.narrationScript ? `<div class="script"><strong>Script:</strong> ${s.narrationScript}</div>` : ""}
            </div>
            ${
              s.imagePlaceholder
                ? `
              <div class="img-col">
                <img src="${s.imagePlaceholder}" alt="${s.title}" referrerpolicy="no-referrer" />
              </div>
            `
                : ""
            }
          </div>
        </section>
      `;
      })
      .join("\n\n<hr/>\n\n");

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${presentationMode.period.title}</title>
  <style>
    body { font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background: #fff; color: #1a1a1a; margin: 0; padding: 2rem; }
    .slide { max-width: 1000px; margin: 0 auto 4rem; padding: 2rem; border: 2px solid #1a1a1a; box-shadow: 8px 8px 0 0 #c44d32; }
    h2 { font-size: 2.5rem; margin-top: 0; border-bottom: 4px solid #1a1a1a; padding-bottom: 1rem; display: inline-block; }
    .flex-row { display: flex; gap: 2rem; align-items: stretch; }
    .text-col { flex: 1; }
    .img-col { flex: 0 0 40%; }
    .img-col img { width: 100%; height: auto; display: block; border: 2px solid #1a1a1a; }
    ul { font-size: 1.25rem; line-height: 1.6; padding-left: 1.5rem; margin-bottom: 2rem; }
    li { margin-bottom: 1rem; }
    .note, .script { background: #f4f1ee; padding: 1rem; border-left: 4px solid #c44d32; margin-top: 1rem; font-size: 1rem; }
    hr { border: none; border-top: 4px dashed #ccc; margin: 4rem 0; }
    @media print {
      body { padding: 0; background: #fff; }
      .slide { box-shadow: none; border: 1px solid #ccc; page-break-after: always; margin-bottom: 0; }
      hr { display: none; }
    }
  </style>
</head>
<body>
  <h1>${presentationMode.period.title}</h1>
  ${slidesHtml}
</body>
</html>
    `;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${presentationMode.period.title
      .replace(/[^a-z0-9]/gi, "_")
      .toLowerCase()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const isLastPoint =
    presentationMode.currentSlide === presentationMode.period.slides.length - 1 &&
    visiblePoints === currentSlideData.points.length;

  const isFirstPoint =
    presentationMode.currentSlide === 0 && visiblePoints === 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#1A1A1A] text-white flex flex-col items-center justify-center p-6 cursor-pointer"
      onClick={handleNextSlide}
    >
      {/* Top Toolbar */}
      <div
        className="absolute top-0 left-0 right-0 h-16 border-b border-gray-800 flex items-center justify-between px-6 bg-black/50 backdrop-blur-sm shadow-xl z-10 cursor-default"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-4">
          <span className="font-serif italic font-bold">
            {presentationMode.period.title}
          </span>
          <span className="font-sans border border-white/20 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-400">
            Slide {presentationMode.currentSlide + 1} of{" "}
            {presentationMode.period.slides.length}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() =>
              exportElementToPDF(
                "current-slide-content",
                `Slide_${presentationMode.currentSlide + 1}`
              )
            }
            className="px-4 py-1.5 rounded-full transition-colors flex items-center gap-2 font-sans text-xs uppercase font-bold bg-[#C44D32]/20 text-[#C44D32] hover:bg-[#C44D32] hover:text-white"
            title="Export current slide as PDF"
          >
            <FileText className="w-4 h-4" /> Export PDF
          </button>
          <button
            onClick={exportSlidesAsHtml}
            className="px-4 py-1.5 rounded-full transition-colors flex items-center gap-2 font-sans text-xs uppercase font-bold bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white"
            title="Export slides as an HTML document"
          >
            <Download className="w-4 h-4" /> Export HTML
          </button>
          <button
            onClick={() => setAiStudioMode(!aiStudioMode)}
            className={`px-4 py-1.5 rounded-full transition-colors flex items-center gap-2 font-sans text-xs uppercase font-bold ${
              aiStudioMode
                ? "bg-[#C44D32] text-white"
                : "bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white"
            }`}
          >
            <Wand2 className="w-4 h-4" /> AI Director Mode
          </button>
          {aiStudioMode && (
            <button
              onClick={() => setImmersiveMode(!immersiveMode)}
              className={`px-4 py-1.5 rounded-full transition-colors flex items-center gap-2 font-sans text-xs uppercase font-bold ${
                immersiveMode
                  ? "bg-[#007fa3] text-white"
                  : "bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white"
              }`}
            >
              ✦ Immersive
            </button>
          )}
          <button
            onClick={() => setPresentationMode(null)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors flex items-center gap-2 font-sans text-xs uppercase font-bold text-gray-400 hover:text-white"
          >
            Exit <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute top-16 left-0 right-0 h-1 bg-gray-800 z-10">
        <motion.div
          className="h-full bg-[#C44D32]"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Main Stage */}
      <div className="flex-1 w-full max-w-[100rem] mx-auto flex flex-col xl:flex-row items-center xl:items-start justify-center gap-8 relative mt-16 pb-32 pt-8 px-6 overflow-y-auto">
        {/* Slide */}
        <div className="w-full xl:flex-1 shrink-0 max-w-5xl flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={presentationMode.currentSlide}
              initial={{ opacity: 0, scale: 0.85, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.1, y: -50 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              id="current-slide-content"
              className="bg-white text-[#1A1A1A] w-full aspect-[4/3] lg:aspect-video lg:max-h-[80vh] p-8 lg:p-12 shadow-[-16px_16px_0_0_#C44D32] flex flex-col border-4 border-white ring-1 ring-gray-950/10 overflow-hidden relative cursor-default"
              onClick={(e) => {
                e.stopPropagation();
                handleNextSlide();
              }}
            >
              {aiStudioMode &&
              generatedVideos[
                `${presentationMode.period.id}-${presentationMode.currentSlide}`
              ] &&
              currentSlideData.narrationScript ? (
                <div
                  className="w-full h-full flex items-center justify-center absolute inset-0 z-50 bg-black"
                  onClick={(e) => e.stopPropagation()}
                >
                  {immersiveMode ? (
                    <ImmersiveSlideVideo
                      slideData={currentSlideData}
                      allSlides={presentationMode.period.slides}
                    />
                  ) : (
                    <SlideVideo
                      slideData={currentSlideData}
                      allSlides={presentationMode.period.slides}
                    />
                  )}
                </div>
              ) : (
                <>
                  <div
                    className={`flex flex-col flex-1 z-10 h-full ${
                      currentSlideData.imagePlaceholder
                        ? "pr-4 lg:pr-8 w-full md:w-[60%]"
                        : "w-full"
                    }`}
                  >
                    <h2 className="text-3xl lg:text-4xl xl:text-5xl shrink-0 leading-[1.1] font-black font-serif text-[#1A1A1A] mb-6 border-b-8 border-[#1A1A1A] pb-4 inline-block self-start">
                      {currentSlideData.title}
                    </h2>
                    <div className="flex-1 overflow-y-auto pr-2 pb-4 mini-scrollbar">
                      <ul className="space-y-4 md:space-y-6 relative z-10 w-full">
                        <AnimatePresence>
                          {currentSlideData.points.map(
                            (point, idx) =>
                              idx < visiblePoints && (
                                <motion.li
                                  initial={{ opacity: 0, x: -30, scale: 0.95 }}
                                  animate={{ opacity: 1, x: 0, scale: 1 }}
                                  exit={{ opacity: 0, scale: 0.95 }}
                                  transition={{
                                    duration: 0.4,
                                    type: "spring",
                                    stiffness: 200,
                                    damping: 20,
                                  }}
                                  key={idx}
                                  className="flex gap-4 items-start font-sans text-lg lg:text-xl xl:text-2xl text-gray-800 leading-relaxed md:leading-snug"
                                >
                                  <div className="w-2.5 h-2.5 lg:w-3 lg:h-3 bg-[#C44D32] mt-2.5 shrink-0 rounded-full shadow-sm" />
                                  <div className="flex-1">{point}</div>
                                </motion.li>
                              )
                          )}
                        </AnimatePresence>
                      </ul>
                    </div>
                  </div>
                  {currentSlideData.imagePlaceholder && (
                    <motion.div
                      className="hidden md:block absolute right-0 top-0 bottom-0 w-[40%] h-full z-0 overflow-hidden"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                    >
                      <div className="w-full h-full bg-[#F4F1EE] border-l-8 border-[#1A1A1A] relative">
                        <img
                          src={currentSlideData.imagePlaceholder}
                          alt={currentSlideData.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover grayscale mix-blend-multiply opacity-90"
                        />
                        <div className="absolute inset-0 bg-[#C44D32]/10 mix-blend-overlay" />
                      </div>
                    </motion.div>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* AI Studio Mode Panel */}
        <AnimatePresence>
          {aiStudioMode && (
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 50, opacity: 0 }}
              className="w-full max-w-5xl xl:w-96 shrink-0 bg-[#1A1A1A] border-2 border-[#C44D32] p-8 text-white shadow-[8px_8px_0_0_#C44D32] flex flex-col gap-6 self-center xl:self-start mt-8 xl:mt-16"
            >
              <div className="flex items-center gap-3 border-b-2 border-white/20 pb-4">
                <Wand2 className="w-6 h-6 text-[#C44D32] shrink-0" />
                <h4 className="font-sans text-xs font-black uppercase tracking-widest text-white m-0">
                  AI Text-to-Video Studio
                </h4>
              </div>
              {currentSlideData.narrationScript ? (
                <div className="space-y-6">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setGeneratedVideos((prev) => ({
                        ...prev,
                        [`${presentationMode.period.id}-${presentationMode.currentSlide}`]: true,
                      }));
                    }}
                    className="w-full py-3 bg-[#C44D32] text-white font-sans text-xs font-bold uppercase tracking-widest hover:bg-[#A33C25] transition-colors flex items-center justify-center gap-2 mt-4"
                  >
                    <Video className="w-4 h-4" /> Generate Video Scene
                  </button>
                </div>
              ) : (
                <div className="text-gray-400 text-sm font-sans italic text-center py-8">
                  No AI storyboard data available for this slide.
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Teacher Notes Panel */}
        <AnimatePresence>
          {currentSlideData.teacherNote && showNotes && !aiStudioMode && (
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 50, opacity: 0 }}
              className="w-full max-w-5xl xl:w-96 shrink-0 bg-[#FDF8F6] border-2 border-[#C44D32] p-8 text-[#1A1A1A] shadow-[8px_8px_0_0_#1A1A1A] flex flex-col gap-4 self-center xl:self-start mt-8 xl:mt-16"
            >
              <div className="flex items-center gap-3 border-b-2 border-[#C44D32]/20 pb-4">
                <BookOpen className="w-6 h-6 text-[#C44D32] shrink-0" />
                <h4 className="font-sans text-xs font-black uppercase tracking-widest text-[#C44D32] m-0">
                  Teacher Instructions
                </h4>
              </div>
              <p className="font-sans text-lg leading-relaxed text-gray-800">
                {currentSlideData.teacherNote}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Controls */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 bg-black/50 backdrop-blur-sm border-t border-gray-800 flex items-center justify-between px-12 z-30 cursor-default"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-1 flex justify-start">
          {currentSlideData.teacherNote && (
            <button
              onClick={() => setShowNotes(!showNotes)}
              className={`flex items-center gap-2 px-4 py-2 font-sans text-xs font-bold uppercase tracking-widest border transition-colors ${
                showNotes
                  ? "bg-[#C44D32] border-[#C44D32] text-white"
                  : "border-white/20 text-white hover:bg-white/10"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              {showNotes ? "Hide Notes" : "Show Notes"}
            </button>
          )}
        </div>

        <div className="flex items-center gap-8 justify-center">
          <button
            onClick={handlePrevSlide}
            disabled={isFirstPoint}
            className="p-4 rounded-full border border-white/20 text-white disabled:opacity-30 hover:bg-white/10 transition-colors"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <div className="font-sans font-bold uppercase tracking-widest text-xs text-gray-400 w-32 text-center">
            {isLastPoint ? "End of Lesson" : "Next"}
          </div>
          <button
            onClick={handleNextSlide}
            disabled={isLastPoint}
            className="p-4 rounded-full border border-[#C44D32] bg-[#C44D32]/20 text-[#C44D32] disabled:border-white/20 disabled:text-white disabled:bg-transparent disabled:opacity-30 hover:bg-[#C44D32] hover:text-white transition-colors"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>

        <div className="flex-1" />
      </div>
    </motion.div>
  );
}
