import { Clock, FileText, Presentation, Target } from "lucide-react";
import { Assignment, Period, WeekLayout } from "../../types/slides";

interface WeekViewProps {
  activeWeek: WeekLayout;
  onStartPresentation: (period: Period) => void;
  onOpenAssignment: (assignment: Assignment) => void;
}

export default function WeekView({
  activeWeek,
  onStartPresentation,
  onOpenAssignment,
}: WeekViewProps) {
  return (
    <div className="flex flex-col xl:flex-row gap-8">
      {/* Period Cards */}
      <div className="flex-1">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">
            {activeWeek.title}
          </h3>
          <span className="font-sans text-xs bg-[#F4F1EE] text-[#1A1A1A] px-3 py-1 font-bold whitespace-nowrap hidden sm:block">
            5 PER / 45M EACH
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeWeek.periods.map((period, i) => (
            <div
              key={period.id}
              className="border-2 border-[#1A1A1A] flex flex-col group bg-white shadow-[4px_4px_0_0_#1A1A1A] hover:translate-y-1 hover:shadow-none transition-all duration-200"
            >
              <div className="bg-[#1A1A1A] text-white p-4 shrink-0">
                <div className="font-sans text-[10px] font-bold tracking-widest uppercase mb-1 opacity-70">
                  Period {i + 1}
                </div>
                <div className="font-serif font-bold text-lg leading-tight line-clamp-2">
                  {period.title.split(": ")[1] || period.title}
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex gap-2 items-start mb-4">
                  <Target className="w-4 h-4 mt-0.5 shrink-0 text-[#C44D32]" />
                  <p className="font-sans text-xs leading-relaxed text-gray-700">
                    {period.objective}
                  </p>
                </div>
                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-sans text-xs text-gray-500 font-bold uppercase">
                    <Clock className="w-3 h-3" /> {period.duration}
                  </div>
                  <span className="font-sans text-[10px] font-bold text-[#1A1A1A] px-2 py-0.5 bg-gray-100 rounded">
                    {period.slides.length} SLIDES
                  </span>
                </div>
              </div>
              <button
                onClick={() => onStartPresentation(period)}
                className="w-full bg-[#F4F1EE] group-hover:bg-[#C44D32] group-hover:text-white text-[#1A1A1A] py-3 font-sans text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors border-t border-[#1A1A1A]"
              >
                <Presentation className="w-4 h-4" /> Start Lesson
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Assignments Sidebar */}
      {activeWeek.assignments && activeWeek.assignments.length > 0 && (
        <div className="xl:w-80 shrink-0 flex flex-col">
          <h3 className="font-serif text-xl font-bold text-[#1A1A1A] mb-6">
            Assignments
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-6">
            {activeWeek.assignments.map((assignment) => (
              <div
                key={assignment.id}
                className="border-2 border-[#1A1A1A] bg-white p-5 shadow-[4px_4px_0_0_#C44D32] flex flex-col"
              >
                <div className="flex items-center gap-2 mb-3">
                  <FileText className="w-4 h-4 text-[#C44D32]" />
                  <span className="font-sans text-[10px] font-bold tracking-widest uppercase text-gray-500">
                    {assignment.type === "exam" ? "Past Paper" : "Basic Concept"}
                  </span>
                </div>
                <h4 className="font-serif font-bold text-lg leading-tight mb-3">
                  {assignment.title}
                </h4>
                <div className="font-sans text-sm text-gray-700 leading-relaxed mb-4">
                  {assignment.description}
                </div>
                <div className="mt-auto pt-4 flex flex-col gap-2">
                  {assignment.type === "basic" && (
                    <button
                      onClick={() => onOpenAssignment(assignment)}
                      className="w-full text-center bg-gray-100 hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-white py-2 font-sans text-[10px] font-bold uppercase cursor-pointer transition-colors border border-[#1A1A1A]"
                    >
                      Start Interactive Assignment
                    </button>
                  )}
                  {assignment.link && (
                    <a
                      href={assignment.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-xs font-bold text-[#C44D32] hover:text-[#1A1A1A] underline decoration-2 underline-offset-2 transition-colors inline-block w-fit"
                    >
                      {assignment.linkText || "Resource Link"}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
