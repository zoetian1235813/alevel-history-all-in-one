import { useState, ReactNode } from 'react';
import { motion } from 'motion/react';
import { X, CheckCircle, Lightbulb, ChevronRight, BookOpen, PartyPopper, Download } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playSuccessSound, playCelebrateSound } from '../lib/audio';
import { exportElementToPDF } from '../lib/pdf';

export type WritingStep = {
  title: string;
  instruction: ReactNode;
  hint: ReactNode;
  template?: string;
  modelAnswer?: string;
};

interface WritingGuideModalProps {
  question: string;
  steps: WritingStep[];
  onClose: () => void;
}

export default function WritingGuideModal({ question, steps, onClose }: WritingGuideModalProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [content, setContent] = useState<Record<number, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [showModelAnswer, setShowModelAnswer] = useState(false);

  const handleNext = () => {
    setShowModelAnswer(false);
    if (activeStep < steps.length - 1) {
      playSuccessSound();
      setActiveStep(activeStep + 1);
      setShowHint(false);
    } else {
      playCelebrateSound();
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
      });
      setIsCompleted(true);
    }
  };

  const currentStepData = steps[activeStep];

  const handleButtonClick = () => {
    if (currentStepData.modelAnswer && !showModelAnswer) {
      playSuccessSound();
      setShowModelAnswer(true);
    } else {
      handleNext();
    }
  };

  const getButtonText = () => {
    if (isCompleted) {
      return <>Completed <CheckCircle className="w-4 h-4" /></>;
    }
    
    const hasModel = !!currentStepData.modelAnswer;
    const isLast = activeStep === steps.length - 1;
    
    if (hasModel) {
      if (showModelAnswer) {
        return isLast ? (
          <>Complete Essay <PartyPopper className="w-4 h-4" /></>
        ) : (
          <>Next Step <ChevronRight className="w-4 h-4" /></>
        );
      } else {
        return <>Submit & Reveal Answer <ChevronRight className="w-4 h-4" /></>;
      }
    } else {
      return isLast ? (
        <>Complete Essay <PartyPopper className="w-4 h-4" /></>
      ) : (
        <>Next Step <ChevronRight className="w-4 h-4" /></>
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        id="writing-guide-modal"
        className="w-full max-w-4xl bg-white border-2 border-[#1A1A1A] shadow-[12px_12px_0_0_#1A1A1A] flex flex-col max-h-[90vh]"
      >
        <div className="flex justify-between items-start p-6 border-b-2 border-[#1A1A1A] bg-[#F4F1EE]">
          <div className="pr-12">
            <div className="font-sans text-[10px] font-black tracking-widest uppercase text-[#C44D32] mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> Writing Guide
            </div>
            <h2 className="font-serif text-2xl font-bold leading-tight">"{question}"</h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
               onClick={() => exportElementToPDF('writing-guide-modal', 'Writing_Guide')}
               className="p-2 hover:bg-gray-200 transition-colors title='Export to PDF'"
            >
              <Download className="w-5 h-5 text-[#C44D32]" />
            </button>
            <button onClick={onClose} className="p-2 hover:bg-gray-200 transition-colors">
              <X className="w-6 h-6 text-[#1A1A1A]" />
            </button>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
          {/* Sidebar Steps */}
          <div className="w-full md:w-1/3 border-b-2 md:border-b-0 md:border-r-2 border-[#1A1A1A] bg-gray-50 flex flex-col overflow-y-auto">
            {steps.map((step, idx) => {
              const isActive = idx === activeStep;
              const isCompleted = idx < activeStep;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveStep(idx);
                    setShowHint(false);
                    setShowModelAnswer(false);
                  }}
                  className={`w-full text-left p-4 border-b border-gray-200 transition-colors flex items-start gap-3 ${
                    isActive ? "bg-white border-l-4 border-l-[#C44D32]" : "hover:bg-gray-100"
                  }`}
                >
                  <div className="mt-1 shrink-0">
                    {isCompleted ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center font-sans text-[10px] font-bold ${
                        isActive ? "border-[#C44D32] text-[#C44D32]" : "border-gray-400 text-gray-400"
                      }`}>
                        {idx + 1}
                      </div>
                    )}
                  </div>
                  <span className={`font-sans text-sm font-bold ${isActive ? "text-[#1A1A1A]" : "text-gray-500"}`}>
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col p-6 overflow-y-auto bg-white relative">
            {isCompleted && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-0 left-0 w-full bg-green-100 border-b-4 border-green-500 p-4 z-10 flex items-center justify-center gap-3 text-green-900 font-sans shadow-lg"
              >
                <PartyPopper className="w-5 h-5 text-green-600" />
                <strong>Excellent work!</strong> You have successfully constructed all sections of your essay. You may now review and copy your text above.
              </motion.div>
            )}

            <div className={`mb-6 ${isCompleted ? 'pt-16' : ''}`}>
              <h3 className="font-serif text-xl font-bold mb-4">{currentStepData.title}</h3>
              <div className="font-sans text-sm text-gray-700 leading-relaxed bg-[#FDF8F6] p-4 border border-[#C44D32]">
                <strong>Instruction:</strong> {currentStepData.instruction}
              </div>
            </div>

            {showModelAnswer && currentStepData.modelAnswer ? (
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[200px]">
                {/* Student Draft */}
                <div className="flex flex-col h-full">
                  <div className="font-sans text-xs font-black uppercase tracking-wider text-gray-500 mb-2">
                    Your Draft
                  </div>
                  <div className="flex-1 p-4 border-2 border-[#1A1A1A] bg-gray-50 font-serif text-base text-gray-800 rounded-sm overflow-y-auto whitespace-pre-wrap shadow-[4px_4px_0_0_#EEEEEE]">
                    {content[activeStep] || <span className="italic text-gray-400">No draft written for this step.</span>}
                  </div>
                </div>
                {/* Model Answer */}
                <div className="flex flex-col h-full">
                  <div className="font-sans text-xs font-black uppercase tracking-wider text-[#007fa3] mb-2 flex items-center gap-1">
                    <CheckCircle className="w-4 h-4 text-[#007fa3]" /> Model Answer
                  </div>
                  <div className="flex-1 p-4 border-2 border-[#007fa3] bg-[#e6f2f6] font-serif text-base text-[#005a70] rounded-sm overflow-y-auto whitespace-pre-wrap shadow-[4px_4px_0_0_#EEEEEE] select-text">
                    {currentStepData.modelAnswer}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col min-h-[200px]">
                <textarea 
                  value={content[activeStep] || ''}
                  onChange={(e) => setContent({...content, [activeStep]: e.target.value})}
                  placeholder="Write your draft for this section here..."
                  className="flex-1 w-full border-2 border-[#1A1A1A] p-4 font-serif text-base resize-none focus:outline-none focus:ring-2 focus:ring-[#C44D32] transition-shadow shadow-[4px_4px_0_0_#EEEEEE]"
                />
              </div>
            )}

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                {!showModelAnswer && (
                  <>
                    <button 
                      onClick={() => setShowHint(!showHint)}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-yellow-50 text-yellow-800 border border-yellow-300 font-sans text-xs font-bold uppercase tracking-widest hover:bg-yellow-100 transition-colors"
                    >
                      <Lightbulb className="w-4 h-4" /> {showHint ? "Hide Hint" : "Need a Hint?"}
                    </button>

                    {currentStepData.template && (
                      <button 
                        onClick={() => {
                          if (!content[activeStep]) {
                            setContent({...content, [activeStep]: currentStepData.template!});
                          } else {
                            setContent({...content, [activeStep]: content[activeStep] + '\n\n' + currentStepData.template!});
                          }
                        }}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-edexcel-light text-edexcel-dark border border-edexcel font-sans text-xs font-bold uppercase tracking-widest hover:opacity-80 transition-opacity"
                      >
                        <BookOpen className="w-4 h-4" /> Insert Framework
                      </button>
                    )}
                  </>
                )}
              </div>
              
              <button
                onClick={handleButtonClick}
                disabled={isCompleted}
                className="w-full sm:w-auto bg-[#1A1A1A] text-white px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest hover:bg-[#C44D32] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 animate-none"
              >
                {getButtonText()}
              </button>
            </div>

            {/* Hint Dropdown */}
            {showHint && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-4 bg-yellow-100 border-l-4 border-yellow-500 font-sans text-sm text-yellow-900"
              >
                <strong>Examiner Hint:</strong> {currentStepData.hint}
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
