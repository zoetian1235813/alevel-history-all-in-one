import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Lock, Crown, Play, X, ArrowRight, Lightbulb, CheckCircle2, FileText, Download } from 'lucide-react';
import { exportElementToPDF } from "../lib/pdf";

type LevelStatus = 'completed' | 'active' | 'locked';

interface Level {
  id: number;
  year: string;
  paper: string;
  topic: string;
  question: string;
  status: LevelStatus;
  hints: string[];
}

const levels: Level[] = [
  {
    id: 1,
    year: '2018',
    paper: 'Paper 1: Germany',
    topic: 'Weimar Republic Crisis',
    question: 'How far do you agree that the economic crisis of 1923 was the main reason for the instability of the Weimar Republic in the years 1919-23?',
    status: 'completed',
    hints: ['Consider hyperinflation and the Ruhr crisis.', 'Evaluate other factors like the legacy of Versailles and political extremism (Kapp/Munich putsch).']
  },
  {
    id: 2,
    year: '2018',
    paper: 'Paper 2: Mao\'s China',
    topic: 'Great Leap Forward',
    question: 'How significant was the Great Leap Forward in transforming Chinese society in the years 1958–62?',
    status: 'completed',
    hints: ['Discuss the establishment of communes.', 'Analyze the impact of backyard furnaces and the resulting Great Famine.']
  },
  {
    id: 3,
    year: '2019',
    paper: 'Paper 1: Germany',
    topic: 'Nazi Consolidation of Power',
    question: 'How far do you agree that the use of terror was the main reason why the Nazi Party was able to consolidate its power in 1933-34?',
    status: 'active',
    hints: ['Look at the Gestapo, SS, and concentration camps (Dachau).', 'Compare with legal methods (Enabling Act) and propaganda.']
  },
  {
    id: 4,
    year: '2019',
    paper: 'Paper 2: Mao\'s China',
    topic: 'Cultural Revolution',
    question: 'How far do you agree that Mao launched the Cultural Revolution primarily to remove his political rivals?',
    status: 'locked',
    hints: ['Mao feared losing control to pragmatists (Liu Shaoqi, Deng Xiaoping).', 'Also consider ideological motives like preventing "revisionism" and mobilizing the youth (Red Guards).']
  },
  {
    id: 5,
    year: '2020',
    paper: 'Paper 1: Germany',
    topic: 'The Second Reich',
    question: 'To what extent was the Second Reich a genuine democracy in the years 1871-1914?',
    status: 'locked',
    hints: ['Universal male suffrage for the Reichstag.', 'But the Kaiser maintained vast powers over the military and appointing the Chancellor.']
  },
  {
    id: 6,
    year: '2020',
    paper: 'Paper 2: Mao\'s China',
    topic: 'Social Changes',
    question: 'How successful was the CCP in improving the status of women in China in the years 1949–76?',
    status: 'locked',
    hints: ['The 1950 Marriage Law gave massive legal rights.', 'Contrast with the double burden of labor on communes and lack of women in top party roles.']
  }
];

export default function Journey() {
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [lessonActive, setLessonActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  // Lesson UI state
  const handleStartLesson = (level: Level) => {
    setSelectedLevel(level);
    setLessonActive(true);
    setCurrentStep(0);
  };

  const closeLesson = () => {
    setLessonActive(false);
    setTimeout(() => {
      setSelectedLevel(null);
    }, 300);
  };

  return (
    <div className="h-full bg-white flex flex-col items-center overflow-x-hidden overflow-y-auto w-full font-sans pb-32">
      <div className="max-w-2xl w-full pt-12 px-6">
        <div className="mb-12 text-center">
          <h1 className="text-[clamp(2rem,4vw,40px)] leading-[1] font-black tracking-tight uppercase text-[#1A1A1A] font-serif">
            Past Paper <span className="italic text-[#C44D32]">Quest</span>
          </h1>
          <p className="mt-3 text-sm text-gray-500 font-bold uppercase tracking-widest">
            Conquer the A-Level syllabus one paper at a time
          </p>
        </div>

        <div className="relative py-10 flex flex-col items-center">
          {/* Connecting Line */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-4 bg-[#F4F1EE] rounded-full z-0" />
          
          {levels.map((level, i) => {
            const isLeft = i % 2 === 0;
            const alignmentClass = isLeft ? 'mr-auto pr-[50%]' : 'ml-auto pl-[50%]';
            const offsetWidth = Math.abs(Math.sin(i * 0.5)) * 60; // Create a wavy path effect horizontally

            let bgClass = "bg-[#F4F1EE] text-gray-400";
            let shadowClass = "shadow-[0_6px_0_0_#E5E0D8]";
            let Icon = Lock;

            if (level.status === 'completed') {
              bgClass = "bg-[#1A1A1A] text-[#F3C21E]"; // Yellow/Gold icon on Black
              shadowClass = "shadow-[0_8px_0_0_#000000]";
              Icon = Crown;
            } else if (level.status === 'active') {
              bgClass = "bg-[#C44D32] text-white";
              shadowClass = "shadow-[0_8px_0_0_#8A3521]";
              Icon = Star;
            }

            return (
              <div 
                key={level.id} 
                className={`relative w-full flex mb-12 z-10 ${alignmentClass}`}
                style={{
                  transform: `translateX(${isLeft ? offsetWidth : -offsetWidth}px)`
                }}
              >
                <div className={`relative flex flex-col items-center w-24 h-24 mx-auto cursor-pointer group ${level.status === 'locked' ? 'opacity-80 cursor-not-allowed' : 'hover:-translate-y-2'} transition-all duration-300`}
                     onClick={() => level.status !== 'locked' && setSelectedLevel(level)}
                >
                  {/* Floating active label */}
                  {level.status === 'active' && (
                    <motion.div 
                      initial={{ y: 5, opacity: 0 }}
                      animate={{ y: -10, opacity: 1 }}
                      transition={{ repeat: Infinity, repeatType: "reverse", duration: 1 }}
                      className="absolute -top-6 bg-white px-3 py-1.5 rounded-xl border-2 border-[#C44D32] text-[#C44D32] text-[10px] font-black uppercase whitespace-nowrap tracking-widest shadow-sm"
                    >
                      Start
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 border-t-8 border-x-8 border-x-transparent border-t-[#C44D32] w-0 h-0" />
                    </motion.div>
                  )}
                  
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center border-4 ${level.status === 'active' ? 'border-white' : 'border-transparent'} ${bgClass} ${shadowClass} transition-transform`}>
                    <Icon className="w-8 h-8" fill="currentColor" />
                  </div>
                  
                  {(level.status === 'completed' || level.status === 'active') && (
                    <div className="mt-6 text-center">
                      <div className="font-black text-xs text-[#1A1A1A] uppercase">{level.year}</div>
                      <div className="text-[10px] text-gray-500 font-bold uppercase w-32 tracking-wider mt-1 leading-tight">{level.topic}</div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Slide-Up Lesson Introduction Modal */}
      <AnimatePresence>
        {selectedLevel && !lessonActive && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:p-6"
            onClick={() => setSelectedLevel(null)}
          >
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              id={`level-modal-${selectedLevel.id}`}
              className="w-full max-w-lg bg-white rounded-3xl p-8 shadow-2xl relative"
              onClick={e => e.stopPropagation()}
            >
               <button 
                className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 transition-colors"
                onClick={() => setSelectedLevel(null)}
               >
                 <X className="w-4 h-4" />
               </button>

               <div className="mb-2 text-[#C44D32] font-black uppercase tracking-widest text-xs flex items-center gap-2">
                 {selectedLevel.paper}
               </div>

               <h2 className="text-2xl font-serif font-black text-[#1A1A1A] leading-tight mb-4">
                 {selectedLevel.topic}
               </h2>

               <div className="bg-[#FDF8F6] border-2 border-[#C44D32] rounded-xl p-5 mb-6">
                 <p className="font-serif text-lg font-medium text-[#8A3521]">
                   "{selectedLevel.question}"
                 </p>
               </div>

               <div className="flex gap-4 mb-8">
                 <button 
                  onClick={() => exportElementToPDF(`level-modal-${selectedLevel.id}`, 'Past_Exam_Paper')}
                  className="flex-1 bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] rounded-xl py-3 font-black text-xs uppercase tracking-widest hover:bg-gray-50 active:scale-95 transition-all flex justify-center items-center gap-2"
                 >
                   <FileText className="w-4 h-4" /> Exam Paper
                 </button>
                 <button 
                  onClick={() => exportElementToPDF(`level-modal-${selectedLevel.id}`, 'Mark_Scheme')}
                  className="flex-1 bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] rounded-xl py-3 font-black text-xs uppercase tracking-widest hover:bg-gray-50 active:scale-95 transition-all flex justify-center items-center gap-2"
                 >
                   <CheckCircle2 className="w-4 h-4" /> Mark Scheme
                 </button>
               </div>

               <button 
                 onClick={() => handleStartLesson(selectedLevel)}
                 className="w-full bg-[#1A1A1A] text-white rounded-2xl py-4 font-black uppercase tracking-widest hover:bg-[#333] active:scale-95 transition-all shadow-[0_6px_0_0_#999]"
               >
                 Tackle Question
               </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Screen Lesson UI */}
      <AnimatePresence>
        {lessonActive && selectedLevel && (
           <motion.div 
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100, transition: { duration: 0.2 } }}
              className="fixed inset-0 z-[100] bg-white flex flex-col"
           >
              {/* Header */}
              <div className="h-16 flex items-center justify-between px-6 border-b-2 border-gray-100 shrink-0">
                <button onClick={closeLesson} className="text-gray-400 hover:text-[#1A1A1A] transition-colors">
                  <X className="w-6 h-6" />
                </button>
                <div className="flex-1 px-8">
                  <div className="h-4 bg-gray-100 rounded-full w-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentStep + 1) / 3) * 100}%` }}
                      className="h-full bg-[#C44D32] rounded-full transition-all duration-500 ease-out"
                    />
                  </div>
                </div>
                <div className="w-6" /> {/* Balance spacer */}
              </div>

              {/* Lesson Content */}
              <div className="flex-1 overflow-y-auto flex flex-col items-center justify-center p-6">
                <div className="max-w-2xl w-full">
                   
                   {currentStep === 0 && (
                     <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                       <h2 className="text-3xl font-black font-serif text-[#1A1A1A]">Read the question carefully</h2>
                       <div className="bg-white border-2 border-[#1A1A1A] rounded-2xl p-6 shadow-[8px_8px_0_0_#1A1A1A]">
                         <p className="font-serif text-xl leading-relaxed text-[#1A1A1A]">
                           {selectedLevel.question}
                         </p>
                       </div>
                       <div className="space-y-4">
                         <h3 className="font-black uppercase tracking-widest text-[#1A1A1A] text-sm flex items-center gap-2">
                           <Lightbulb className="w-5 h-5 text-[#EAB308]" /> Key Instructions
                         </h3>
                         <ul className="space-y-3 font-sans text-base text-gray-700">
                           <li className="flex gap-3"><div className="w-2 h-2 mt-2 rounded-full bg-[#C44D32]" />Identify the command word (e.g. "How far do you agree").</li>
                           <li className="flex gap-3"><div className="w-2 h-2 mt-2 rounded-full bg-[#C44D32]" />Determine the time period specifically asked for.</li>
                           <li className="flex gap-3"><div className="w-2 h-2 mt-2 rounded-full bg-[#C44D32]" />Think of at least 3 distinct themes/factors to argue.</li>
                         </ul>
                       </div>
                     </motion.div>
                   )}

                   {currentStep === 1 && (
                     <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                        <h2 className="text-3xl font-black font-serif text-[#1A1A1A]">Brainstorm your factors</h2>
                        <p className="text-gray-600 font-sans text-base">Jot down 3 main points for your essay plan.</p>
                        
                        <div className="space-y-4">
                          {[1,2,3].map((num) => (
                            <div key={num} className="relative">
                              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-[#1A1A1A]">{num}.</span>
                              <input 
                                type="text"
                                placeholder={`Factor ${num} (e.g., Economic causes)`}
                                className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-[#1A1A1A] focus:bg-white transition-colors font-sans text-[#1A1A1A]"
                              />
                            </div>
                          ))}
                        </div>

                        <div className="bg-[#FFFBEB] p-4 rounded-xl border border-[#FDE68A] flex items-start gap-4">
                           <Lightbulb className="w-6 h-6 text-[#EAB308] shrink-0 mt-1" />
                           <div className="text-sm text-[#92400E] font-medium leading-relaxed">
                             <span className="font-bold underline block mb-1">Hints to consider:</span>
                             <ul className="list-disc pl-4 space-y-1">
                               {selectedLevel.hints.map((hint, i) => (
                                 <li key={i}>{hint}</li>
                               ))}
                             </ul>
                           </div>
                        </div>
                     </motion.div>
                   )}

                   {currentStep === 2 && (
                     <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 flex flex-col items-center text-center">
                        <div className="w-24 h-24 rounded-full bg-[#22C55E] flex items-center justify-center shadow-[0_8px_0_0_#166534] mb-4 text-white">
                          <CheckCircle2 className="w-12 h-12" />
                        </div>
                        <h2 className="text-3xl font-black font-serif text-[#1A1A1A]">Great start!</h2>
                        <p className="text-gray-600 font-sans text-base max-w-sm">
                          You've analyzed the question and brainstormed your factors. You're ready to write a structured, convincing essay.
                        </p>
                        <div className="w-full bg-gray-50 p-6 rounded-2xl border-2 border-dashed border-gray-300">
                           <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">
                             Unlock Model Answer in full version
                           </p>
                        </div>
                     </motion.div>
                   )}

                </div>
              </div>

              {/* Footer Fixed Action Area */}
              <div className="border-t-2 border-gray-100 p-6 shrink-0 bg-white">
                 <div className="max-w-2xl mx-auto flex justify-between items-center">
                    {currentStep > 0 ? (
                      <button 
                         onClick={() => setCurrentStep(prev => prev - 1)}
                         className="font-black uppercase tracking-widest text-[#1A1A1A] hover:bg-gray-100 px-6 py-4 rounded-2xl transition-colors"
                      >
                        Back
                      </button>
                    ) : <div />}

                    {currentStep < 2 ? (
                      <button 
                         onClick={() => setCurrentStep(prev => prev + 1)}
                         className="bg-[#C44D32] hover:bg-[#A33C25] text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest shadow-[0_6px_0_0_#8A3521] active:translate-y-1 active:shadow-[0_2px_0_0_#8A3521] transition-all flex items-center gap-2"
                      >
                        Continue
                      </button>
                    ) : (
                      <button 
                         onClick={closeLesson}
                         className="bg-[#1A1A1A] hover:bg-[#333] text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest shadow-[0_6px_0_0_#000] active:translate-y-1 active:shadow-[0_2px_0_0_#000] transition-all flex items-center gap-2"
                      >
                        Finish Lesson
                      </button>
                    )}
                 </div>
              </div>
           </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
