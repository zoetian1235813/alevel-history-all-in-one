import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, Share2, BrainCircuit, ZoomIn, ZoomOut, CheckCircle2, ChevronRight, X } from "lucide-react";

// --- Mock Data ---

const timelineEvents = [
  { id: 1, year: 1918, title: "November Revolution", details: "Kaiser Wilhelm II abdicates. Republic proclaimed. Ebert-Groener pact signals army support." },
  { id: 2, year: 1919, title: "Treaty of Versailles", details: "Germany signs under protest. Huge reparations, territorial losses, War Guilt Clause 231." },
  { id: 3, year: 1920, title: "Kapp Putsch", details: "Right-wing attempt to overthrow the government, defeated by a general strike." },
  { id: 4, year: 1923, title: "Hyperinflation & Ruhr Crisis", details: "French occupy Ruhr. Strike action leads to hyperinflation. Munich Putsch fails." },
  { id: 5, year: 1924, title: "Dawes Plan", details: "US loans stabilize German economy. Start of the 'Golden Years'." },
  { id: 6, year: 1929, title: "Wall Street Crash", details: "US calls in loans. German unemployment skyrockets. Polarization begins." },
  { id: 7, year: 1933, title: "Hitler becomes Chancellor", details: "Appointed by Hindenburg. Passing of Enabling Act. End of Weimar Republic." }
];

const conceptNodes = [
  { id: '1', label: 'Reparations', x: 50, y: 150 },
  { id: '2', label: 'Hyperinflation', x: 250, y: 150 },
  { id: '3', label: 'French Occupation of Ruhr', x: 150, y: 50 },
  { id: '4', label: 'Middle Class Ruin', x: 450, y: 150 },
  { id: '5', label: 'Rise of Extremism', x: 450, y: 250 }
];

const conceptEdges = [
  { source: '1', target: '3', label: 'Led to defaults' },
  { source: '3', target: '2', label: 'Passive Resistance + Printing Money' },
  { source: '2', target: '4', label: 'Savings wiped out' },
  { source: '4', target: '5', label: 'Loss of faith in democracy' }
];

const quizQuestions = [
  {
    question: "What electoral system did the Weimar Constitution use?",
    options: ["First Past The Post", "Proportional Representation", "Alternative Vote", "Electoral College"],
    correct: 1,
    explanation: "Proportional Representation (PR) ensured that parties gained seats in proportion to votes, allowing small extremist parties to enter the Reichstag."
  },
  {
    question: "Who signed the Locarno Treaties in 1925 for Germany?",
    options: ["Adolf Hitler", "Friedrich Ebert", "Gustav Stresemann", "Paul von Hindenburg"],
    correct: 2,
    explanation: "Gustav Stresemann signed the treaties, which guaranteed Germany's western borders and helped Germany enter the League of Nations."
  },
  {
    question: "Which article of the Weimar Constitution gave the President emergency decree powers?",
    options: ["Article 231", "Article 48", "Article 1", "Article 10"],
    correct: 1,
    explanation: "Article 48 allowed the President to rule by decree in emergencies, bypassing the Reichstag - a flaw ultimately exploited to end the democracy."
  }
];

// --- Components ---

function InteractiveTimeline() {
  const [selectedEvent, setSelectedEvent] = useState<typeof timelineEvents[0] | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="h-[500px] border border-[#1A1A1A] relative overflow-hidden bg-gray-50 flex items-center justify-center">
      <div className="absolute top-4 left-4 font-sans text-xs font-bold uppercase tracking-widest text-gray-500 flex gap-2">
        <span>Instruction:</span> Drag left/right to navigate • Click nodes for details
      </div>
      
      <div className="w-full overflow-hidden" ref={containerRef}>
        <motion.div 
          drag="x" 
          dragConstraints={containerRef}
          className="flex items-center gap-16 px-32 cursor-grab active:cursor-grabbing w-[1500px]"
        >
          {timelineEvents.map((evt) => (
            <div key={evt.id} className="relative flex flex-col items-center">
               <div className="absolute w-full h-1 bg-[#1A1A1A] top-1/2 -z-10 -translate-y-1/2" style={{ left: '50%', width: '100px' }} />
               
               <div className="mb-4 font-serif text-2xl font-black text-[#1A1A1A]">{evt.year}</div>
               
               <button
                 onClick={() => setSelectedEvent(evt)}
                 className="w-8 h-8 rounded-full bg-[#1A1A1A] border-4 border-white hover:bg-[#C44D32] transition-colors relative group"
               >
                 <div className="absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity font-sans text-xs font-bold bg-white px-2 py-1 border border-[#1A1A1A]">
                   {evt.title}
                 </div>
               </button>
            </div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedEvent && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white border-2 border-[#1A1A1A] p-6 max-w-md w-full shadow-2xl"
          >
            <button 
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-[#1A1A1A]"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#C44D32] mb-2">{selectedEvent.year}</div>
            <h3 className="font-serif text-xl font-bold mb-3 text-[#1A1A1A]">{selectedEvent.title}</h3>
            <p className="font-sans text-sm text-gray-700 leading-relaxed">{selectedEvent.details}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ConceptMap() {
  return (
    <div className="h-[500px] border border-[#1A1A1A] bg-[#FDFCFB] relative overflow-hidden">
      <div className="absolute top-4 left-4 font-sans text-xs font-bold uppercase tracking-widest text-gray-500 z-10 flex flex-col gap-2">
        <span>Instruction: Drag nodes to organize</span>
        <div className="flex gap-2 text-[10px]">
          <button className="px-2 py-1 border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition flex gap-1 items-center bg-white"><ZoomIn className="w-3 h-3"/> Zoom In</button>
          <button className="px-2 py-1 border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition flex gap-1 items-center bg-white"><ZoomOut className="w-3 h-3"/> Zoom Out</button>
        </div>
      </div>

      {/* SVG Canvas for lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {conceptEdges.map((edge, i) => {
          const source = conceptNodes.find(n => n.id === edge.source);
          const target = conceptNodes.find(n => n.id === edge.target);
          if (!source || !target) return null;
          
          return (
            <g key={i}>
              <line 
                x1={source.x + 60} y1={source.y + 20} 
                x2={target.x + 60} y2={target.y + 20} 
                stroke="#1A1A1A" strokeWidth="2" strokeDasharray="4 4"
              />
              {/* Midpoint Label (Simplified) */}
              <text 
                x={(source.x + target.x) / 2 + 60} 
                y={(source.y + target.y) / 2 + 10} 
                fontSize="10" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle" fill="#C44D32"
                className="bg-white pointer-events-none"
              >
                {edge.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Draggable Nodes */}
      {conceptNodes.map((node) => (
        <motion.div
           key={node.id}
           drag
           dragMomentum={false}
           initial={{ x: node.x, y: node.y }}
           className="absolute px-4 py-2 bg-white border-2 border-[#1A1A1A] font-sans font-bold text-xs uppercase cursor-grab active:cursor-grabbing text-center max-w-[120px] shadow-[4px_4px_0_0_#1A1A1A]"
        >
          {node.label}
        </motion.div>
      ))}
    </div>
  );
}

function QuizMinigame() {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const q = quizQuestions[currentQIndex];

  const handleSelect = (idx: number) => {
    if (showExplanation) return;
    setSelectedOption(idx);
    setShowExplanation(true);
  };

  const handleNext = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    if (currentQIndex < quizQuestions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      setCurrentQIndex(0); // loop for now
    }
  };

  return (
    <div className="border border-[#1A1A1A] p-8 lg:p-12 bg-white">
      <div className="flex justify-between items-center mb-8 border-b border-gray-200 pb-4">
        <h3 className="font-sans font-bold uppercase tracking-widest text-[#1A1A1A] flex items-center gap-2">
          <BrainCircuit className="w-5 h-5 text-[#C44D32]" /> Knowledge Check
        </h3>
        <span className="font-sans text-xs font-bold text-gray-500">
          Question {currentQIndex + 1} of {quizQuestions.length}
        </span>
      </div>

      <div className="mb-8 font-serif text-2xl font-bold leading-snug text-[#1A1A1A]">
        {q.question}
      </div>

      <div className="space-y-3">
        {q.options.map((opt, idx) => {
          let stateClass = "border-gray-200 hover:border-[#1A1A1A] hover:bg-gray-50";
          if (showExplanation) {
            if (idx === q.correct) stateClass = "border-green-600 bg-green-50 text-green-900";
            else if (idx === selectedOption) stateClass = "border-red-600 bg-red-50 text-red-900";
            else stateClass = "border-gray-100 opacity-50";
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              className={`w-full text-left p-4 border-2 font-sans text-sm font-medium transition-all flex justify-between items-center ${stateClass}`}
            >
              <span>{opt}</span>
              {showExplanation && idx === q.correct && <CheckCircle2 className="w-5 h-5 text-green-600" />}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {showExplanation && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-6 p-6 bg-[#FDFCFB] border-l-4 border-[#C44D32]"
          >
            <div className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#C44D32] mb-1">Explanation</div>
            <p className="font-sans text-sm leading-relaxed text-gray-800">{q.explanation}</p>
            
            <button 
              onClick={handleNext}
              className="mt-6 px-6 py-2 bg-[#1A1A1A] text-white font-sans text-xs font-bold uppercase tracking-widest hover:bg-[#C44D32] transition inline-flex items-center gap-2"
            >
              {currentQIndex < quizQuestions.length - 1 ? 'Next Question' : 'Restart Quiz'} <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Tools() {
  const [activeTab, setActiveTab] = useState<'timeline' | 'concept' | 'quiz'>('timeline');

  return (
    <div className="h-full flex flex-col items-center py-10 px-6 lg:px-12 bg-white overflow-y-auto">
      
      <div className="max-w-5xl w-full">
        <div className="mb-10 text-center">
          <h1 className="text-[clamp(2.5rem,5vw,60px)] leading-[1] font-black tracking-tighter uppercase text-[#1A1A1A]">
            Interactive <span className="italic text-[#C44D32]">Tools</span>
          </h1>
          <p className="mt-4 font-sans text-base text-gray-600 max-w-2xl mx-auto">
            Deepen your historical understanding through spatial, chronological, and active-recall learning modules.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <button 
            onClick={() => setActiveTab('timeline')}
            className={`px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest flex items-center gap-2 border-2 transition-all ${
              activeTab === 'timeline' ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-transparent text-[#1A1A1A] border-[#1A1A1A] hover:bg-gray-100'
            }`}
          >
            <Clock className="w-4 h-4" /> Interactive Timeline
          </button>
          <button 
            onClick={() => setActiveTab('concept')}
            className={`px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest flex items-center gap-2 border-2 transition-all ${
              activeTab === 'concept' ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-transparent text-[#1A1A1A] border-[#1A1A1A] hover:bg-gray-100'
            }`}
          >
            <Share2 className="w-4 h-4" /> Concept Map
          </button>
          <button 
            onClick={() => setActiveTab('quiz')}
            className={`px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest flex items-center gap-2 border-2 transition-all ${
              activeTab === 'quiz' ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-transparent text-[#1A1A1A] border-[#1A1A1A] hover:bg-gray-100'
            }`}
          >
            <BrainCircuit className="w-4 h-4" /> Mini-Quiz
          </button>
        </div>

        {/* Content Area */}
        <div className="w-full">
          {activeTab === 'timeline' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#1A1A1A]">Weimar Crisis (1918-1933) Chronology</h2>
              <InteractiveTimeline />
            </motion.div>
          )}

          {activeTab === 'concept' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#1A1A1A]">Cause and Effect: The Ruhr Crisis</h2>
              <ConceptMap />
            </motion.div>
          )}

          {activeTab === 'quiz' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#1A1A1A]">Quick Recall: Germany Topic</h2>
              <QuizMinigame />
            </motion.div>
          )}
        </div>

      </div>
    </div>
  );
}
