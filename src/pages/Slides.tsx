import { useState, useEffect, Suspense, lazy } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { BookOpen, Presentation } from "lucide-react";
import AssignmentModal from "../components/AssignmentModal";
import WeekView from "./slides/WeekView";
import PresentationOverlay from "./slides/PresentationOverlay";
import { Assignment, CourseData, Period, Slide } from "../types/slides";

// ---------------------------------------------------------------------------
// Per-course data modules — each becomes its own JS chunk in production.
// Only the active course's chunk is downloaded.
// ---------------------------------------------------------------------------
type CourseKey = "france" | "germany" | "china" | "usa" | "coldWar";

const courseLoaders: Record<CourseKey, () => Promise<{ default: CourseData }>> = {
  france:   () => import("./slides/FranceSlides"),
  germany:  () => import("./slides/GermanySlides"),
  china:    () => import("./slides/ChinaSlides"),
  usa:      () => import("./slides/UsaSlides"),
  coldWar:  () => import("./slides/ColdWarSlides"),
};

// Course tab labels
const COURSE_TABS: { key: CourseKey; label: string }[] = [
  { key: "france",   label: "Paper 1: France"    },
  { key: "germany",  label: "Paper 1: Germany"   },
  { key: "china",    label: "Paper 2: China"     },
  { key: "usa",      label: "Paper 3: USA"       },
  { key: "coldWar",  label: "Paper 4: Cold War"  },
];

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function Slides() {
  const location = useLocation();
  const initialCourse = (location.state?.course as CourseKey) || "france";

  const [activeCourse, setActiveCourse] = useState<CourseKey>(initialCourse);
  const [courseData, setCourseData] = useState<CourseData | null>(null);
  const [activeWeekId, setActiveWeekId] = useState<number>(1);
  const [activeAssignment, setActiveAssignment] = useState<Assignment | null>(null);
  const [presentationMode, setPresentationMode] = useState<{
    period: Period;
    currentSlide: number;
  } | null>(null);
  const [visiblePoints, setVisiblePoints] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [aiStudioMode, setAiStudioMode] = useState(false);
  const [immersiveMode, setImmersiveMode] = useState(false);
  const [generatedVideos, setGeneratedVideos] = useState<Record<string, boolean>>({});

  // Dynamically load course data whenever the active tab changes
  useEffect(() => {
    setCourseData(null); // show loading state while chunk downloads
    courseLoaders[activeCourse]().then((mod) => setCourseData(mod.default));
  }, [activeCourse]);

  const activeWeek = courseData?.weeks.find((w) => w.weekId === activeWeekId);

  // ---- Presentation controls -----------------------------------------------
  const startPresentation = (period: Period) => {
    setPresentationMode({ period, currentSlide: 0 });
    setVisiblePoints(0);
  };

  const handleNextSlide = () => {
    if (!presentationMode) return;
    const slide = presentationMode.period.slides[presentationMode.currentSlide];
    if (visiblePoints < slide.points.length) {
      setVisiblePoints((v) => v + 1);
    } else if (presentationMode.currentSlide < presentationMode.period.slides.length - 1) {
      setPresentationMode({ ...presentationMode, currentSlide: presentationMode.currentSlide + 1 });
      setVisiblePoints(0);
    }
  };

  const handlePrevSlide = () => {
    if (!presentationMode) return;
    if (visiblePoints > 0) {
      setVisiblePoints((v) => v - 1);
    } else if (presentationMode.currentSlide > 0) {
      const prevIdx = presentationMode.currentSlide - 1;
      const prevSlide = presentationMode.period.slides[prevIdx];
      setPresentationMode({ ...presentationMode, currentSlide: prevIdx });
      setVisiblePoints(prevSlide.points.length);
    }
  };

  const currentSlideData: Slide | null = presentationMode
    ? presentationMode.period.slides[presentationMode.currentSlide]
    : null;

  const progress = presentationMode
    ? ((presentationMode.currentSlide + 1) / presentationMode.period.slides.length) * 100
    : 0;

  // ---- Render ---------------------------------------------------------------
  return (
    <div className="flex flex-col h-full bg-white w-full overflow-hidden">
      {/* ── Header ── */}
      <div className="bg-[#F4F1EE] border-b border-[#1A1A1A] p-6 lg:px-10 shrink-0 z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-2 py-1 mb-4 border border-[#1A1A1A] font-sans text-[9px] font-bold uppercase tracking-widest bg-white">
            <Presentation className="w-3 h-3" /> Teacher Portal
          </div>
          <h1 className="text-[clamp(1.8rem,4vw,40px)] leading-[1] font-black tracking-tight uppercase text-[#1A1A1A]">
            Teaching <span className="italic text-[#C44D32]">Slides</span>
          </h1>
          <p className="font-sans text-sm mt-3 text-gray-700 max-w-2xl font-light">
            Structured 5-period weekly pacing. 45-minute lessons ready to project.
          </p>
        </div>

        {/* Course tab switcher */}
        <div className="flex flex-wrap gap-2 font-sans text-[10px] font-bold uppercase tracking-widest">
          {COURSE_TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => {
                setActiveCourse(key);
                setActiveWeekId(1);
              }}
              className={`px-4 py-2 border border-[#1A1A1A] transition-colors ${
                activeCourse === key
                  ? "bg-[#1A1A1A] text-white"
                  : "bg-white hover:bg-gray-100 text-[#1A1A1A]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="flex-1 overflow-y-auto bg-white p-6 lg:p-10 flex flex-col">
        <div className="max-w-5xl mx-auto w-full space-y-8">

          {/* Course title */}
          <div className="flex items-center gap-4 border-b border-gray-200 pb-4">
            <h2 className="font-serif text-2xl font-black text-[#1A1A1A]">
              {courseData?.title ?? (
                <span className="text-gray-400 animate-pulse">Loading…</span>
              )}
            </h2>
          </div>

          {/* Week Navigation */}
          {courseData && (
            <div className="flex overflow-x-auto pb-2 -mx-6 px-6 lg:mx-0 lg:px-0 scrollbar-hide gap-2">
              {courseData.weeks.map((week) => (
                <button
                  key={week.weekId}
                  onClick={() => setActiveWeekId(week.weekId)}
                  className={`shrink-0 px-4 py-2 font-sans text-[11px] font-bold tracking-widest uppercase transition-colors border-2 ${
                    activeWeekId === week.weekId
                      ? "border-[#1A1A1A] bg-[#1A1A1A] text-white"
                      : "border-gray-200 bg-white text-gray-600 hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                  }`}
                >
                  {week.title.split(":")[0]}
                </button>
              ))}
            </div>
          )}

          {/* Week content — shows skeleton while course chunk loads */}
          {!courseData || !activeWeek ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="border-2 border-gray-200 h-48 animate-pulse bg-gray-50 rounded"
                />
              ))}
            </div>
          ) : (
            <WeekView
              activeWeek={activeWeek}
              onStartPresentation={startPresentation}
              onOpenAssignment={setActiveAssignment}
            />
          )}

          <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center mt-12 bg-gray-50">
            <BookOpen className="w-8 h-8 mx-auto mb-3 text-gray-400" />
            <h3 className="font-sans font-bold text-gray-700 mb-2">
              More weeks coming soon.
            </h3>
            <p className="font-sans text-sm text-gray-500 max-w-md mx-auto">
              The syllabus is being actively authored. Check back later for complete
              tracking of the academic calendar.
            </p>
          </div>
        </div>
      </div>

      {/* ── Presentation Mode Overlay ── */}
      <AnimatePresence>
        {presentationMode && currentSlideData && (
          <PresentationOverlay
            presentationMode={presentationMode}
            setPresentationMode={setPresentationMode}
            currentSlideData={currentSlideData}
            progress={progress}
            visiblePoints={visiblePoints}
            handleNextSlide={handleNextSlide}
            handlePrevSlide={handlePrevSlide}
            showNotes={showNotes}
            setShowNotes={setShowNotes}
            aiStudioMode={aiStudioMode}
            setAiStudioMode={setAiStudioMode}
            immersiveMode={immersiveMode}
            setImmersiveMode={setImmersiveMode}
            generatedVideos={generatedVideos}
            setGeneratedVideos={setGeneratedVideos}
          />
        )}
      </AnimatePresence>

      {/* ── Assignment Modal ── */}
      <AnimatePresence>
        {activeAssignment && (
          <AssignmentModal
            assignment={activeAssignment}
            onClose={() => setActiveAssignment(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
