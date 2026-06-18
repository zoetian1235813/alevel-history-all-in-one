import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Search, Flame, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { playSuccessSound, playErrorSound, playCelebrateSound } from '../lib/audio';

interface WordItem {
  id: string;
  word: string;
  definition: string;
  translation: string;
  frequency: number;
}

const vocabData: WordItem[] = [
  // Hyper-core
  { id: "001", word: "Containment", definition: "The US policy to prevent the spread of Communism.", translation: "遏制政策", frequency: 45 },
  { id: "002", word: "Truman Doctrine", definition: "US commitment to aid countries threatened by authoritarian forces.", translation: "杜鲁门主义", frequency: 41 },
  { id: "003", word: "Marshall Plan", definition: "US program providing aid to Western Europe following WWII.", translation: "马歇尔计划", frequency: 38 },
  { id: "004", word: "Iron Curtain", definition: "The political boundary dividing Europe into two separate areas.", translation: "铁幕", frequency: 35 },
  { id: "005", word: "Grand Alliance", definition: "The wartime alliance between UK, USA, and USSR.", translation: "反法西斯大同盟", frequency: 32 },
  
  // Core
  { id: "006", word: "Salami Tactics", definition: "Divide and conquer process of threats and alliances.", translation: "切香肠战术", frequency: 26 },
  { id: "007", word: "Peaceful Coexistence", definition: "Theory developed by USSR that they could peacefully coexist with the capitalist bloc.", translation: "和平共处", frequency: 22 },
  { id: "008", word: "Détente", definition: "The easing of strained relations, especially in a political situation.", translation: "缓和 (如缓和政策)", frequency: 18 },
  { id: "009", word: "Brezhnev Doctrine", definition: "Soviet policy justifying intervention in socialist countries.", translation: "勃列日涅夫主义", frequency: 14 },
  { id: "010", word: "Glasnost", definition: "Soviet policy of open discussion of political and social issues.", translation: "公开性 (戈尔巴乔夫)", frequency: 12 },
  { id: "011", word: "Perestroika", definition: "Political movement for reformation within the Communist Party of USSR.", translation: "重建 / 改革", frequency: 10 },
  { id: "012", word: "Brinkmanship", definition: "Practice of pursuing a dangerous policy to the limits of safety.", translation: "边缘政策", frequency: 9 },
  { id: "013", word: "Mutually Assured Destruction", definition: "Doctrine of military strategy where full-scale use of nuclear weapons causes complete annihilation.", translation: "相互保证毁灭 (MAD)", frequency: 7 },
  
  // Advanced
  { id: "014", word: "Rollback", definition: "Strategy of forcing a change in the major policies of a state.", translation: "推回 / 削弱战略", frequency: 4 },
  { id: "015", word: "Gerontocracy", definition: "A state, society, or group governed by old people.", translation: "老人政治", frequency: 3 },
  { id: "016", word: "Ostpolitik", definition: "Normalization of relations between West Germany and Eastern Europe.", translation: "东方政策 (西德)", frequency: 2 },
  { id: "017", word: "Comecon", definition: "Council for Mutual Economic Assistance, economic organization under Soviet leadership.", translation: "经济互助委员会 (经互会)", frequency: 2 },
];

const WordCard: React.FC<{ word: WordItem; status: 'learning' | 'mastered' | 'unseen'; onMark: (id: string, knowIt: boolean) => void }> = ({ word, status, onMark }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const handleFlip = () => {
    if (status === 'mastered') return; // Don't flip if already mastered, maybe just show it. Wait, let it flip to review.
    setIsFlipped(!isFlipped);
  };

  const handleMark = (e: React.MouseEvent, knowIt: boolean) => {
    e.stopPropagation();
    if (knowIt) {
      playSuccessSound();
      
      // Get the button's position for confetti origin
      const rect = (e.target as HTMLElement).getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;
      
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { x, y },
        colors: ['#4ade80', '#22c55e', '#16a34a']
      });
      
      onMark(word.id, true);
      // Flipped state resets if we want, but it's okay to stay flipped and marked.
    } else {
      playErrorSound();
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      onMark(word.id, false);
    }
  };

  return (
    <div 
      className={`relative w-full h-[180px] perspective-1000 ${isShaking ? 'animate-shake' : ''}`}
      onClick={handleFlip}
    >
      <motion.div
        className="w-full h-full relative preserve-3d cursor-pointer"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.4, type: "spring", stiffness: 200, damping: 20 }}
      >
        {/* Front */}
        <div className={`absolute w-full h-full backface-hidden flex flex-col bg-white border-2 p-4 transition-all
          ${status === 'mastered' ? 'border-green-500 bg-green-50/30' : 'border-[#1A1A1A] shadow-[4px_4px_0_0_#1A1A1A] hover:translate-y-1 hover:shadow-[2px_2px_0_0_#1A1A1A]'}`}
        >
          <div className="flex justify-between items-start text-[10px] font-sans font-bold text-gray-400 mb-2">
            <span>#{word.id}</span>
            <span className="flex items-center gap-1">出现 {word.frequency} 次</span>
          </div>
          
          <div className="flex-1 flex items-center justify-center text-center px-2">
            <h3 className={`font-serif font-bold ${word.word.length > 15 ? 'text-lg' : 'text-xl'} text-[#1A1A1A]`}>
              {word.word}
            </h3>
          </div>
          
          {status === 'mastered' && (
            <div className="absolute top-2 left-2 text-green-500">
              <CheckCircle className="w-5 h-5" />
            </div>
          )}
        </div>

        {/* Back */}
        <div className={`absolute w-full h-full backface-hidden rotate-y-180 flex flex-col bg-[#FDFCFB] border-2 border-[#C44D32] p-4 shadow-[4px_4px_0_0_#C44D32]`} >
          <div className="flex justify-between items-center text-[10px] sm:text-xs font-sans font-bold text-[#C44D32] border-b border-gray-200 pb-2 mb-2">
            <span className="bg-red-50 px-2 py-1 rounded">官方精准释义</span>
          </div>
          <div className="flex-1 overflow-y-auto mini-scrollbar flex flex-col justify-center">
             <p className="font-serif text-sm font-bold text-gray-900 mb-1 leading-snug">{word.translation}</p>
             <p className="font-sans text-xs text-gray-500 leading-snug">{word.definition}</p>
          </div>
          
          {/* Reaction Buttons */}
          <div className="mt-2 flex gap-2 justify-center" onClick={(e) => e.stopPropagation()}>
            {status !== 'mastered' ? (
              <>
                <button 
                  onClick={(e) => handleMark(e, false)}
                  className="flex-1 flex justify-center items-center gap-1 py-1.5 bg-red-50 text-red-700 border border-red-200 text-[10px] font-bold font-sans uppercase tracking-widest hover:bg-red-100 transition-colors"
                >
                  <XCircle className="w-3 h-3" /> 不认识
                </button>
                <button 
                  onClick={(e) => handleMark(e, true)}
                  className="flex-1 flex justify-center items-center gap-1 py-1.5 bg-green-50 text-green-700 border border-green-200 text-[10px] font-bold font-sans uppercase tracking-widest hover:bg-green-100 transition-colors"
                >
                  <CheckCircle className="w-3 h-3" /> 掌握
                </button>
              </>
            ) : (
                <button 
                  onClick={(e) => {
                      e.stopPropagation();
                      setIsFlipped(false);
                      onMark(word.id, false); // "Reset" to learning 
                  }}
                  className="w-full flex justify-center items-center gap-1 py-1.5 bg-gray-50 text-gray-600 border border-gray-200 text-[10px] font-bold font-sans uppercase tracking-widest hover:bg-gray-100 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" /> 重新学习
                </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Vocabulary() {
  const [searchTerm, setSearchTerm] = useState("");
  const [masteredWords, setMasteredWords] = useState<Set<string>>(new Set());

  const handleMark = (id: string, knowIt: boolean) => {
    setMasteredWords((prev) => {
      const newSet = new Set(prev);
      if (knowIt) {
        newSet.add(id);
      } else {
        newSet.delete(id);
      }
      
      // Check for celebration
      // E.g., if total mastered reaches vocabData.length or a specific tier completes
      if (knowIt && newSet.size > 0 && newSet.size % 5 === 0) {
         // Every 5 words, big cheer! Or if all mastered.
         if (newSet.size === vocabData.length) {
             playCelebrateSound();
             confetti({
                 particleCount: 200,
                 spread: 160,
                 origin: { y: 0.5 }
             });
         }
      }

      return newSet;
    });
  };

  const filteredWords = vocabData.filter(v => 
    v.word.toLowerCase().includes(searchTerm.toLowerCase()) || 
    v.translation.includes(searchTerm)
  );

  const hyperCore = filteredWords.filter(v => v.frequency >= 30);
  const core = filteredWords.filter(v => v.frequency >= 5 && v.frequency < 30);
  const advanced = filteredWords.filter(v => v.frequency < 5);

  const calculateProgress = (sectionWords: WordItem[]) => {
      if (sectionWords.length === 0) return 100;
      const mastered = sectionWords.filter(w => masteredWords.has(w.id)).length;
      return Math.round((mastered / sectionWords.length) * 100);
  }

  const renderSection = (title: string, subtitle: string, items: WordItem[], colorClass: string) => {
    if (items.length === 0) return null;
    const progress = calculateProgress(items);
    
    return (
      <div className="mb-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 gap-4">
          <div className="flex items-center gap-3">
             <h2 className={`font-serif text-2xl font-bold ${colorClass.split(" ")[0]} flex items-center gap-2`}>
               {title}
             </h2>
             <span className="font-sans text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded">{subtitle}</span>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
             <div className="text-[10px] font-sans font-bold text-gray-500 uppercase tracking-widest">
               Mastery: {progress}%
             </div>
             <div className="h-2 flex-1 sm:w-32 bg-gray-200 rounded-full overflow-hidden">
               <motion.div 
                 className={`h-full ${progress === 100 ? 'bg-green-500' : 'bg-gray-800'}`} 
                 initial={{ width: 0 }}
                 animate={{ width: `${progress}%` }}
                 transition={{ duration: 0.5 }}
               />
             </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {items.map((word) => (
            <WordCard 
               key={word.id} 
               word={word} 
               status={masteredWords.has(word.id) ? 'mastered' : 'unseen'}
               onMark={handleMark}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#F7F7F7]">
      {/* Top Header Match */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 p-4 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
         <div className="flex items-center gap-4 text-sm font-sans">
             <Link to="/paper4" className="text-edexcel-dark font-bold hover:underline py-2 flex items-center gap-1">
               <ArrowLeft className="w-4 h-4" /> 返回 Paper 4 主页
             </Link>
             <span className="text-gray-400 hidden sm:inline">|</span>
             <span className="text-gray-500 hidden sm:inline">当前词库: Edexcel P4 (Cold War)</span>
         </div>
         <div className="relative max-w-xs w-full lg:w-1/3">
             <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
             <input 
               type="text" 
               placeholder="搜索英文或中文..."
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="w-full pl-9 pr-4 py-2 border border-gray-300 font-sans text-xs focus:outline-none focus:border-edexcel transition-colors"
             />
         </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 sm:p-8 pt-8">
        <div className="mb-10">
          <h1 className="font-serif text-4xl sm:text-5xl font-black text-[#1A1A1A] tracking-tight mb-2">
            Edexcel P4 (Cold War) 高频词汇
          </h1>
          <p className="font-sans text-gray-500 text-sm">点击卡片查看释义与例句，结合 Duolingo 式即时奖励机制高效学习</p>
        </div>

        {renderSection("超核心词汇 (Hyper-Core)", "Freq >= 30", hyperCore, "text-[#C44D32] border-[#C44D32]")}
        {renderSection("核心词汇 (Core)", "Freq 5 - 29", core, "text-orange-600 border-orange-600")}
        {renderSection("进阶词汇 (Advanced)", "Freq 0 - 4", advanced, "text-edexcel-dark border-edexcel-dark")}

        {filteredWords.length === 0 && (
          <div className="text-center py-20">
             <p className="font-sans text-gray-500 text-sm">找不到相关的词汇</p>
          </div>
        )}
      </div>
    </div>
  );
}
