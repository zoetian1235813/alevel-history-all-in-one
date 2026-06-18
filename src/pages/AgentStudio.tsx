import { useState, useEffect } from "react";
import { Play, Loader2, CheckCircle2, ChevronRight, FileText, LayoutTemplate, Search, Film, Video, Upload, Tv } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import SlideVideo from "../components/SlideVideo";

type StageId = 'curriculum' | 'narrative' | 'storyboard' | 'research' | 'motion' | 'remotion' | 'render' | 'publishing';

interface AgentEvent {
  type: string;
  stage?: StageId;
  name?: string;
  message?: string;
  data?: any;
}

const STAGES = [
  { id: 'curriculum', name: 'Curriculum Agent', icon: FileText },
  { id: 'narrative', name: 'Narrative Agent', icon: FileText },
  { id: 'storyboard', name: 'Storyboard Agent', icon: LayoutTemplate },
  { id: 'research', name: 'Research Agent', icon: Search },
  { id: 'motion', name: 'Motion Agent', icon: Film },
  { id: 'remotion', name: 'Remotion Agent', icon: Tv },
  { id: 'render', name: 'Render Agent', icon: Video },
  { id: 'publishing', name: 'Publishing Agent', icon: Upload }
];

export default function AgentStudio() {
  const [inputVal, setInputVal] = useState("<h1>Cold War</h1>\n<p>Explain causes, comparisons, and the Berlin Wall.</p>");
  const [status, setStatus] = useState<"idle" | "running" | "completed" | "failed">("idle");
  const [logs, setLogs] = useState<string[]>([]);
  const [activeStage, setActiveStage] = useState<StageId | null>(null);
  const [completedStages, setCompletedStages] = useState<Set<StageId>>(new Set());
  const [stageData, setStageData] = useState<Partial<Record<StageId, any>>>({});

  const startPipeline = async () => {
    if (!inputVal.trim()) return;
    setStatus("running");
    setLogs([]);
    setCompletedStages(new Set());
    setStageData({});
    setActiveStage(null);

    try {
      await fetch("/api/agents/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ curriculumText: inputVal })
      });
    } catch (err) {
      console.error(err);
      setStatus("failed");
    }
  };

  useEffect(() => {
    const sseInfo = new EventSource("/api/agents/events");

    sseInfo.onmessage = (event) => {
      const data: AgentEvent = JSON.parse(event.data);
      
      if (data.type === 'log') {
        setLogs(prev => [...prev, data.message!]);
      } else if (data.type === 'stage_start') {
        setActiveStage(data.stage!);
      } else if (data.type === 'stage_complete') {
        setCompletedStages(prev => new Set(prev).add(data.stage!));
        if (data.stage === 'publishing') {
          setActiveStage(null);
        }
      } else if (data.type === 'data') {
        setStageData(prev => ({ ...prev, [data.stage!]: data.data }));
      } else if (data.type === 'complete') {
        setStatus("completed");
        setLogs(prev => [...prev, data.message!]);
      } else if (data.type === 'error') {
        setStatus("failed");
        setLogs(prev => [...prev, data.message!]);
      }
    };

    return () => {
      sseInfo.close();
    };
  }, []);

  return (
    <div className="flex w-full h-full bg-[#111111] text-gray-200 p-6 gap-6 font-sans">
      
      {/* Left Column: Input and Logs */}
      <div className="w-1/3 flex flex-col gap-6 h-full border-r border-[#333] pr-6">
        <div>
          <h1 className="text-2xl font-black text-white mb-2 font-serif">A.I. Video Factory</h1>
          <p className="text-gray-400 text-sm mb-6 leading-relaxed">
            Autonomous Pipeline: Watch Folder → Curriulum → Narrative → Storyboard → Render
          </p>

          <label className="block text-xs font-bold uppercase tracking-widest text-[#C44D32] mb-3">
            Input PPT / Markdown Syllabus
          </label>
          <textarea 
            className="w-full h-48 bg-[#1A1A1A] border border-[#333] p-4 text-sm font-mono text-gray-300 focus:outline-none focus:border-[#C44D32] transition-colors resize-none rounded-md"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            disabled={status === 'running'}
          />

          <button 
            onClick={startPipeline}
            disabled={status === 'running'}
            className="w-full mt-4 bg-[#C44D32] text-white font-bold uppercase tracking-widest text-xs py-4 flex items-center justify-center gap-2 hover:bg-[#A33B26] transition-colors rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'running' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            {status === 'running' ? 'Pipeline Active...' : 'Trigger Full Pipeline'}
          </button>
        </div>

        <div className="flex-1 flex flex-col min-h-0">
          <div className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-3 flex items-center justify-between">
            <span>Terminal Logs</span>
            {status === 'running' && <span className="text-[#C44D32] animate-pulse flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#C44D32]"></div>LIVE</span>}
          </div>
          <div className="flex-1 overflow-auto bg-[#0a0a0a] border border-[#333] p-4 font-mono text-[11px] text-gray-400 rounded-md">
            {logs.map((L, i) => (
              <div key={i} className="mb-2">
                <span className="opacity-50 select-none mr-2">{'>'}</span>{L}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Multi-Agent Orchestration Visualizer */}
      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-8 border-b border-[#333] pb-4">
          Agent Event-Driven Execution
        </h2>
        
        {status === "completed" && stageData?.narrative?.script && stageData?.research?.assetUrl && (
          <div className="mb-12">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#C44D32] mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Final Output Generated
            </h3>
            <SlideVideo 
              slideData={{
                title: (stageData as any).draft?.theme || "Generated Slide",
                narrationScript: stageData.narrative.script,
                points: (stageData as any).draft?.bullets || [],
                imagePlaceholder: stageData.research.assetUrl
              }}
            />
          </div>
        )}

        <div className="flex flex-col gap-8 max-w-3xl">
          {STAGES.map((stage, idx) => {
            const isCompleted = completedStages.has(stage.id as StageId);
            const isActive = activeStage === stage.id;
            const isPending = !isCompleted && !isActive;
            const data = stageData[stage.id as StageId];
            const Icon = stage.icon;

            return (
              <div key={stage.id} className={`flex gap-6 ${isPending && status === 'running' ? 'opacity-30' : 'opacity-100'} transition-opacity duration-500`}>
                <div className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                    isActive ? 'border-[#C44D32] bg-[#A33B26]/20' : 
                    isCompleted ? 'border-green-600 bg-green-900/20' : 
                    'border-[#333] bg-[#1a1a1a]'
                  }`}>
                    {isActive ? <Loader2 className="w-5 h-5 text-[#C44D32] animate-spin" /> :
                     isCompleted ? <CheckCircle2 className="w-5 h-5 text-green-500" /> :
                     <Icon className="w-5 h-5 text-gray-500" />}
                  </div>
                  {idx !== STAGES.length - 1 && (
                    <div className={`w-[2px] h-full my-2 ${isCompleted ? 'bg-green-800' : 'bg-[#333]'}`}></div>
                  )}
                </div>

                <div className="flex-1 pb-6 mt-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className={`font-bold ${isActive ? 'text-[#C44D32]' : isCompleted ? 'text-green-500' : 'text-gray-400'}`}>
                      {stage.name}
                    </h3>
                    <span className="text-[9px] uppercase tracking-widest opacity-40 px-2 border border-gray-600 rounded bg-[#1A1A1A]">Level 3 Auth</span>
                  </div>
                  
                  <AnimatePresence>
                    {isActive && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="text-xs text-gray-400 mb-4"
                      >
                        Generating payload...
                      </motion.div>
                    )}
                    
                    {data && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-[#1a1a1a] border border-[#333] rounded-md p-4 text-[12px] font-mono text-gray-300 shadow-xl"
                      >
                        <pre className="whitespace-pre-wrap">{JSON.stringify(data, null, 2)}</pre>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
