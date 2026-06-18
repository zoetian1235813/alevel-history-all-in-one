import { useState, ReactNode } from "react";
import { 
  BookOpen, 
  Layers, 
  HelpCircle, 
  ArrowRight, 
  Download, 
  Flame, 
  Calculator, 
  Compass, 
  FileText, 
  Sparkles, 
  ArrowLeft, 
  Clock, 
  Award,
  BookMarked,
  ChevronDown,
  Edit3
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import GradeTracker from "../components/GradeTracker";
import WritingGuideModal, { WritingStep } from "../components/WritingGuideModal";

interface CIEComponent {
  id: string;
  name: string;
  weight: string;
  duration: string;
  marks: number;
  focus: string;
  format: string;
  examTips: string[];
}

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  impact: string;
  historiography: string;
}

type ContentBlock =
  | { type: 'text'; content: ReactNode }
  | { type: 'list'; items: ReactNode[] }
  | { type: 'examTip'; title?: string; content: ReactNode }
  | { type: 'keyTerm'; term: string; definition: ReactNode };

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
  paper: string;
  focus: string;
  weight: string;
  description: string;
  syllabus: Topic[];
};

// Complete syllabus details for all 12 options in CIE History A-Level (9489)
const optionsData: Record<string, OptionData> = {
  // --- PAPER 1 OPTIONS ---
  "1A": {
    id: "1A",
    title: "Liberalism and Nationalism in Germany, 1815–1871",
    paper: "Paper 1: Document Question",
    focus: "Source Analysis & Evaluation",
    weight: "20% of total A-Level (40% of AS)",
    description: "Analyze the rise of liberal ideas and national identity across the German states, the impact of the 1848 revolutions, and the eventual unification led by Prussia and Bismarck.",
    syllabus: [
      {
        id: 1,
        title: "1. The rise of German nationalism & the Zollverein",
        subtitle: "1815–1847",
        sections: [
          {
            id: "1.1",
            title: "The Vormärz Period & Liberal Stirrings",
            blocks: [
              { type: 'text', content: "Following the Congress of Vienna (1815), the German Confederation (Deutscher Bund) was established as a loose association of 39 sovereign states dominated by Austria." },
              { type: 'list', items: [
                "The Carlsbad Decrees (1819): Metternich's repressive measures to suppress liberal assemblies and student groups (Burschenschaften).",
                "The Hambach Festival (1832): A mass assembly of 30,000 citizens demanding democratic reform, free speech, and national unity.",
                "The economic integration: The creation of the Zollverein (Customs Union) in 1834 under Prussian leadership."
              ] },
              { type: 'keyTerm', term: "Zollverein", definition: "A coalition of German states formed to manage tariffs and economic policies within their territories, excluding Austria." },
              { type: 'examTip', content: "Explain how the Zollverein laid the economic foundation for Prussian hegemony, marginalizing Austrian influence." }
            ]
          }
        ],
        pastPapers: [
          {
            id: "1A-1",
            year: "June 2024",
            question: "To what extent did the establishment of the Zollverein promote German unification?",
            link: "#",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Set the context of the post-1815 Deutscher Bund. State your thesis on the relative impact of economic integration versus political/military factors.",
                hint: "Argue that the Zollverein created economic cohesion but unification required military and political force.",
                template: "The question of [_____________________] remains central to German historiography. This essay will argue that [insert thesis statement]."
              },
              {
                title: "2. The Case FOR Zollverein",
                instruction: "Detail how the custom union bound states to Prussia.",
                hint: "Discuss trade barriers removal, standardisation of currencies, and isolation of Austria.",
                template: "On one hand, the Zollverein was a critical factor because [_____________________]."
              },
              {
                title: "3. The Case AGAINST: Need for Prussian Military Force",
                instruction: "Explain how Bismarck's 'Blood and Iron' was the decisive driver.",
                hint: "Highlight the wars of 1864, 1866, and 1870 which physically united the states.",
                template: "However, military force was ultimately necessary because [_____________________]."
              },
              {
                title: "4. Conclusion",
                instruction: "Synthesize the economic base and military trigger.",
                hint: "Economic ties made unity possible; war made it reality.",
                template: "In conclusion, while the Zollverein established Prussia's leadership, it was [_____________________] that completed the state."
              }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "2. The 1848 Revolutions & the Frankfurt Parliament",
        subtitle: "1848–1849",
        sections: [
          {
            id: "2.1",
            title: "The Collapse and Legacy of 1848",
            blocks: [
              { type: 'text', content: "In March 1848, revolutionary fervor swept Germany, forcing rulers to grant constitutions and leading to the creation of the Frankfurt Parliament." },
              { type: 'list', items: [
                "The Frankfurt National Assembly: Divided between the Grossdeutsch (Greater Germany including Austria) and Kleindeutsch (Lesser Germany excluding Austria) solutions.",
                "The refusal of the crown: King Frederick William IV of Prussia refused the imperial crown from the gutter in 1849, collapse of the assembly.",
                "The long-term effects: Though defeated, the revolutions established constitutionality and highlighted Prussian leadership."
              ] }
            ]
          }
        ]
      }
    ]
  },
  "1B": {
    id: "1B",
    title: "The Origins of the Civil War in the USA, 1846–1861",
    paper: "Paper 1: Document Question",
    focus: "Source Analysis & Evaluation",
    weight: "20% of total A-Level (40% of AS)",
    description: "Trace the escalating sectional divide between the industrial North and the agrarian, slave-holding South, focusing on compromises, territorial expansion, and the rise of Lincoln.",
    syllabus: [
      {
        id: 1,
        title: "1. Territorial Expansion & Sectional Tensions",
        subtitle: "1846–1854",
        sections: [
          {
            id: "1.1",
            title: "Slavery and New Territories",
            blocks: [
              { type: 'text', content: "The acquisition of massive new lands after the Mexican-American War (1846-48) reignited the explosive issue of whether slavery would expand westward." },
              { type: 'list', items: [
                "The Wilmot Proviso (1846): A failed proposal to ban slavery in all territory acquired from Mexico.",
                "The Compromise of 1850: Admitted California as a free state while passing a harsh new Fugitive Slave Act to appease the South.",
                "The Kansas-Nebraska Act (1854): Introduced popular sovereignty, effectively repealing the Missouri Compromise line."
              ] },
              { type: 'keyTerm', term: "Popular Sovereignty", definition: "The principle that the authority of a state is created and sustained by the consent of its people, specifically allowing territory voters to decide on slavery." }
            ]
          }
        ],
        pastPapers: [
          {
            id: "1B-1",
            year: "June 2024",
            question: "How far do you agree that the Kansas-Nebraska Act of 1854 made sectional conflict inevitable?",
            link: "#",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Define the act and popular sovereignty. Set up the thesis on whether this act was the point of no return.",
                hint: "Focus on how it shattered the Whig party, led to the rise of Republicans, and caused 'Bleeding Kansas'.",
                template: "The Kansas-Nebraska Act of 1854 was a major catalyst. This essay will argue that [insert thesis]."
              }
            ]
          }
        ]
      }
    ]
  },
  "1C": {
    id: "1C",
    title: "The Search for International Peace and Security, 1919–1937",
    paper: "Paper 1: Document Question",
    focus: "Source Analysis & Evaluation",
    weight: "20% of total A-Level (40% of AS)",
    description: "Examine the creation of the League of Nations, its structural weaknesses, and its failures to manage major aggressions during the interwar years.",
    syllabus: [
      {
        id: 1,
        title: "1. Structure & Peace Initiatives of the 1920s",
        subtitle: "1919–1929",
        sections: [
          {
            id: "1.1",
            title: "The Covenant and Early Successes",
            blocks: [
              { type: 'text', content: "Born out of the Paris Peace Conference, the League of Nations was built to resolve disputes through collective security and disarmament." },
              { type: 'list', items: [
                "Structural flaws: Absence of the USA, lack of a standing military force, and requirement of unanimous decisions.",
                "Successes in the 1920s: Resolution of the Aaland Islands dispute (1921) and the Greek-Bulgarian border conflict (1925).",
                "Diplomatic agreements outside the League: The Locarno Treaties (1925) and Kellogg-Briand Pact (1928)."
              ] }
            ]
          }
        ],
        pastPapers: [
          {
            id: "1C-1",
            year: "June 2024",
            question: "To what extent was the absence of the United States the primary cause of the League of Nations' weakness?",
            link: "#",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Acknowledge the US isolationist policy and outline other structural/political challenges.",
                hint: "Weigh the US absence against structural flaws like unanimity rules and the member states' self-interest.",
                template: "The weakness of the League is a key debate. This essay argues that [insert thesis]."
              }
            ]
          }
        ]
      }
    ]
  },

  // --- PAPER 2 OPTIONS ---
  "2A": {
    id: "2A",
    title: "Modern Europe, 1750–1921",
    paper: "Paper 2: Outline Study",
    focus: "Syllabus Breadth & Structured Essays",
    weight: "30% of total A-Level (60% of AS)",
    description: "Explore structural transformations in Europe, including the French Revolution, British Industrialisation, German Unification, and the Russian Revolution.",
    syllabus: [
      {
        id: 1,
        title: "1. France in Revolution",
        subtitle: "1789–1799",
        sections: [
          {
            id: "1.1",
            title: "The Outbreak of Revolution",
            blocks: [
              { type: 'text', content: "The failure of Louis XVI's ministers to resolve the crown's debt forced the summoning of the Estates-General, opening the floodgates to popular revolution." },
              { type: 'list', items: [
                "Social distress: Bad harvests and soaring bread prices in 1788–89.",
                "Political triggers: The Tennis Court Oath and the creation of the National Assembly.",
                "Popular action: The Storming of the Bastille (14 July 1789) and the Great Fear in rural France."
              ] }
            ]
          },
          {
            id: "1.2",
            title: "The Jacobin Dictatorship & Terror",
            blocks: [
              { type: 'text', content: "Threatened by foreign invasion and internal counter-revolution, the radical Jacobins seized power and instituted the Reign of Terror." },
              { type: 'list', items: [
                "Robespierre and the Committee of Public Safety: Enforced political purity and executed King Louis XVI in 1793.",
                "The Great Terror: Removed civil liberties via the Law of 22 Prairial.",
                "The Fall: The Thermidorian Reaction in July 1794 brought Robespierre's execution."
              ] }
            ]
          }
        ],
        pastPapers: [
          {
            id: "2A-1",
            year: "June 2024",
            question: "How far do you agree that the Directory successfully brought political stability to France in the years 1795-99?",
            link: "#",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Define the stability parameters and outline the Directory's challenges from left and right.",
                hint: "Balance the survival of the regime against its reliance on military force and annulled elections.",
                template: "While the Directory survived four years, its stability was highly superficial. This essay argues that [insert thesis]."
              }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "2. The Industrial Revolution in Britain",
        subtitle: "1750–1850",
        sections: [
          {
            id: "2.1",
            title: "Causes and Social Consequences",
            blocks: [
              { type: 'text', content: "A combination of natural resources, capital, and technology transformed Britain into the 'Workshop of the World'." },
              { type: 'list', items: [
                "Technological breakthroughs: The steam engine, spinning jenny, and expansion of railways.",
                "Urbanization: Mass migration to cities like Manchester, leading to overcrowded slums and public health crises.",
                "Working-class movements: Luddite uprisings and the rise of Chartism demanding democratic rights."
              ] },
              { type: 'examTip', content: "Ensure you evaluate both positive economic indicators and the severe social costs of rapid urbanisation." }
            ]
          }
        ]
      }
    ]
  },
  "2B": {
    id: "2B",
    title: "History of the USA, 1820–1941",
    paper: "Paper 2: Outline Study",
    focus: "Syllabus Breadth & Structured Essays",
    weight: "30% of total A-Level (60% of AS)",
    description: "Examine the expansion of the US, the Civil War, industrial growth in the Gilded Age, the Progressive Era, and the crisis of the Great Depression.",
    syllabus: [
      {
        id: 1,
        title: "1. Civil War & Reconstruction",
        subtitle: "1861–1877",
        sections: [
          {
            id: "1.1",
            title: "Course and Reconstructing the Union",
            blocks: [
              { type: 'text', content: "The outbreak of war in 1861 tested the federal system, culminating in Northern victory and a bitter debate over Southern reintegration." },
              { type: 'list', items: [
                "The Emancipation Proclamation (1863): Shifted the Union war goal to the abolition of slavery and allowed Black soldiers to enlist.",
                "Radical Reconstruction: Congressional Republicans passed the 13th, 14th, and 15th Amendments.",
                "The Compromise of 1877: Resolved the disputed election, leading to the withdrawal of federal troops and the end of Reconstruction."
              ] }
            ]
          }
        ],
        pastPapers: [
          {
            id: "2B-1",
            year: "June 2024",
            question: "How significant was the Emancipation Proclamation in changing the nature of the US Civil War?",
            link: "#",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Set context of 1861-62 limited war. State the thesis on how the proclamation fundamentally transformed it into a moral crusade.",
                hint: "Discuss foreign policy implications (keeping Britain out) and internal mobilization.",
                template: "The Emancipation Proclamation was a turning point. This essay argues that [insert thesis]."
              }
            ]
          }
        ]
      }
    ]
  },
  "2C": {
    id: "2C",
    title: "International History, 1870–1945",
    paper: "Paper 2: Outline Study",
    focus: "Syllabus Breadth & Structured Essays",
    weight: "30% of total A-Level (60% of AS)",
    description: "Analyze the shifting balance of global power, from the alliance systems before WWI to the interwar instability and the outbreak of WWII.",
    syllabus: [
      {
        id: 1,
        title: "1. The Alliance System & Outbreak of WWI",
        subtitle: "1870–1914",
        sections: [
          {
            id: "1.1",
            title: "Rivalry and Polarisation",
            blocks: [
              { type: 'text', content: "Bismarck's intricate system of defensive alliances was replaced by an aggressive polarization into two armed camps." },
              { type: 'list', items: [
                "The Triple Alliance (Germany, Austria-Hungary, Italy) versus the Triple Entente (France, Russia, Great Britain).",
                "Imperial friction: The Moroccan Crises (1905, 1911) and Balkan wars.",
                "The July Crisis (1914): The assassination of Franz Ferdinand leading to rapid mobilisation."
              ] }
            ]
          }
        ],
        pastPapers: [
          {
            id: "2C-1",
            year: "June 2024",
            question: "To what extent did the alliance system make a major European war inevitable by 1914?",
            link: "#",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Identify the alliances and other factors (militarism, nationalism, imperial rivalry). Formulate your thesis.",
                hint: "Alliances created the mechanism for war expansion, but militarism and national rivalries provided the spark.",
                template: "The role of the alliance system is highly debated. This essay will argue that [insert thesis]."
              }
            ]
          }
        ]
      }
    ]
  },

  // --- PAPER 3 OPTIONS ---
  "3A": {
    id: "3A",
    title: "The Causes and Origins of the First World War",
    paper: "Paper 3: Interpretations Question",
    focus: "Historiographical Analysis",
    weight: "20% of total A-Level",
    description: "Deconstruct the debate surrounding responsibility for WWI. Compare traditional views of German guilt with revisionist arguments about systemic factors.",
    syllabus: [
      {
        id: 1,
        title: "1. German Guilt vs. Shared Responsibility",
        subtitle: "Post-War to Modern Debates",
        sections: [
          {
            id: "1.1",
            title: "Schools of Historiographical Thought",
            blocks: [
              { type: 'text', content: "Historians have shifted from condemning Germany to examining collective European failures, and back again." },
              { type: 'list', items: [
                "The Fischer Thesis (1960s): Fritz Fischer argued Germany held sole responsibility, planning aggressive expansion to solve domestic crises.",
                "The Systemic Failure view: Lloyd George's description of nations 'sliding over the edge into the boiling cauldron of war' without intent.",
                "Recent Revisionism: Christopher Clark's 'Sleepwalkers' thesis depicting European leaders acting blindly with shared blame."
              ] }
            ]
          }
        ],
        pastPapers: [
          {
            id: "3A-1",
            year: "June 2024",
            question: "Evaluate the interpretation that Germany's leaders actively planned and initiated an aggressive war in 1914.",
            link: "#",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Explain the central debate (Fischer vs. Clark). Set up your critical evaluation of the extract's claims.",
                hint: "Evaluate whether the provided extract supports the deliberate war planning hypothesis or the panic/defense reaction model.",
                template: "The historian in this extract argues that [_____________________]. This essay will evaluate this interpretation by [insert thesis]."
              }
            ]
          }
        ]
      }
    ]
  },
  "3B": {
    id: "3B",
    title: "The Holocaust",
    paper: "Paper 3: Interpretations Question",
    focus: "Historiographical Analysis",
    weight: "20% of total A-Level",
    description: "Analyze the historical debate regarding the origins of the Final Solution. Evaluate Intentionalist arguments against Functionalist (Structuralist) models.",
    syllabus: [
      {
        id: 1,
        title: "1. Intentionalism vs. Functionalism",
        subtitle: "The Final Solution Decision Process",
        sections: [
          {
            id: "1.1",
            title: "Deciding on Mass Murder",
            blocks: [
              { type: 'text', content: "Debate centers on when the decision to murder Europe's Jews was taken and how central Hitler's personal plan was." },
              { type: 'list', items: [
                "Intentionalists (e.g., Lucy Dawidowicz): Argue Hitler had a master plan since 1919 and steadily worked toward it.",
                "Functionalists (e.g., Hans Mommsen): Argue the Holocaust evolved 'cumulatively' due to radicalization of the Nazi bureaucracy and war pressures.",
                "The Wannsee Conference (1942): Coordination of the industrial execution of the plan, rather than its initial creation."
              ] }
            ]
          }
        ],
        pastPapers: [
          {
            id: "3B-1",
            year: "June 2024",
            question: "Evaluate the interpretation that the Holocaust arose from administrative radicalization rather than a long-standing master plan.",
            link: "#",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Summarize the extract's functionalist or intentionalist bias and state your thesis.",
                hint: "Look for keywords highlighting 'bureaucracy', 'war escalation', or 'Hitler's commands' in the source.",
                template: "The extract presents a [_____________________] interpretation. This essay will evaluate its convincibility."
              }
            ]
          }
        ]
      }
    ]
  },
  "3C": {
    id: "3C",
    title: "The Origins and Development of the Cold War",
    paper: "Paper 3: Interpretations Question",
    focus: "Historiographical Analysis",
    weight: "20% of total A-Level",
    description: "Explore the different historical schools of thought explaining the breakdown of the Grand Alliance after 1945, focusing on ideological and security divides.",
    syllabus: [
      {
        id: 1,
        title: "1. Traditional, Revisionist & Post-Revisionist Schools",
        subtitle: "1945–1953",
        sections: [
          {
            id: "1.1",
            title: "Explaining the Divide",
            blocks: [
              { type: 'text', content: "Historians' interpretations have shifted based on political contexts and the opening of Soviet archives." },
              { type: 'list', items: [
                "Orthodox/Traditionalist (e.g., Herbert Feis): Blamed Soviet expansionism and Stalin's aggressive ideological drive.",
                "Revisionist (e.g., William Appleman Williams): Placed responsibility on US economic expansionism and 'atomic diplomacy'.",
                "Post-Revisionist (e.g., John Lewis Gaddis): Focuses on mutual paranoia, structural security needs, and failures of diplomacy."
              ] }
            ]
          }
        ],
        pastPapers: [
          {
            id: "3C-1",
            year: "June 2024",
            question: "Evaluate the interpretation that US economic policies were the primary cause of the partition of Europe.",
            link: "#",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Identify the revisionist stance of the extract and set up your evaluation of its strengths.",
                hint: "Evaluate reference to the Marshall Plan, Truman Doctrine, and Soviet reactions.",
                template: "The historian argues that US economic diplomacy was the main driver. This essay will evaluate this by [insert thesis]."
              }
            ]
          }
        ]
      }
    ]
  },

  // --- PAPER 4 OPTIONS ---
  "4A": {
    id: "4A",
    title: "European History in the Interwar Years, 1919–1941",
    paper: "Paper 4: Depth Study",
    focus: "Advanced Historical Arguments",
    weight: "30% of total A-Level",
    description: "Evaluate the rise and control of authoritarian regimes in Italy, Germany, and the USSR, focusing on economic policies, social controls, and terror.",
    syllabus: [
      {
        id: 1,
        title: "1. Mussolini's Italy",
        subtitle: "1919–1929",
        sections: [
          {
            id: "1.1",
            title: "Rise to Power & Consolidation",
            blocks: [
              { type: 'text', content: "Social unrest (Biennio Rosso) and liberal state weakness paved the way for Fascist rise." },
              { type: 'list', items: [
                "The March on Rome (1922): Mussolini appointed Prime Minister under royal pressure.",
                "The Matteotti Crisis (1924): The murder of socialist deputy Matteotti, leading to the establishment of the dictatorship.",
                "Economic battles: Battle for Grain and Battle for the Lira to project national strength."
              ] }
            ]
          }
        ],
        pastPapers: [
          {
            id: "4A-1",
            year: "June 2024",
            question: "How far did Mussolini rely on terror rather than popular support to maintain control over Italy in the 1920s?",
            link: "#",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Set up the thesis balancing coercion (OVRA, blackshirts) and consent (Lateran Pacts, propaganda).",
                hint: "Focus on how passive consent was achieved through economic reforms and the Catholic alliance, while terror targeted active political opposition.",
                template: "Mussolini's power was a blend of terror and consent. This essay argues that [insert thesis]."
              }
            ]
          }
        ]
      }
    ]
  },
  "4B": {
    id: "4B",
    title: "USA History, 1944–1992",
    paper: "Paper 4: Depth Study",
    focus: "Advanced Historical Arguments",
    weight: "30% of total A-Level",
    description: "Investigate post-war American society, focusing on the civil rights struggle, Cold War domestic policies, and economic challenges.",
    syllabus: [
      {
        id: 1,
        title: "1. The Civil Rights Movement",
        subtitle: "1954–1968",
        sections: [
          {
            id: "1.1",
            title: "Grassroots Struggle and Legislative Victories",
            blocks: [
              { type: 'text', content: "Legal challenges and mass non-violent protests dismantled Jim Crow segregation." },
              { type: 'list', items: [
                "Brown v. Board of Education (1954): Ruled school segregation unconstitutional.",
                "Direct actions: The Montgomery Bus Boycott (1955) and the March on Washington (1963).",
                "Legislative landmarks: The Civil Rights Act (1964) and Voting Rights Act (1965)."
              ] }
            ]
          }
        ],
        pastPapers: [
          {
            id: "4B-1",
            year: "June 2024",
            question: "To what extent did civil rights activists achieve legal and economic equality by 1968?",
            link: "#",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Define the difference between legal equality (Civil/Voting Rights Acts) and economic reality (slums, income gaps). State the thesis.",
                hint: "Deconstruct how legal equality was successfully won, but economic disparity remained persistent and led to riots in Northern cities.",
                template: "Activists achieved major legal victories, but economic change lagged. This essay argues that [insert thesis]."
              }
            ]
          }
        ]
      }
    ]
  },
  "4C": {
    id: "4C",
    title: "International History, 1945–1991",
    paper: "Paper 4: Depth Study",
    focus: "Advanced Historical Arguments",
    weight: "30% of total A-Level",
    description: "Analyze the global progression of the Cold War, containment strategy, detente, and the eventual collapse of the Soviet Union.",
    syllabus: [
      {
        id: 1,
        title: "1. Containment & Global Crises",
        subtitle: "1950–1975",
        sections: [
          {
            id: "1.1",
            title: "From Europe to Asia and the Americas",
            blocks: [
              { type: 'text', content: "The Cold War expanded from a European division to global proxy battles." },
              { type: 'list', items: [
                "Proxy conflicts: The Korean War (1950-53) and the Vietnam War (1955-75).",
                "Brinkmanship: The Cuban Missile Crisis (1962) which brought the superpowers close to nuclear war.",
                "Détente: The easing of tensions in the 1970s through agreements like SALT I."
              ] }
            ]
          }
        ],
        pastPapers: [
          {
            id: "4C-1",
            year: "June 2024",
            question: "How significant was the Cuban Missile Crisis in changing the nature of superpower relations?",
            link: "#",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Discuss the crisis of 1962 and thesis on whether it catalyzed cooperative conflict management (hotline, treaties).",
                hint: "Focus on how the fear of mutual destruction forced both Kennedy and Khrushchev to seek stabilization measures.",
                template: "The Cuban Missile Crisis of 1962 was a pivotal moment. This essay argues that [insert thesis]."
              }
            ]
          }
        ]
      }
    ]
  }
};

export default function CIEHistory() {
  const [activeTab, setActiveTab] = useState<string>("options");
  const [activeOption, setActiveOption] = useState<string | null>(null);
  const [activeTopicId, setActiveTopicId] = useState<number>(1);
  const [activeWritingGuide, setActiveWritingGuide] = useState<PastPaper | null>(null);

  const [selectedComponent, setSelectedComponent] = useState<string>("p1");
  const [calcScores, setCalcScores] = useState({ p1: 80, p2: 75, p3: 85, p4: 70 });
  const [essayQuestion, setEssayQuestion] = useState("");
  const [essayThesis, setEssayThesis] = useState("");
  const [essayType, setEssayType] = useState("extent");
  const [argumentsList, setArgumentsList] = useState(["", "", ""]);
  const [activeTimelineIndex, setActiveTimelineIndex] = useState(0);

  const cieComponents: Record<string, CIEComponent> = {
    p1: {
      id: "p1",
      name: "Paper 1: Document Question",
      weight: "20% of total A-Level (40% of AS)",
      duration: "1h 15m",
      marks: 40,
      focus: "Source Analysis & Evaluation",
      format: "Two compulsory questions on one historical theme. Question (a) asks you to compare two sources; Question (b) asks you to evaluate all four sources to test a historical hypothesis.",
      examTips: [
        "In Question (a), construct a balanced comparison highlighting both direct agreements and subtle disagreements in tone or perspective.",
        "In Question (b), evaluate the provenance (NOP: Nature, Origin, Purpose) of every source to decide its reliability and utility.",
        "Always group the sources clearly into those supporting the hypothesis and those challenging it."
      ]
    },
    p2: {
      id: "p2",
      name: "Paper 2: Outline Study",
      weight: "30% of total A-Level (60% of AS)",
      duration: "1h 45m",
      marks: 60,
      focus: "Structured Essays on Modern Europe / USA / International History",
      format: "Answer two questions from a choice of options. Each question is split into part (a) [10 marks] explaining why something happened, and part (b) [20 marks] analyzing how far or to what extent an argument holds true.",
      examTips: [
        "For Part (a), identify three distinct causes. Write one clear paragraph per cause explaining its direct contribution.",
        "For Part (b), construct a sustained, analytical essay. Use the PEEL structure (Point, Evidence, Explanation, Link) for each paragraph.",
        "Never just write a narrative. Keep evaluating the relative importance of different factors throughout the essay."
      ]
    },
    p3: {
      id: "p3",
      name: "Paper 3: Interpretations Question",
      weight: "20% of total A-Level",
      duration: "1h 15m",
      marks: 40,
      focus: "Historiographical Analysis",
      format: "One compulsory question. You are given an extract from a historian's writing on a core topic (e.g. Origins of the Cold War or The Holocaust) and must analyze and evaluate the historian's central interpretation.",
      examTips: [
        "Read the extract thoroughly to identify the core argument before starting to write.",
        "Identify the 'school of thought' the historian belongs to (e.g., Traditionalist, Revisionist, or Post-Revisionist for the Cold War).",
        "Support your analysis with specific evidence from the text and your own knowledge of historical debates."
      ]
    },
    p4: {
      id: "p4",
      name: "Paper 4: Depth Study",
      weight: "30% of total A-Level",
      duration: "1h 45m",
      marks: 60,
      focus: "Advanced Historical Arguments",
      format: "Answer two essay questions from a choice of options on specific modern depth studies (e.g., European History, USA History, or International History). Questions are worth 30 marks each.",
      examTips: [
        "CIE Paper 4 demands a highly mature level of analysis. Write a comprehensive introduction setting up a nuanced thesis.",
        "Incorporate deep historical evidence including specific statistics, key acts, names, and political terms.",
        "Engage with differing historical perspectives, explaining why some interpretations are more convincing than others."
      ]
    }
  };

  const selectedCompData = cieComponents[selectedComponent];

  const timelineData: TimelineEvent[] = [
    {
      year: "1789 (May)",
      title: "Assembly of the Estates-General",
      description: "King Louis XVI summons the three estates to solve the severe financial crisis, unlocking long-standing social tensions.",
      impact: "Reversed royal authority; third estate representatives demanded constitutional voting reform.",
      historiography: "Revisionists (e.g., Alfred Cobban) argue the crisis was political rather than a simple class struggle of bourgeoisie against nobles."
    },
    {
      year: "1789 (July)",
      title: "Storming of the Bastille",
      description: "Parisian citizens revolt and storm the Bastille fortress, representing the physical collapse of royal absolutism.",
      impact: "Transferred local power to the municipal National Guard and forced Louis XVI to recognize the National Assembly.",
      historiography: "Marxist historians (e.g., Georges Lefebvre) highlight this as a critical popular intervention that saved the revolution."
    },
    {
      year: "1793",
      title: "Execution of Louis XVI & The Terror",
      description: "The execution of the King and the rise of Robespierre's Committee of Public Safety plunges France into the Reign of Terror.",
      impact: "Drastic radicalization of the revolution; execution of over 17,000 alleged counter-revolutionaries.",
      historiography: "Francois Furet views the Terror not as an accidental response to foreign war, but as an inherent ideological drive of Jacobin ideology."
    },
    {
      year: "1799",
      title: "Napoleon's Coup of 18 Brumaire",
      description: "Napoleon Bonaparte overthrows the corrupt Directory regime and establishes the Consulate, ending the democratic republic.",
      impact: "Created a highly centralized administrative dictatorship, leading to the French Empire in 1804.",
      historiography: "Historians debate whether Napoleon consolidated the social achievements of 1789 or completely betrayed democratic revolutionary principles."
    }
  ];

  // Grade Boundaries and Calculator logic
  const calculateFinalGrade = () => {
    const weightedScore = 
      (calcScores.p1 * 0.2) + 
      (calcScores.p2 * 0.3) + 
      (calcScores.p3 * 0.2) + 
      (calcScores.p4 * 0.3);
    
    let grade = "E";
    let color = "text-red-500";
    if (weightedScore >= 80) { grade = "A*"; color = "text-edexcel"; }
    else if (weightedScore >= 70) { grade = "A"; color = "text-edexcel-dark"; }
    else if (weightedScore >= 60) { grade = "B"; color = "text-emerald-600"; }
    else if (weightedScore >= 50) { grade = "C"; color = "text-amber-600"; }
    else if (weightedScore >= 45) { grade = "D"; color = "text-orange-500"; }

    return { score: weightedScore.toFixed(1), grade, color };
  };

  const handleArgChange = (val: string, idx: number) => {
    const newArgs = [...argumentsList];
    newArgs[idx] = val;
    setArgumentsList(newArgs);
  };

  // Subpage rendering logic for selected options
  if (activeOption) {
    const option = optionsData[activeOption];
    const activeTopic = option.syllabus.find(t => t.id === activeTopicId) || option.syllabus[0];

    return (
      <div className="min-h-full bg-[#f4f8f9] text-[#1a2f3b] flex flex-col animate-in fade-in duration-500">
        {/* Header Block with Pearson Edexcel compliant coloring/accents */}
        <header className="px-6 py-8 md:px-12 border-b-4 border-edexcel-dark bg-gradient-to-r from-edexcel-dark to-edexcel text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <button 
                onClick={() => {
                  setActiveOption(null);
                  setActiveTopicId(1);
                }}
                className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 text-xs font-sans font-bold uppercase tracking-widest border border-white/20 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Syllabus options
              </button>
              <h1 className="text-2xl md:text-3xl font-black font-sans uppercase tracking-tight leading-none mt-2">
                Option {option.id}: {option.title}
              </h1>
              <p className="text-xs text-gray-200 font-sans tracking-wide">
                {option.paper} • {option.focus} • Weighting: {option.weight}
              </p>
            </div>
          </div>
        </header>

        {/* Mandatory GradeTracker Component */}
        <GradeTracker paperId={option.id} paperName={option.title} />

        {/* Sidebar split screen layout */}
        <div className="max-w-7xl w-full mx-auto px-4 md:px-6 py-8 flex-1 flex flex-col lg:flex-row gap-8">
          
          {/* Navigation Sidebar (lg:w-1/3 xl:w-1/4 as requested) */}
          <aside className="w-full lg:w-1/3 xl:w-1/4 shrink-0 space-y-4">
            <div className="p-5 bg-white border-2 border-edexcel-dark shadow-[4px_4px_0_0_#005a70]">
              <h3 className="font-sans text-[10px] uppercase tracking-widest font-black text-edexcel-dark mb-4">
                Syllabus Topics
              </h3>
              <div className="space-y-2 font-sans text-xs font-bold uppercase tracking-wider">
                {option.syllabus.map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => setActiveTopicId(topic.id)}
                    className={`w-full p-4 border text-left flex justify-between items-center transition-all cursor-pointer ${
                      activeTopic.id === topic.id
                        ? "bg-edexcel-dark text-white border-edexcel-dark"
                        : "bg-white text-[#1a2f3b] border-gray-200 hover:bg-edexcel-light hover:text-edexcel-dark"
                    }`}
                  >
                    <div>
                      <p className="text-[9px] opacity-75">Topic {topic.id}</p>
                      <p className="text-xs font-black mt-1 line-clamp-2 leading-tight">{topic.title.split(". ").slice(1).join(". ") || topic.title}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>
            
            <div className="p-5 bg-edexcel-light border-2 border-edexcel text-edexcel-dark shadow-[4px_4px_0_0_#007fa3] space-y-2">
              <Award className="w-6 h-6" />
              <h4 className="font-sans text-xs uppercase tracking-wider font-bold">Paper Focus</h4>
              <p className="text-[11px] font-serif leading-relaxed text-gray-700">
                {option.description}
              </p>
            </div>
          </aside>

          {/* Main Details Panel */}
          <main className="flex-1 bg-white border-2 border-edexcel-dark p-6 md:p-8 shadow-[6px_6px_0_0_#005a70] space-y-8 overflow-y-auto">
            <div className="border-b border-gray-100 pb-4">
              <span className="inline-block bg-edexcel text-white px-2 py-0.5 text-[9px] uppercase tracking-widest font-black mb-2">
                Topic {activeTopic.id} Outline
              </span>
              <h2 className="text-2xl font-black font-sans uppercase text-edexcel-dark leading-tight">
                {activeTopic.title}
              </h2>
              <p className="text-xs font-serif text-gray-500 italic mt-1">{activeTopic.subtitle}</p>
            </div>

            {/* Render Syllabus Content Sections */}
            <div className="space-y-6">
              {activeTopic.sections.map((section) => (
                <div key={section.id} className="space-y-4">
                  <h3 className="font-sans text-sm uppercase tracking-wider font-black text-edexcel-dark border-l-4 border-edexcel pl-3">
                    {section.title}
                  </h3>

                  <div className="space-y-4">
                    {section.blocks.map((block, idx) => {
                      if (block.type === 'text') {
                        return (
                          <p key={idx} className="text-sm font-serif leading-relaxed text-gray-700">
                            {block.content}
                          </p>
                        );
                      }

                      if (block.type === 'list') {
                        return (
                          <ul key={idx} className="space-y-2 pl-4">
                            {block.items.map((item, i) => (
                              <li key={i} className="flex gap-2.5 items-start text-sm font-serif text-gray-700">
                                <div className="w-1.5 h-1.5 bg-edexcel rounded-full mt-2 shrink-0"></div>
                                <div>{item}</div>
                              </li>
                            ))}
                          </ul>
                        );
                      }

                      if (block.type === 'examTip') {
                        return (
                          <div key={idx} className="border border-edexcel-dark bg-edexcel-light p-4 relative my-4">
                            <div className="absolute -top-3 left-4 bg-edexcel-dark text-white font-sans text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 flex items-center gap-1">
                              <Sparkles className="w-2.5 h-2.5 text-yellow-300" /> Exam Tip
                            </div>
                            <p className="text-xs font-medium font-sans leading-relaxed text-edexcel-dark">
                              {block.content}
                            </p>
                          </div>
                        );
                      }

                      if (block.type === 'keyTerm') {
                        return (
                          <div key={idx} className="bg-gray-50 p-4 border-l-4 border-edexcel-dark text-xs flex flex-col gap-1">
                            <span className="font-sans font-bold text-edexcel-dark uppercase tracking-wider">Key Term: {block.term}</span>
                            <span className="font-serif leading-relaxed text-gray-600">{block.definition}</span>
                          </div>
                        );
                      }

                      return null;
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Special Integration: French Revolution Interactive Timeline */}
            {activeOption === "2A" && activeTopic.id === 1 && (
              <div className="mt-8 pt-8 border-t border-gray-200 space-y-6">
                <h3 className="font-sans text-xs uppercase font-black text-edexcel-dark tracking-widest flex items-center gap-2">
                  <BookMarked className="w-4 h-4 text-edexcel" /> Interactive Timeline Study
                </h3>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 font-sans text-[10px] font-bold uppercase tracking-wider">
                  {timelineData.map((evt, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveTimelineIndex(idx)}
                      className={`p-3 border-2 text-left transition-all cursor-pointer ${
                        activeTimelineIndex === idx
                          ? "bg-edexcel text-white border-edexcel shadow-[2px_2px_0_0_#005a70]"
                          : "bg-white text-[#1a2f3b] border-gray-200 hover:bg-edexcel-light"
                      }`}
                    >
                      <span className="text-[9px] text-[#c5a059] block">{evt.year}</span>
                      <span className="font-black text-xs block mt-1 leading-tight line-clamp-1">{evt.title}</span>
                    </button>
                  ))}
                </div>

                <div className="bg-edexcel-light/40 border-2 border-edexcel p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <span className="font-sans text-[9px] uppercase font-bold tracking-widest text-[#c5a059] block">
                      Timeline Event Details
                    </span>
                    <h4 className="text-lg font-black font-sans uppercase text-edexcel-dark">
                      {timelineData[activeTimelineIndex].title}
                    </h4>
                    <p className="text-xs font-serif leading-relaxed text-gray-700">
                      {timelineData[activeTimelineIndex].description}
                    </p>
                  </div>
                  <div className="bg-white p-4 border border-edexcel/30 space-y-2">
                    <span className="font-sans text-[9px] uppercase font-bold tracking-widest text-edexcel-dark block">
                      Historiographical Debate
                    </span>
                    <p className="text-xs font-serif leading-relaxed text-gray-600 italic">
                      "{timelineData[activeTimelineIndex].historiography}"
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Past Exam Papers for active topic */}
            {activeTopic.pastPapers && activeTopic.pastPapers.length > 0 && (
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="font-serif text-xl font-black text-edexcel-dark mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-edexcel" /> Past Exam Questions
                </h3>
                <div className="space-y-4">
                  {activeTopic.pastPapers.map((paper) => (
                    <div key={paper.id} className="border border-gray-200 p-5 bg-gray-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div className="space-y-1.5 flex-1">
                        <span className="inline-block bg-white border border-gray-300 text-gray-500 px-2 py-0.5 text-[8px] font-sans font-bold uppercase tracking-widest">
                          {paper.year}
                        </span>
                        <p className="font-serif text-sm font-bold text-edexcel-dark leading-snug">
                          "{paper.question}"
                        </p>
                      </div>
                      <div className="flex gap-2 shrink-0 w-full md:w-auto">
                        {paper.writingGuide && (
                          <button
                            onClick={() => setActiveWritingGuide(paper)}
                            className="bg-edexcel text-white px-4 py-2 text-[10px] font-sans font-bold uppercase tracking-widest hover:bg-edexcel-dark transition-colors flex items-center justify-center gap-1.5 flex-1 md:flex-none cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Writing Guide
                          </button>
                        )}
                        <a 
                          href={paper.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-edexcel-dark text-white px-4 py-2 text-[10px] font-sans font-bold uppercase tracking-widest hover:bg-edexcel transition-colors flex items-center justify-center gap-1.5 flex-1 md:flex-none"
                        >
                          <Download className="w-3.5 h-3.5" /> Source
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Topic Navigation */}
            <div className="mt-8 pt-6 border-t border-gray-200 flex justify-end">
              {option.syllabus.findIndex(t => t.id === activeTopic.id) < option.syllabus.length - 1 && (
                <button
                  onClick={() => setActiveTopicId(option.syllabus[option.syllabus.findIndex(t => t.id === activeTopic.id) + 1].id)}
                  className="group inline-flex items-center gap-3 bg-edexcel-dark hover:bg-edexcel text-white px-5 py-3 text-xs font-sans font-bold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  <div className="text-right">
                    <p className="text-[8px] opacity-75 tracking-wider mb-0.5">Next Topic</p>
                    <p className="text-xs font-sans font-black">
                      {option.syllabus[option.syllabus.findIndex(t => t.id === activeTopic.id) + 1].title.split(". ").slice(1).join(". ")}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              )}
            </div>
          </main>
        </div>

        {/* Interactive Writing Guide Modal */}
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

  // Group options by paper for the Options Hub landing page
  const p1Options = Object.values(optionsData).filter(opt => opt.id.startsWith("1"));
  const p2Options = Object.values(optionsData).filter(opt => opt.id.startsWith("2"));
  const p3Options = Object.values(optionsData).filter(opt => opt.id.startsWith("3"));
  const p4Options = Object.values(optionsData).filter(opt => opt.id.startsWith("4"));

  return (
    <div className="min-h-full bg-[#f4f8f9] text-[#1a2f3b] animate-in fade-in duration-500">
      
      {/* Premium CIE Header Block */}
      <header className="px-6 py-12 md:px-12 border-b-4 border-edexcel-dark bg-gradient-to-r from-edexcel-dark to-[#0d5265] text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 translate-x-20 -translate-y-20 select-none">
          <BookOpen className="w-[500px] h-[500px]" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-[#c5a059] text-edexcel-dark px-3.5 py-1 text-[10px] font-sans font-bold uppercase tracking-widest border border-white/20">
            <Compass className="w-3.5 h-3.5 text-edexcel-dark" /> Cambridge Assessment International Education
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-sans uppercase tracking-tight leading-none">
            CIE HISTORY <span className="text-[#c5a059] italic">9489</span>
          </h1>
          <p className="max-w-3xl text-sm md:text-base leading-relaxed text-gray-200 font-serif">
            Welcome to the CIE A-Level History Syllabus Guide. Explore curriculum options,
            analyze paper details, blueprint essay drafts, and master past exam papers.
          </p>

          {/* Quick tab controls with active states styled with Pearson branding colors */}
          <div className="flex flex-wrap gap-2 pt-6 font-sans text-xs font-bold uppercase tracking-widest">
            <button
              onClick={() => setActiveTab("options")}
              className={`px-5 py-3 transition-all border cursor-pointer ${
                activeTab === "options"
                  ? "bg-[#c5a059] text-edexcel-dark border-[#c5a059]"
                  : "bg-white/10 text-white border-white/20 hover:bg-white/20"
              }`}
            >
              Syllabus Options
            </button>
            <button
              onClick={() => setActiveTab("spec")}
              className={`px-5 py-3 transition-all border cursor-pointer ${
                activeTab === "spec"
                  ? "bg-[#c5a059] text-edexcel-dark border-[#c5a059]"
                  : "bg-white/10 text-white border-white/20 hover:bg-white/20"
              }`}
            >
              Specification Hub
            </button>
            <button
              onClick={() => setActiveTab("calc")}
              className={`px-5 py-3 transition-all border cursor-pointer ${
                activeTab === "calc"
                  ? "bg-[#c5a059] text-edexcel-dark border-[#c5a059]"
                  : "bg-white/10 text-white border-white/20 hover:bg-white/20"
              }`}
            >
              Grade Boundary Planner
            </button>
            <button
              onClick={() => setActiveTab("scaffold")}
              className={`px-5 py-3 transition-all border cursor-pointer ${
                activeTab === "scaffold"
                  ? "bg-[#c5a059] text-edexcel-dark border-[#c5a059]"
                  : "bg-white/10 text-white border-white/20 hover:bg-white/20"
              }`}
            >
              Essay Scaffolder
            </button>
            <button
              onClick={() => setActiveTab("french")}
              className={`px-5 py-3 transition-all border cursor-pointer ${
                activeTab === "french"
                  ? "bg-[#c5a059] text-edexcel-dark border-[#c5a059]"
                  : "bg-white/10 text-white border-white/20 hover:bg-white/20"
              }`}
            >
              Topic Demo (French Rev)
            </button>
          </div>
        </div>
      </header>

      {/* Main Core Body */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <AnimatePresence mode="wait">
          
          {/* TAB: SYLLABUS OPTIONS HUB */}
          {activeTab === "options" && (
            <motion.div
              key="options"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-12"
            >
              <div>
                <h2 className="font-serif italic text-3xl font-bold mb-2 text-edexcel-dark">CIE History Option Explorer</h2>
                <p className="text-sm text-gray-600 font-serif leading-relaxed max-w-3xl">
                  Select a syllabus option from the papers below to explore core topic outlines, past exam papers, writing templates, and interactive timelines.
                </p>
              </div>

              {/* Grouped by Paper */}
              <div className="space-y-10">
                
                {/* Paper 1 Section */}
                <div className="space-y-4">
                  <h3 className="font-sans text-xs uppercase tracking-widest font-black text-edexcel-dark border-b-2 border-edexcel pb-2 flex justify-between items-center">
                    <span>Paper 1 Options (Document Question)</span>
                    <span className="text-[10px] text-gray-500 font-bold font-serif italic lowercase">source analysis focus</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {p1Options.map((opt) => (
                      <OptionCard key={opt.id} opt={opt} onExplore={() => { setActiveOption(opt.id); setActiveTopicId(1); }} />
                    ))}
                  </div>
                </div>

                {/* Paper 2 Section */}
                <div className="space-y-4">
                  <h3 className="font-sans text-xs uppercase tracking-widest font-black text-edexcel-dark border-b-2 border-edexcel pb-2 flex justify-between items-center">
                    <span>Paper 2 Options (Outline Study)</span>
                    <span className="text-[10px] text-gray-500 font-bold font-serif italic lowercase">structured outline essays</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {p2Options.map((opt) => (
                      <OptionCard key={opt.id} opt={opt} onExplore={() => { setActiveOption(opt.id); setActiveTopicId(1); }} />
                    ))}
                  </div>
                </div>

                {/* Paper 3 Section */}
                <div className="space-y-4">
                  <h3 className="font-sans text-xs uppercase tracking-widest font-black text-edexcel-dark border-b-2 border-edexcel pb-2 flex justify-between items-center">
                    <span>Paper 3 Options (Interpretations Question)</span>
                    <span className="text-[10px] text-gray-500 font-bold font-serif italic lowercase">historiographical debate</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {p3Options.map((opt) => (
                      <OptionCard key={opt.id} opt={opt} onExplore={() => { setActiveOption(opt.id); setActiveTopicId(1); }} />
                    ))}
                  </div>
                </div>

                {/* Paper 4 Section */}
                <div className="space-y-4">
                  <h3 className="font-sans text-xs uppercase tracking-widest font-black text-edexcel-dark border-b-2 border-edexcel pb-2 flex justify-between items-center">
                    <span>Paper 4 Options (Depth Study)</span>
                    <span className="text-[10px] text-gray-500 font-bold font-serif italic lowercase">advanced depth studies</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {p4Options.map((opt) => (
                      <OptionCard key={opt.id} opt={opt} onExplore={() => { setActiveOption(opt.id); setActiveTopicId(1); }} />
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* TAB 1: SPECIFICATION EXPLORER */}
          {activeTab === "spec" && (
            <motion.div
              key="spec"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {/* Paper Selection sidebar */}
              <div className="space-y-4 lg:col-span-1">
                <div className="p-5 bg-white border-2 border-edexcel-dark shadow-[4px_4px_0_0_#005a70]">
                  <h3 className="font-sans text-xs uppercase tracking-widest font-black text-edexcel-dark mb-4">
                    CIE Exam Structure
                  </h3>
                  <div className="space-y-3 font-sans text-xs font-bold uppercase tracking-wider">
                    {Object.values(cieComponents).map((comp) => (
                      <button
                        key={comp.id}
                        onClick={() => setSelectedComponent(comp.id)}
                        className={`w-full p-4 border text-left flex justify-between items-center transition-all cursor-pointer ${
                          selectedComponent === comp.id
                            ? "bg-edexcel-dark text-white border-edexcel-dark"
                            : "bg-white text-[#1a2f3b] border-gray-200 hover:bg-edexcel-light"
                        }`}
                      >
                        <div>
                          <p className="text-[10px] opacity-75">{comp.focus}</p>
                          <p className="text-sm font-black mt-1">{comp.id.toUpperCase()}: {comp.name.split(":")[0]}</p>
                        </div>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-br from-edexcel-dark to-[#0d5265] text-white border-2 border-edexcel-dark shadow-[4px_4px_0_0_#005a70] space-y-3">
                  <Flame className="w-8 h-8 text-[#c5a059]" />
                  <h4 className="font-sans text-sm uppercase tracking-wider font-bold">AS vs. A2 Weighting</h4>
                  <p className="text-xs font-serif leading-relaxed text-gray-200">
                    Papers 1 and 2 comprise the entire AS Level component, contributing 50% to the total score. Papers 3 and 4 comprise the A2 Level components, providing the final 50% for the full A-Level.
                  </p>
                </div>
              </div>

              {/* Component Detail pane */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white border-2 border-edexcel-dark p-8 shadow-[6px_6px_0_0_#005a70] space-y-6">
                  <div className="border-b border-gray-100 pb-4">
                    <span className="inline-block bg-[#0d5265] text-white px-2.5 py-0.5 text-[9px] uppercase tracking-widest font-black mb-2">
                      {selectedCompData.focus}
                    </span>
                    <h2 className="text-3xl font-black font-sans uppercase text-edexcel-dark">
                      {selectedCompData.name}
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 font-sans text-xs uppercase tracking-wider border-b border-gray-100 pb-6">
                    <div className="p-3 bg-gray-50 border border-gray-100">
                      <p className="text-[10px] text-gray-400 font-bold">Total Weight</p>
                      <p className="text-sm font-black text-edexcel-dark mt-1">{selectedCompData.weight}</p>
                    </div>
                    <div className="p-3 bg-gray-50 border border-gray-100">
                      <p className="text-[10px] text-gray-400 font-bold">Exam Duration</p>
                      <p className="text-sm font-black text-edexcel-dark mt-1">{selectedCompData.duration}</p>
                    </div>
                    <div className="p-3 bg-gray-50 border border-gray-100 col-span-2 md:col-span-1">
                      <p className="text-[10px] text-gray-400 font-bold">Max Raw Marks</p>
                      <p className="text-sm font-black text-edexcel-dark mt-1">{selectedCompData.marks} Marks</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-sans text-xs uppercase font-black text-gray-400 tracking-wider">
                      Paper Format & Expectations
                    </h3>
                    <p className="text-base font-serif leading-relaxed text-gray-700">
                      {selectedCompData.format}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-gray-100">
                    <h3 className="font-sans text-xs uppercase font-black text-edexcel-dark tracking-widest flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#c5a059]" /> Core Exam Strategy Tips
                    </h3>
                    <div className="space-y-3">
                      {selectedCompData.examTips.map((tip, idx) => (
                        <div key={idx} className="flex gap-3 bg-gray-50 p-4 border-l-4 border-[#c5a059] text-sm text-[#1a2f3b]">
                          <span className="font-bold text-edexcel-dark font-sans">0{idx + 1}.</span>
                          <p className="font-serif leading-relaxed">{tip}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: GRADE BOUNDARY PLANNER */}
          {activeTab === "calc" && (
            <motion.div
              key="calc"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-white border-2 border-edexcel-dark p-8 shadow-[6px_6px_0_0_#005a70] space-y-8"
            >
              <div className="border-b border-gray-100 pb-4">
                <h2 className="text-3xl font-black font-sans uppercase text-edexcel-dark flex items-center gap-2">
                  <Calculator className="w-7 h-7 text-[#c5a059]" /> CIE Grade Boundary Planner
                </h2>
                <p className="text-sm font-serif text-gray-500 mt-1">
                  Input your targeted raw percentage score for each Paper component to estimate your final weighted A-Level boundary.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Score Input sliders */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between font-sans text-xs uppercase tracking-wider font-bold">
                      <span>Paper 1 (AS Source study - 20%)</span>
                      <span className="text-edexcel-dark">{calcScores.p1}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={calcScores.p1} 
                      onChange={(e) => setCalcScores({ ...calcScores, p1: parseInt(e.target.value) })}
                      className="w-full accent-edexcel-dark"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between font-sans text-xs uppercase tracking-wider font-bold">
                      <span>Paper 2 (AS Essays outline - 30%)</span>
                      <span className="text-edexcel-dark">{calcScores.p2}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={calcScores.p2} 
                      onChange={(e) => setCalcScores({ ...calcScores, p2: parseInt(e.target.value) })}
                      className="w-full accent-edexcel-dark"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between font-sans text-xs uppercase tracking-wider font-bold">
                      <span>Paper 3 (A2 Interpretations - 20%)</span>
                      <span className="text-edexcel-dark">{calcScores.p3}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={calcScores.p3} 
                      onChange={(e) => setCalcScores({ ...calcScores, p3: parseInt(e.target.value) })}
                      className="w-full accent-edexcel-dark"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between font-sans text-xs uppercase tracking-wider font-bold">
                      <span>Paper 4 (A2 Depth Study - 30%)</span>
                      <span className="text-edexcel-dark">{calcScores.p4}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={calcScores.p4} 
                      onChange={(e) => setCalcScores({ ...calcScores, p4: parseInt(e.target.value) })}
                      className="w-full accent-edexcel-dark"
                    />
                  </div>
                </div>

                {/* Score results displays */}
                <div className="bg-[#f4f8f9] p-8 border-2 border-dashed border-gray-300 flex flex-col justify-between items-center text-center">
                  <div className="space-y-2">
                    <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-edexcel-dark bg-white border px-3 py-1">
                      Estimated weighted total
                    </span>
                    <div className={`text-7xl font-sans font-black ${calculateFinalGrade().color} mt-4`}>
                      {calculateFinalGrade().grade}
                    </div>
                    <div className="font-sans text-xs font-bold uppercase tracking-wide text-gray-500">
                      Weighted Score: <span className="text-[#1a2f3b] font-black">{calculateFinalGrade().score}%</span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-200 mt-6 w-full text-xs font-serif leading-relaxed text-gray-500">
                    <p>
                      *Boundaries are models based on average historical CIE 9489 standards (A* = 80+, A = 70+, B = 60+, C = 50+).
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: ESSAY SCAFFOLDER */}
          {activeTab === "scaffold" && (
            <motion.div
              key="scaffold"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-white border-2 border-edexcel-dark p-8 shadow-[6px_6px_0_0_#005a70] space-y-6"
            >
              <div className="border-b border-gray-100 pb-4">
                <span className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 px-2 py-0.5 text-[9px] uppercase tracking-widest font-black mb-2 rounded-sm border border-purple-100">
                  <Sparkles className="w-3 h-3" /> CIE Essay Scaffolder
                </span>
                <h2 className="text-3xl font-black font-sans uppercase text-edexcel-dark">
                  CIE Essay Blueprint Builder
                </h2>
                <p className="text-sm font-serif text-gray-500 mt-1">
                  Construct a high-scoring structured essay outline tailored specifically to the CIE evaluation guidelines.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Inputs */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="font-sans text-[10px] uppercase font-bold tracking-widest text-edexcel-dark">Essay Question</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 'How far was the collapse of the Weimar Republic due to the Great Depression?'"
                      value={essayQuestion}
                      onChange={(e) => setEssayQuestion(e.target.value)}
                      className="w-full p-3 border-2 border-edexcel-dark font-serif text-sm focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-sans text-[10px] uppercase font-bold tracking-widest text-edexcel-dark">Essay Style</label>
                      <select 
                        value={essayType}
                        onChange={(e) => setEssayType(e.target.value)}
                        className="w-full p-3 border-2 border-edexcel-dark font-sans text-xs uppercase font-bold tracking-wider focus:outline-none bg-white"
                      >
                        <option value="extent">To what extent...</option>
                        <option value="agree">How far do you agree...</option>
                        <option value="importance">Relative Importance...</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-sans text-[10px] uppercase font-bold tracking-widest text-edexcel-dark">Thesis Statement</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 'Economic collapse triggered Weimar's fall, but institutional structures were already decayed.'"
                        value={essayThesis}
                        onChange={(e) => setEssayThesis(e.target.value)}
                        className="w-full p-3 border-2 border-edexcel-dark font-serif text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <label className="font-sans text-[10px] uppercase font-bold tracking-widest text-edexcel-dark block">
                      Three Main Analytical Arguments
                    </label>
                    <div className="space-y-2">
                      <input 
                        type="text" 
                        placeholder="Argument 1: (e.g. Hyperinflation and social unrest destroyed initial faith)"
                        value={argumentsList[0]}
                        onChange={(e) => handleArgChange(e.target.value, 0)}
                        className="w-full p-3 border border-gray-300 font-serif text-xs focus:border-edexcel focus:outline-none"
                      />
                      <input 
                        type="text" 
                        placeholder="Argument 2: (e.g. The constitutional loopholes allowed Hindenburg's rule by decree)"
                        value={argumentsList[1]}
                        onChange={(e) => handleArgChange(e.target.value, 1)}
                        className="w-full p-3 border border-gray-300 font-serif text-xs focus:border-edexcel focus:outline-none"
                      />
                      <input 
                        type="text" 
                        placeholder="Argument 3: (e.g. The Great Depression drove mass voting polarization to extremist parties)"
                        value={argumentsList[2]}
                        onChange={(e) => handleArgChange(e.target.value, 2)}
                        className="w-full p-3 border border-gray-300 font-serif text-xs focus:border-edexcel focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Scaffolding Output Preview */}
                <div className="bg-[#f4f8f9] border-2 border-edexcel-dark p-6 space-y-4 overflow-y-auto max-h-[400px]">
                  <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                    <span className="font-sans text-[9px] uppercase font-bold tracking-widest text-gray-500">
                      Live Blueprint Preview
                    </span>
                    <span className="font-sans text-[9px] uppercase font-bold tracking-widest bg-emerald-100 text-emerald-800 px-2 py-0.5">
                      CIE Format Aligned
                    </span>
                  </div>

                  <div className="space-y-4 text-xs font-serif">
                    <div>
                      <span className="font-sans font-bold text-[9px] uppercase text-[#c5a059] block">1. Focus Question</span>
                      <p className="text-sm font-bold text-edexcel-dark italic">
                        {essayQuestion || "Untitled Essay Draft..."}
                      </p>
                    </div>

                    <div>
                      <span className="font-sans font-bold text-[9px] uppercase text-[#c5a059] block">2. Introduction & Nuanced Thesis</span>
                      <p className="leading-relaxed text-gray-700 bg-white p-3 border border-gray-200">
                        {essayThesis ? `This essay will argue that ${essayThesis.toLowerCase()} Under the CIE 9489 framework, a highly balanced evaluation of multiple inter-connected factors is required.` : "Write your thesis statement on the left to see the outline form..."}
                      </p>
                    </div>

                    <div>
                      <span className="font-sans font-bold text-[9px] uppercase text-[#c5a059] block">3. Main Body Structure</span>
                      <ul className="space-y-2 mt-1">
                        {argumentsList.map((arg, idx) => (
                          <li key={idx} className="bg-white p-3 border border-gray-200 flex gap-2">
                            <span className="font-sans font-bold text-edexcel-dark">Para {idx+1}:</span>
                            <span className="text-gray-700">{arg || `Pending Argument ${idx+1} input...`}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="font-sans font-bold text-[9px] uppercase text-[#c5a059] block">4. Synthesis Conclusion Guidance</span>
                      <p className="leading-relaxed text-gray-600 bg-white p-3 border border-gray-200">
                        Conclude by directly addressing the question. Underline which factor was key and how different arguments synthesized (e.g. how economic distress acted as a catalyst on already weak institutional structures).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: TOPIC DEMO - FRENCH REVOLUTION */}
          {activeTab === "french" && (
            <motion.div
              key="french"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="bg-white border-2 border-edexcel-dark p-8 shadow-[6px_6px_0_0_#005a70] space-y-4">
                <span className="inline-block bg-[#c5a059] text-edexcel-dark px-2.5 py-0.5 text-[9px] uppercase tracking-widest font-black">
                  Paper 2 Outline Study Option
                </span>
                <h2 className="text-3xl font-black font-sans uppercase text-edexcel-dark">
                  Interactive Study: The French Revolution (1789-99)
                </h2>
                <p className="text-sm font-serif text-gray-500 leading-relaxed max-w-3xl">
                  Evaluate the key phases of the French Revolution, a core topic under the CIE Paper 2 specification. Learn to incorporate historiographical debates into your outline answers.
                </p>
              </div>

              {/* Timeline cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 font-sans text-xs uppercase tracking-widest">
                {timelineData.map((evt, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTimelineIndex(idx)}
                    className={`p-4 border-2 text-left transition-all cursor-pointer ${
                      activeTimelineIndex === idx
                        ? "bg-edexcel-dark text-white border-edexcel-dark shadow-[4px_4px_0_0_#c5a059]"
                        : "bg-white text-[#1a2f3b] border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    <span className="text-[10px] text-[#c5a059] font-bold block">{evt.year}</span>
                    <span className="font-black text-sm block mt-1 leading-tight">{evt.title}</span>
                  </button>
                ))}
              </div>

              {/* Highlight detail of active event */}
              <div className="bg-white border-2 border-edexcel-dark p-8 shadow-[6px_6px_0_0_#005a70] grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#c5a059]">
                      Historical Event Detail
                    </span>
                    <h3 className="text-2xl font-black font-sans uppercase text-edexcel-dark mt-1">
                      {timelineData[activeTimelineIndex].title}
                    </h3>
                  </div>

                  <p className="text-base font-serif leading-relaxed text-[#1a2f3b]">
                    {timelineData[activeTimelineIndex].description}
                  </p>

                  <div className="p-4 bg-gray-50 border-l-4 border-edexcel-dark font-serif text-sm">
                    <span className="font-sans text-[9px] uppercase font-bold tracking-widest text-edexcel-dark block mb-1">Revolutionary Impact</span>
                    {timelineData[activeTimelineIndex].impact}
                  </div>
                </div>

                <div className="bg-[#f4f8f9] border-2 border-[#c5a059] p-6 space-y-4">
                  <div className="flex items-center gap-2 border-b border-[#c5a059]/20 pb-3">
                    <BookMarked className="w-5 h-5 text-[#c5a059]" />
                    <span className="font-sans text-[10px] uppercase font-black tracking-widest text-edexcel-dark">
                      CIE Historiographical Debates
                    </span>
                  </div>

                  <p className="text-sm font-serif leading-relaxed text-gray-700 italic">
                    "{timelineData[activeTimelineIndex].historiography}"
                  </p>

                  <div className="pt-2 text-xs font-sans text-gray-500">
                    <span className="font-bold text-edexcel-dark uppercase tracking-wider block mb-1">How to utilize in exams:</span>
                    Integrate these interpretations in your Paper 2 Part (b) essays to demonstrate active historical evaluation and debate engagement.
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

    </div>
  );

}

// OptionCard Component for landing page list
function OptionCard({ opt, onExplore }: { opt: OptionData; onExplore: () => void }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group bg-white border-2 border-edexcel-dark p-6 shadow-[4px_4px_0_0_#005a70] hover:shadow-[6px_6px_0_0_#007fa3] transition-all flex flex-col justify-between"
    >
      <div>
        <div className="flex justify-between items-start mb-4">
          <span className="bg-edexcel text-white px-2 py-0.5 text-[9px] font-sans font-bold uppercase tracking-wider">
            Option {opt.id}
          </span>
          <span className="text-[9px] font-sans font-black text-gray-400 uppercase tracking-widest">
            {opt.syllabus.length} Topics
          </span>
        </div>
        <h3 className="font-sans font-black text-lg text-edexcel-dark mb-2 leading-snug group-hover:text-edexcel transition-colors font-serif">
          {opt.title}
        </h3>
        <p className="text-xs font-serif leading-relaxed text-gray-600 mb-6">
          {opt.description}
        </p>
      </div>

      <button
        onClick={onExplore}
        className="w-full bg-edexcel-dark text-white py-2.5 text-[10px] font-sans font-bold uppercase tracking-widest hover:bg-edexcel transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
      >
        Explore Option <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </motion.div>
  );
}
