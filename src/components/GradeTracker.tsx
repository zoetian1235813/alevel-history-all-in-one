import { useState } from "react";
import { TrendingUp, Target, Award, Edit3, Save } from "lucide-react";
import { motion } from "motion/react";

export default function GradeTracker({ 
  paperId, 
  paperName, 
  collapsed = false 
}: { 
  paperId: string; 
  paperName: string; 
  collapsed?: boolean; 
}) {
  const [targetGrade, setTargetGrade] = useState("A");
  const [currentGrade, setCurrentGrade] = useState("B");
  const [latestScore, setLatestScore] = useState("32/50");
  const [isEditing, setIsEditing] = useState(false);

  const grades = ["A*", "A", "B", "C", "D", "E", "U"];

  return (
    <motion.div 
      animate={{ 
        height: collapsed ? "auto" : "auto",
        paddingTop: collapsed ? "6px" : "16px",
        paddingBottom: collapsed ? "6px" : "16px"
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="bg-edexcel-light border-b border-[#1A1A1A] shrink-0 font-sans border-t border-t-[#1A1A1A]/10 px-4 lg:px-10 overflow-hidden"
    >
      <div className={`max-w-7xl mx-auto flex ${collapsed ? "flex-row" : "flex-col sm:flex-row"} items-center justify-between gap-4`}>
        {!collapsed ? (
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-widest text-edexcel-dark mb-1 flex items-center gap-1.5">
              <TrendingUp className="w-3 h-3" /> Personal Grade Tracker
            </span>
            <span className="text-sm font-semibold text-[#1A1A1A]">
              Unit {paperId}: {paperName}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-edexcel-dark" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-edexcel-dark hidden md:inline">
              Grade Tracker
            </span>
          </div>
        )}

        <div className="flex items-center gap-3">
          {isEditing ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2 text-xs font-bold items-center">
              Target:
              <select 
                value={targetGrade} 
                onChange={(e) => setTargetGrade(e.target.value)}
                className="border border-[#1A1A1A] bg-white px-2 py-0.5 text-xs"
              >
                {grades.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
              Current:
              <select 
                value={currentGrade} 
                onChange={(e) => setCurrentGrade(e.target.value)}
                className="border border-[#1A1A1A] bg-white px-2 py-0.5 text-xs"
              >
                {grades.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
              Score:
              <input 
                type="text" 
                value={latestScore} 
                onChange={(e) => setLatestScore(e.target.value)}
                className="border border-[#1A1A1A] bg-white px-2 py-0.5 text-xs w-14"
              />
              <button 
                onClick={() => setIsEditing(false)}
                className="bg-edexcel text-white px-2 py-0.5 hover:bg-edexcel-dark flex items-center gap-1 text-[10px]"
              >
                <Save className="w-3 h-3" /> Save
              </button>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`flex ${collapsed ? "gap-2 text-[9px]" : "gap-3 text-[11px]"} font-bold uppercase tracking-widest items-center`}>
              <div className={`flex items-center gap-1 bg-white border border-[#1A1A1A] ${collapsed ? "px-2 py-0.5" : "px-3 py-1.5"}`}>
                <Target className={`${collapsed ? "w-2.5 h-2.5" : "w-3 h-3"} text-gray-500`} /> 
                <span className="hidden sm:inline">Target:</span> 
                <span className="text-edexcel text-xs sm:text-sm">{targetGrade}</span>
              </div>
              <div className={`flex items-center gap-1 bg-white border border-[#1A1A1A] ${collapsed ? "px-2 py-0.5" : "px-3 py-1.5"}`}>
                <Award className={`${collapsed ? "w-2.5 h-2.5" : "w-3 h-3"} text-gray-500`} /> 
                <span className="hidden sm:inline">Current:</span> 
                <span className="text-edexcel text-xs sm:text-sm">{currentGrade}</span>
              </div>
              <div className={`flex items-center gap-1 bg-white border border-[#1A1A1A] ${collapsed ? "px-2 py-0.5" : "px-3 py-1.5"}`}>
                <span className="text-gray-500 font-medium hidden sm:inline">Last Score:</span> 
                <span className="text-[#1A1A1A]">{latestScore}</span>
              </div>
              <button 
                onClick={() => setIsEditing(true)}
                className="hover:text-edexcel transition-colors ml-1"
                title="Update Grades"
              >
                <Edit3 className={`${collapsed ? "w-3.5 h-3.5" : "w-4 h-4"}`} />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
