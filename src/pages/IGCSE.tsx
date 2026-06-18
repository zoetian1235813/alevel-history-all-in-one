import { useState, ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  FileText,
  Lightbulb,
  BookOpen,
  ChevronDown,
  Presentation,
  Download,
  Edit3,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import WritingGuideModal, {
  WritingStep,
} from "../components/WritingGuideModal";
import { exportElementToPDF } from "../lib/pdf";

type ContentBlock =
  | { type: "text"; content: ReactNode }
  | { type: "list"; items: ReactNode[] }
  | { type: "examTip"; title?: string; content: ReactNode }
  | { type: "keyTerm"; term: string; definition: ReactNode };

type Section = {
  id: string;
  title: string;
  blocks: ContentBlock[];
};

type PastPaper = {
  id: string;
  year: string;
  question: string;
  link: string;
  writingGuide?: WritingStep[];
};

type Topic = {
  id: number;
  title: string;
  subtitle: string;
  sections: Section[];
  hasNotes?: boolean;
  hasSlides?: boolean;
  pastPapers?: PastPaper[];
};

type OptionData = {
  id: string;
  title: string;
  description: string;
  syllabus: Topic[];
};

const optionsData: Record<string, OptionData> = {
  Germany: {
    id: "Germany",
    title: "Germany: Development of Dictatorship, 1918-45",
    description:
      "Explore the turbulent period of German history from the end of the First World War and the creation of the Weimar Republic, to the rise of Hitler and the brutal reality of the Nazi regime.",
    syllabus: [
      {
        id: 1,
        title:
          "1. The establishment of the Weimar Republic and its early problems",
        subtitle: "1918-1924",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "Germany-1-1",
            year: "June 2023",
            question:
              "Explain why the Weimar Republic faced so many political challenges between 1919 and 1923.",
            link: "#",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction:
                  "Identify the main challenges the Weimar Republic faced (Treaty of Versailles, political uprisings, economic crises). Outline that these issues undermined the government's legitimacy from the start.",
                hint: "Mention the 'stab in the back' myth (Dolchstoßlegende) which immediately cast the new government as traitors.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Identify, alternative interpretations suggest that the impact of Weimar Republic was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. The Treaty of Versailles",
                instruction:
                  "Discuss how signing the treaty crippled the Republic.",
                hint: "In 1919, the government had to accept War Guilt (Article 231) and harsh reparations, making them deeply unpopular and providing constant ammunition for right-wing nationalists.",
                template: "On one hand, it is compelling to argue that The Treaty of Versailles was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Republic, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. Political Uprisings (Left and Right)",
                instruction:
                  "Detail specific threats to the government's existence.",
                hint: "Left: The Spartacist Uprising (1919) led by Rosa Luxemburg. Right: The Kapp Putsch (1920) and the Munich Putsch (1923), showing the constant threat of violent overthrow.",
                template: "On one hand, it is compelling to argue that Political Uprisings (Left and Right) was a critical factor. This is robustly supported by the evidence of Detail, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Left, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. The 1923 Crisis (Ruhr & Hyperinflation)",
                instruction:
                  "Explain how economic collapse led to political instability.",
                hint: "The French invasion of the Ruhr led to passive resistance, which the government funded by printing money. Resulting hyperinflation destroyed the middle class's savings, further eroding trust.",
                template: "On one hand, it is compelling to argue that The 1923 Crisis (Ruhr & Hyperinflation) was a critical factor. This is robustly supported by the evidence of Explain, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by The French, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction:
                  "Summarize the combined effect of these challenges.",
                hint: "Conclude that the Republic survived 1923 only due to Stresemann's intervention, but the foundational issues of the Treaty and political extremism left lasting damage.",
                template: "In conclusion, while Summarize played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              },
            ],
          },
        ],
        sections: [
          {
            id: "1.1",
            title: "The birth of the Republic",
            blocks: [
              {
                type: "text",
                content:
                  "Following the abdication of Kaiser Wilhelm II, a new democratic republic was established in Weimar, but it was immediately burdened with external and internal pressures.",
              },
              {
                type: "list",
                items: [
                  "The November Criminals and the 'stab in the back' myth.",
                  "The Weimar Constitution: Strengths (universal suffrage, bill of rights) and weaknesses (Article 48, proportional representation).",
                  "The devastating impact of the Treaty of Versailles (LAMB: Land, Army, Money, Blame).",
                ],
              },
              {
                type: "keyTerm",
                term: "Article 48",
                definition:
                  "A clause in the Weimar Constitution that allowed the President to rule by decree in a state of emergency, bypassing the Reichstag.",
              },
            ],
          },
          {
            id: "1.2",
            title: "Early political and economic challenges",
            blocks: [
              {
                type: "text",
                content:
                  "The new government faced continuous threats of revolution from both extreme left-wing and extreme right-wing groups, compounded by severe economic crises.",
              },
              {
                type: "list",
                items: [
                  "The Spartacist Uprising (1919) and the reliance on the Freikorps.",
                  "The Kapp Putsch (1920).",
                  "The French occupation of the Ruhr (1923) and the ensuing hyperinflation crisis.",
                  "The Munich Putsch (1923) and the rise of the Nazi Party.",
                ],
              },
              {
                type: "examTip",
                content:
                  "When discussing 1923, ensure you connect the French invasion of the Ruhr directly to the hyperinflation crisis, as the government printed money to pay striking workers.",
              },
            ],
          },
        ],
      },
      {
        id: 2,
        title: "2. The recovery of Weimar",
        subtitle: "1924-1929",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "2.1",
            title: "Stresemann's policies",
            blocks: [
              {
                type: "text",
                content:
                  "Under Gustav Stresemann, Germany experienced a period of relative stability, often called the 'Golden Twenties', driven by new economic policies and improved foreign relations.",
              },
              {
                type: "list",
                items: [
                  "Introduction of the Rentenmark to end hyperinflation.",
                  "The Dawes Plan (1924) and the Young Plan (1929) to restructure reparations.",
                  "The Locarno Pact (1925) and joining the League of Nations (1926).",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  ColdWar: {
    id: "ColdWar",
    title: "A world divided: Superpower relations, 1943-72",
    description:
      "Study the breakdown of the Grand Alliance and the emergence of the Cold War in Europe. Explore how the USA and USSR came to dominate global affairs.",
    syllabus: [
      {
        id: 1,
        title: "1. Early tension between East and West",
        subtitle: "1943-49",
        hasNotes: true,
        hasSlides: false,
        sections: [
          {
            id: "1.1",
            title: "The Grand Alliance and its breakdown",
            blocks: [
              {
                type: "text",
                content:
                  "The alliance between the USA, USSR, and UK was united only by a common enemy (Nazi Germany) and broke down quickly once victory was assured.",
              },
              {
                type: "list",
                items: [
                  "The Tehran, Yalta, and Potsdam Conferences.",
                  "Ideological differences between Communism and Capitalism.",
                  "The Soviet takeover of Eastern Europe and the 'Iron Curtain'.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
};

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  in: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  out: { opacity: 0, y: -10, transition: { duration: 0.3, ease: "easeIn" } },
};

const listItemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function IGCSE() {
  const navigate = useNavigate();
  const [activeOption, setActiveOption] = useState<string | null>(null);
  const [activeTopicId, setActiveTopicId] = useState<number>(1);
  const [activeWritingGuide, setActiveWritingGuide] =
    useState<PastPaper | null>(null);

  if (activeOption) {
    const option = optionsData[activeOption];
    const activeTopic =
      option.syllabus.find((t) => t.id === activeTopicId) || option.syllabus[0];

    return (
      <div className="min-h-full bg-[#FDFCFB]">
        {/* Header styling matching the Paper2 component */}
        <header className="px-10 py-12 border-b border-[#1A1A1A] flex flex-col md:flex-row md:items-end justify-between gap-6 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]">
          <div>
            <button
              onClick={() => setActiveOption(null)}
              className="flex items-center gap-2 text-[#1A1A1A] hover:text-[#C44D32] transition-colors mb-6 font-sans text-xs font-bold uppercase tracking-widest"
            >
              <ArrowLeft className="w-4 h-4" /> Back to IGCSE Options
            </button>
            <div className="inline-block bg-[#1A1A1A] text-white px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-widest mb-4">
              IGCSE History / Option {option.id}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#1A1A1A] tracking-tighter leading-none mb-4 max-w-4xl">
              {option.title}
            </h1>
            <p className="text-[#1A1A1A] max-w-2xl text-lg md:text-xl font-medium leading-relaxed">
              {option.description}
            </p>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row min-h-screen">
          {/* Syllabus Sidebar */}
          <aside className="w-full lg:w-96 border-r border-[#1A1A1A] bg-white shrink-0 overflow-y-auto">
            <div className="p-8 border-b-2 border-[#1A1A1A] bg-[#F4F1EE] flex items-center justify-between">
              <h2 className="font-serif text-2xl font-black italic text-[#1A1A1A]">
                Curriculum Map
              </h2>
              <Layers className="w-6 h-6 text-[#1A1A1A]" />
            </div>
            <div className="flex flex-col">
              {option.syllabus.map((topic, index) => (
                <button
                  key={topic.id}
                  onClick={() => setActiveTopicId(topic.id)}
                  className={`p-6 border-b border-gray-200 text-left transition-all relative group ${
                    activeTopicId === topic.id
                      ? "bg-[#1A1A1A] text-white"
                      : "hover:bg-gray-50 text-[#1A1A1A]"
                  }`}
                >
                  <div
                    className={`text-[10px] font-sans font-bold uppercase tracking-widest mb-2 ${activeTopicId === topic.id ? "text-gray-400" : "text-gray-500"}`}
                  >
                    Part {String(index + 1).padStart(2, "0")} //{" "}
                    {topic.subtitle}
                  </div>
                  <h3
                    className={`font-serif text-lg font-bold leading-tight ${activeTopicId === topic.id ? "text-white" : "group-hover:text-[#C44D32]"}`}
                  >
                    {topic.title}
                  </h3>
                  {activeTopicId === topic.id && (
                    <div className="absolute right-6 top-1/2 -translate-y-1/2">
                      <ArrowRight className="w-5 h-5 text-[#C44D32]" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </aside>

          {/* Topic Content */}
          <div className="flex-1 overflow-y-auto bg-[#FDFCFB]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTopicId}
                id={`topic-content-${activeTopic.id}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="p-8 md:p-12 lg:p-16 max-w-4xl"
              >
                <div className="mb-12">
                  <div className="inline-flex items-center gap-2 bg-[#F4F1EE] text-[#1A1A1A] px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-widest mb-6">
                    <BookOpen className="w-3 h-3" /> Core Study
                  </div>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#1A1A1A] tracking-tight mb-4">
                    {activeTopic.title}
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {activeTopic.hasNotes && (
                      <button 
                        onClick={() =>
                          exportElementToPDF(
                            `topic-content-${activeTopic.id}`,
                            `${activeTopic.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_notes`
                          )
                        }
                        className="bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] px-4 py-2 font-black uppercase tracking-widest text-xs hover:bg-gray-50 flex items-center gap-2 shadow-[2px_2px_0_0_#1A1A1A] active:translate-y-0.5 active:shadow-[0_0_0_0_#1A1A1A] transition-all"
                      >
                        <FileText className="w-4 h-4" /> Download Notes
                      </button>
                    )}
                    {activeTopic.hasSlides && (
                      <button
                        onClick={() =>
                          navigate("/slides", { state: { course: "germany" } })
                        }
                        className="bg-[#C44D32] border-2 border-[#C44D32] text-white px-4 py-2 font-black uppercase tracking-widest text-xs hover:bg-[#A33C25] hover:border-[#A33C25] flex items-center gap-2 shadow-[2px_2px_0_0_#8A3521] active:translate-y-0.5 active:shadow-[0_0_0_0_#8A3521] transition-all"
                      >
                        <Presentation className="w-4 h-4" /> View Slides
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-12">
                  {activeTopic.sections.map((section) => (
                    <motion.div
                      key={section.id}
                      variants={listItemVariants as any}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, margin: "-50px" }}
                    >
                      <div className="flex items-center gap-4 mb-6">
                        <div className="text-[#C44D32] font-sans text-sm font-black bg-[#F4F1EE] px-2 py-1 rounded-sm">
                          {section.id}
                        </div>
                        <h3 className="text-2xl font-bold font-serif text-[#1A1A1A]">
                          {section.title}
                        </h3>
                      </div>
                      <div className="space-y-6">
                        {section.blocks.map((block, index) => {
                          if (block.type === "text") {
                            return (
                              <p
                                key={index}
                                className="text-[#1A1A1A] text-lg leading-relaxed"
                              >
                                {block.content}
                              </p>
                            );
                          }
                          if (block.type === "list") {
                            return (
                              <ul key={index} className="space-y-3">
                                {block.items.map((item, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-3 text-lg text-[#1A1A1A]"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#C44D32] mt-2.5 shrink-0" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            );
                          }
                          if (block.type === "examTip") {
                            return (
                              <div
                                key={index}
                                className="bg-[#F4F1EE] border-l-4 border-[#C44D32] p-6 text-[#1A1A1A]"
                              >
                                <div className="flex items-center gap-2 mb-2">
                                  <Lightbulb className="w-5 h-5 text-[#C44D32]" />
                                  <span className="font-bold font-sans text-xs uppercase tracking-widest">
                                    Exam Tip
                                  </span>
                                </div>
                                <p className="italic text-[17px] leading-relaxed">
                                  {block.content}
                                </p>
                              </div>
                            );
                          }
                          if (block.type === "keyTerm") {
                            return (
                              <div
                                key={index}
                                className="bg-white border-2 border-[#1A1A1A] p-6 shadow-[4px_4px_0_0_#1A1A1A]"
                              >
                                <div className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#C44D32] mb-1">
                                  Key Term
                                </div>
                                <div className="font-serif text-xl font-black text-[#1A1A1A] mb-2">
                                  {block.term}
                                </div>
                                <div className="text-[#1A1A1A] leading-relaxed">
                                  {block.definition}
                                </div>
                              </div>
                            );
                          }
                          return null;
                        })}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Past Papers Section */}
                {activeTopic.pastPapers &&
                  activeTopic.pastPapers.length > 0 && (
                    <div className="mt-16 pt-10 border-t-2 border-[#1A1A1A]">
                      <h3 className="font-serif text-2xl font-black text-[#1A1A1A] mb-8 flex items-center gap-3">
                        <Download className="w-6 h-6 text-[#C44D32]" />
                        Past Exam Questions
                      </h3>
                      <div className="grid grid-cols-1 gap-6">
                        {activeTopic.pastPapers.map((paper) => (
                          <div
                            key={paper.id}
                            className="border-2 border-[#1A1A1A] bg-white p-6 shadow-[6px_6px_0_0_#1A1A1A] flex flex-col md:flex-row md:items-center gap-6 group hover:translate-y-1 hover:shadow-none transition-all"
                          >
                            <div className="flex-1">
                              <div className="inline-block bg-[#F4F1EE] text-[#1A1A1A] px-2 py-1 font-sans text-[10px] font-bold uppercase tracking-widest mb-3">
                                {paper.year}
                              </div>
                              <p className="font-serif text-[17px] font-bold text-[#1A1A1A] leading-tight group-hover:text-[#C44D32] transition-colors">
                                "{paper.question}"
                              </p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                              {paper.writingGuide && (
                                <button
                                  onClick={() => setActiveWritingGuide(paper)}
                                  className="bg-[#C44D32] text-white px-6 py-3 font-sans text-[10px] font-bold uppercase tracking-widest hover:bg-[#A33C25] transition-colors flex items-center justify-center gap-2"
                                >
                                  <Edit3 className="w-4 h-4" /> Writing Guide
                                </button>
                              )}
                              <a
                                href={paper.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-[#1A1A1A] text-white px-6 py-3 font-sans text-[10px] font-bold uppercase tracking-widest hover:bg-[#A33C25] transition-colors flex items-center justify-center gap-2"
                              >
                                <Download className="w-4 h-4" /> Full Paper
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Bottom Nav */}
                <div className="mt-16 pt-8 border-t border-gray-200 flex justify-end">
                  {option.syllabus.findIndex((t) => t.id === activeTopicId) <
                    option.syllabus.length - 1 && (
                    <button
                      onClick={() =>
                        setActiveTopicId(
                          option.syllabus[
                            option.syllabus.findIndex(
                              (t) => t.id === activeTopicId,
                            ) + 1
                          ].id,
                        )
                      }
                      className="group inline-flex items-center gap-4 bg-[#1A1A1A] text-white px-6 py-4 hover:bg-[#C44D32] transition-colors"
                    >
                      <div className="text-right">
                        <div className="font-sans text-[10px] uppercase tracking-widest text-gray-400 mb-1 leading-none">
                          Next Topic
                        </div>
                        <div className="font-serif font-bold text-sm leading-none">
                          {
                            option.syllabus[
                              option.syllabus.findIndex(
                                (t) => t.id === activeTopicId,
                              ) + 1
                            ].title
                          }
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Writing Guide Modal Overlay */}
        <AnimatePresence>
          {activeWritingGuide && activeWritingGuide.writingGuide && (
            <WritingGuideModal
              question={activeWritingGuide.question}
              steps={activeWritingGuide.writingGuide}
              onClose={() => setActiveWritingGuide(null)}
            />
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Landing view for IGCSE Options
  return (
    <motion.div
      variants={pageVariants as any}
      initial="initial"
      animate="in"
      exit="out"
      className="p-10 md:p-16 bg-[#FDFCFB] min-h-full"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-black text-[#1A1A1A] tracking-tighter uppercase italic mb-6">
            IGCSE History
          </h1>
          <p className="text-xl text-[#1A1A1A] max-w-3xl leading-relaxed font-serif">
            Welcome to the IGCSE History module. Select your depth study or
            thematic study below to access comprehensive notes, teaching slides,
            and exam preparation guides.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Object.values(optionsData).map((option) => (
            <motion.div
              key={option.id}
              whileHover={{ y: -5 }}
              onClick={() => setActiveOption(option.id)}
              className="group cursor-pointer bg-white border-4 border-[#1A1A1A] p-8 md:p-10 shadow-[8px_8px_0_0_#1A1A1A] hover:shadow-[12px_12px_0_0_#C44D32] transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#F4F1EE] rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500 ease-out" />

              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-[#1A1A1A] text-white px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-widest group-hover:bg-[#C44D32] transition-colors">
                    Option {option.id}
                  </div>
                  <ChevronDown className="w-6 h-6 text-[#1A1A1A] -rotate-90 group-hover:text-[#C44D32] group-hover:translate-x-2 transition-all" />
                </div>

                <h3 className="text-3xl font-black text-[#1A1A1A] mb-4 leading-tight group-hover:text-[#C44D32] transition-colors">
                  {option.title}
                </h3>

                <p className="text-[#1A1A1A] font-serif leading-relaxed mb-8 flex-1">
                  {option.description}
                </p>

                <div className="border-t-2 border-[#1A1A1A] pt-6 flex items-center justify-between mt-auto">
                  <div className="font-serif font-bold text-[#1A1A1A]">
                    {option.syllabus.length} Core Topics
                  </div>
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-[#C44D32] border-2 border-white flex items-center justify-center">
                      <FileText className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#1A1A1A] border-2 border-white flex items-center justify-center">
                      <Presentation className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
