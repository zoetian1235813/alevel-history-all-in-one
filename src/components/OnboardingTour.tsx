import { useState, useEffect } from "react";
import { 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Compass, 
  Award, 
  BookOpen, 
  Presentation, 
  Sparkles, 
  History, 
  CheckCircle,
  HelpCircle
} from "lucide-react";

interface Step {
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  color: string;
  accentBg: string;
  illustration: string;
  details: string[];
}

export default function OnboardingTour() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Check if user has already completed the tour
    const hasCompletedTour = localStorage.getItem("edexcel_history_onboarded");
    if (!hasCompletedTour) {
      setIsOpen(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem("edexcel_history_onboarded", "true");
    setIsOpen(false);
  };

  const handleResetTour = () => {
    setCurrentStep(0);
    setIsOpen(true);
  };

  // Expose reset trigger to window for external integration
  useEffect(() => {
    (window as any).startOnboardingTour = () => {
      setCurrentStep(0);
      setIsOpen(true);
    };
    return () => {
      delete (window as any).startOnboardingTour;
    };
  }, []);

  const steps: Step[] = [
    {
      title: "Welcome to Edexcel History Hub",
      subtitle: "Pearson Edexcel A-Level Premium Learning Platform",
      description: "Designed strictly around the 9HI0 A-Level specification. Master comprehensive primary and secondary source analysis with a complete curriculum design and state-of-the-art interactive teaching aides.",
      icon: Compass,
      color: "from-[#007fa3] to-[#005a70]",
      accentBg: "bg-[#e6f2f6] text-[#005a70]",
      illustration: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Encyclopedie_de_D%27Alembert_et_Diderot_-_Premiere_Page_-_ENC_1-NA5.jpg/800px-Encyclopedie_de_D%27Alembert_et_Diderot_-_Premiere_Page_-_ENC_1-NA5.jpg",
      details: [
        "Aligned with the official Edexcel A-Level specification",
        "Curated primary resources and modern scholarship",
        "Integrated AI feedback and essay checkers"
      ]
    },
    {
      title: "Active Grade & Progress Trackers",
      subtitle: "Visualizing Your Success Journey",
      description: "Keep absolute control of your learning. Track your targets, study hours, and exam scores directly from your dashboard and across every single course page.",
      icon: Award,
      color: "from-[#C44D32] to-[#A33B24]",
      accentBg: "bg-red-50 text-[#C44D32]",
      illustration: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/HST_academic_papers.jpg/800px-HST_academic_papers.jpg",
      details: [
        "GradeTracker integrated into every single unit layout",
        "Real-time visual progress indicators and study analytics",
        "Target A/A* score metrics customizable per paper"
      ]
    },
    {
      title: "Rigorous Syllabus Unit Modules",
      subtitle: "Unit 1 to Unit 4 & IGCSE Core Coursework",
      description: "Every topic in our modules is built with deep structural integrity. Each learning week holds exactly 5 detailed periods to map a full school week.",
      icon: BookOpen,
      color: "from-amber-600 to-amber-800",
      accentBg: "bg-amber-50 text-amber-800",
      illustration: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Oradea_People%27s_University_Library.jpg/800px-Oradea_People%27s_University_Library.jpg",
      details: [
        "France Depth, Germany Breadth, Themes, & Cold War Interpretation",
        "Structured lesson objectives and curriculum milestones",
        "Curated assignment modules and exam boards past essay lists"
      ]
    },
    {
      title: "Interactive Teaching Slides",
      subtitle: "Enhanced Visual Presentation Mode",
      description: "Launch classroom slides with high-density details. Every single lesson period features exactly 3 fully-fleshed slides with stable, high-fidelity historical imagery, teacher support, and narration.",
      icon: Presentation,
      color: "from-[#007fa3] to-[#005a70]",
      accentBg: "bg-[#e6f2f6] text-[#005a70]",
      illustration: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg/800px-Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg",
      details: [
        "High-quality stable Wikimedia Commons historical image placeholders",
        "Narrative voiceover scripts for video generating",
        "Interactive styled keypoints, visual cues, and teacher notes"
      ]
    },
    {
      title: "Vocab & Historical Glossary",
      subtitle: "Conquering A-Level Terminology",
      description: "Build command over sophisticated historical vocabulary. Review deep analytical flashcards and glossary tools that clarify terms from the Weimar Republic to modern civil rights movements.",
      icon: History,
      color: "from-emerald-600 to-emerald-800",
      accentBg: "bg-emerald-50 text-emerald-800",
      illustration: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Big_Book.jpg/800px-Big_Book.jpg",
      details: [
        "Historical concepts (e.g. Ebert-Groener, Spartacists, PLA)",
        "Spaced repetition active study flashcard games",
        "Quick search functions and definitions"
      ]
    },
    {
      title: "AI Agent Studio & Writing Tools",
      subtitle: "Advanced Grade-Raising Assistants",
      description: "Access customized essay scaffolding. Step inside the Agent Studio to create, edit, or customize learning resources, narration prompts, and exam boards guides.",
      icon: Sparkles,
      color: "from-purple-600 to-purple-800",
      accentBg: "bg-purple-50 text-purple-800",
      illustration: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Printing4_Walk_of_Ideas_Berlin.JPG/800px-Printing4_Walk_of_Ideas_Berlin.JPG",
      details: [
        "Interactive writing guides with custom modals",
        "AI Prompts Editor to customize resource creation",
        "Expert feedback based on genuine Edexcel grading rubrics"
      ]
    }
  ];

  if (!isOpen) {
    // Return a floating tour trigger button when tour is closed
    return (
      <button
        onClick={handleResetTour}
        className="fixed bottom-16 right-4 sm:right-6 z-40 bg-[#007fa3] text-white p-3 rounded-full shadow-lg hover:bg-[#005a70] transition-all group flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-wider border-2 border-white"
        title="Start Quick Tour"
      >
        <HelpCircle className="w-5 h-5" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out whitespace-nowrap">
          Quick Tour
        </span>
      </button>
    );
  }

  const step = steps[currentStep];
  const StepIcon = step.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-300">
      
      {/* Onboarding Dialog Container */}
      <div className="relative w-full max-w-4xl bg-[#FDFCFB] border-4 border-[#1A1A1A] shadow-[8px_8px_0_0_#1A1A1A] overflow-hidden flex flex-col md:flex-row h-auto max-h-[90vh] md:h-[550px] animate-in zoom-in-95 duration-300 ease-out">
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 p-1.5 bg-[#FDFCFB] hover:bg-gray-100 border-2 border-[#1A1A1A] transition-colors rounded-none"
          aria-label="Close Tour"
        >
          <X className="w-4 h-4 text-[#1A1A1A]" />
        </button>

        {/* Left/Top Section: Interactive visual placeholder */}
        <div className="w-full md:w-5/12 relative bg-gray-900 border-b-2 md:border-b-0 md:border-r-2 border-[#1A1A1A] shrink-0 h-48 md:h-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent z-10" />
          <img 
            src={step.illustration} 
            alt={step.title}
            className="w-full h-full object-cover grayscale opacity-95 transition-all duration-700 hover:scale-105"
          />
          <div className="absolute bottom-4 left-4 right-4 z-20 text-white">
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[9px] uppercase tracking-widest font-bold ${step.accentBg} rounded-none border border-[#1A1A1A] mb-2`}>
              <StepIcon className="w-3 h-3" /> Step {currentStep + 1} of {steps.length}
            </span>
            <p className="font-serif italic text-xs text-white/80 line-clamp-2">
              Edexcel A-Level History Digital Assistant
            </p>
          </div>
        </div>

        {/* Right/Bottom Section: Onboarding narrative content */}
        <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-between overflow-y-auto h-[350px] md:h-full bg-white">
          <div className="space-y-4">
            <div>
              <p className="font-sans text-[10px] uppercase font-bold tracking-[0.25em] text-[#007fa3]">
                {step.subtitle}
              </p>
              <h2 className="text-2xl md:text-3xl font-black font-sans uppercase tracking-tight text-[#1A1A1A] mt-1">
                {step.title}
              </h2>
            </div>

            <p className="text-sm font-serif leading-relaxed text-[#333]">
              {step.description}
            </p>

            <div className="pt-2 space-y-2">
              <p className="font-sans text-[9px] uppercase tracking-widest font-black text-gray-400">
                Key Features Included:
              </p>
              <div className="grid grid-cols-1 gap-2">
                {step.details.map((detail, index) => (
                  <div key={index} className="flex items-start gap-2 text-xs font-sans text-[#1A1A1A]">
                    <CheckCircle className="w-4 h-4 text-[#007fa3] shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Nav Controls Footer */}
          <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#1A1A1A] bg-white shrink-0">
            {/* Steps tracker dots */}
            <div className="flex gap-1.5">
              {steps.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentStep(idx)}
                  className={`h-2.5 transition-all duration-300 ${
                    idx === currentStep 
                      ? "w-6 bg-[#007fa3] border border-[#1A1A1A]" 
                      : "w-2.5 bg-gray-200 border border-transparent rounded-full hover:bg-gray-400"
                  }`}
                  aria-label={`Go to step ${idx + 1}`}
                />
              ))}
            </div>

            {/* Back & Next Actions */}
            <div className="flex gap-2 font-sans text-[10px] font-bold uppercase tracking-widest">
              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="inline-flex items-center gap-1 py-2 px-3 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-gray-50 transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Back
                </button>
              )}

              {currentStep < steps.length - 1 ? (
                <button
                  onClick={() => setCurrentStep(prev => prev + 1)}
                  className="inline-flex items-center gap-1 py-2 px-4 bg-[#007fa3] text-white hover:bg-[#005a70] border border-[#1A1A1A] transition-colors shadow-[2px_2px_0_0_#1A1A1A]"
                >
                  Next <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={handleClose}
                  className="inline-flex items-center gap-1 py-2 px-4 bg-[#C44D32] text-white hover:bg-[#A33B24] border border-[#1A1A1A] transition-colors shadow-[2px_2px_0_0_#1A1A1A]"
                >
                  Get Started <CheckCircle className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
