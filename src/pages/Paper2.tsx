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
  ChevronUp,
  Presentation,
  Download,
  Edit3,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import WritingGuideModal, {
  WritingStep,
} from "../components/WritingGuideModal";
import GradeTracker from "../components/GradeTracker";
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
"2A": {
    id: "2A",
    title: "India, 1857\u20131948: The Raj to Partition",
    description: "Study the transition of the Indian subcontinent from a colony to independence. Understand the changing relationship between Britain and India, and the rising tide of Indian nationalism.",
    syllabus: [
      {
        id: 1,
        title: "1. The British Raj and Resistance",
        subtitle: "1857\u20131914",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "1.1",
            title: "Consolidation of British Rule",
            blocks: [
              { type: 'text', content: "The aftermath of the 1857 Rebellion led to direct Crown rule and significant administrative changes." },
              { type: 'list', items: [
                "The Government of India Act 1858: Abolished the East India Company, establishing direct Crown rule.",
                "Economic impact: India became a source of raw materials and a market for British goods. The drain of wealth theory.",
                "The Indian National Congress (1885): Initially a loyalist body, gradually evolving into a nationalist organisation."
              ] },
              { type: 'keyTerm', term: "The Raj", definition: "Crown rule in India from 1858 to 1947, administered by a Viceroy." }
            ]
          },
          {
            id: "1.2",
            title: "The Rise of Indian Nationalism",
            blocks: [
              { type: 'text', content: "Nationalist sentiment grew through cultural revival, political organisation, and resistance." },
              { type: 'list', items: [
                "The Swadeshi Movement (1905\u201311): Boycott of British goods following the Partition of Bengal.",
                "The Morley\u2011Minto Reforms (1909): Increased Indian representation but maintained communal electorates.",
                "The founding of the Muslim League (1906): Initially loyalist, aiming to protect Muslim political interests."
              ] },
              { type: 'examTip', content: "The Partition of Bengal (1905) transformed the Congress from a moderate pressure group into a mass movement." }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "2. The Gandhian Era",
        subtitle: "1915\u201339",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "2A-2-1",
            year: "June 2024",
            question: "How significant was the role of Mahatma Gandhi in the growth of Indian nationalism in the years 1915\u201334?",
            link: "/past-papers/paper-2/Option-2A/QP/June 2024 (IAL) QP 2A.pdf",
            writingGuide: [
              { title: "1. Introduction", instruction: "Define the timeframe (1915\u201334) and context of the nationalist movement. State your thesis.", hint: "Gandhi transformed the Congress from an elite debating society into a mass movement.", template: "This essay will argue that [insert your thesis statement here]." },
              { title: "2. The Case FOR: Gandhi\u2019s Leadership", instruction: "Discuss how Gandhi transformed the movement.", hint: "Satyagraha, Champaran (1917), Non\u2011Cooperation Movement (1920\u201322), Dandi Salt March (1930).", template: "On one hand, Gandhi\u2019s leadership was a critical factor..." },
              { title: "3. The Case AGAINST: Other Forces", instruction: "Analyse other factors contributing to nationalism.", hint: "Role of Tilak, Indian press, economic nationalism, impact of WWI.", template: "However, other nationalist forces were equally critical..." },
              { title: "4. Alternative Factor: British Policies", instruction: "Evaluate how British actions boosted nationalism.", hint: "Rowlatt Acts (1919), Amritsar Massacre (1919), Simon Commission boycott (1928).", template: "British policies often played into nationalist hands..." },
              { title: "5. Conclusion", instruction: "Synthesise the arguments.", hint: "Gandhi was the indispensable catalyst, but conditions were created by wider forces.", template: "In conclusion, while Gandhi was the most significant single factor..." }
            ]
          }
        ],
        sections: [
          {
            id: "2.1",
            title: "Gandhi and Mass Mobilisation",
            blocks: [
              { type: 'text', content: "Gandhi transformed the Congress into a mass movement through non\u2011violent civil disobedience (Satyagraha)." },
              { type: 'list', items: [
                "Early campaigns: Champaran (1917, indigo farmers), Kheda (1918, tax relief), Ahmedabad (1918, mill workers).",
                "The Amritsar Massacre (1919): General Dyer killed 379 unarmed civilians, radicalising moderate opinion.",
                "Non\u2011Cooperation Movement (1920\u201322): Boycott of British institutions; withdrawn after Chauri Chaura.",
                "The Dandi Salt March (1930): 240\u2011mile march to defy the British salt monopoly."
              ] },
              { type: 'keyTerm', term: "Satyagraha", definition: "Gandhi\u2019s philosophy of non\u2011violent resistance, winning over opponents through moral persuasion." }
            ]
          },
          {
            id: "2.2",
            title: "Constitutional Developments and Communal Tension",
            blocks: [
              { type: 'text', content: "The interwar period saw both constitutional progress and deepening Hindu\u2011Muslim divisions." },
              { type: 'list', items: [
                "Government of India Act (1919): Introduced dyarchy and expanded elected councils.",
                "Round Table Conferences (1930\u201332) and Government of India Act (1935): Provincial autonomy with elected governments.",
                "Jinnah and the Muslim League: The 1940 Lahore Resolution demanded separate states for Muslims."
              ] },
              { type: 'examTip', content: "The Government of India Act 1935 was disliked by all sides: too advanced for the British, insufficient for nationalists." }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "3. Partition and Independence",
        subtitle: "1939\u201347",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "3.1",
            title: "The Road to Partition",
            blocks: [
              { type: 'text', content: "The Second World War accelerated both independence and the partition of the subcontinent." },
              { type: 'list', items: [
                "The Cripps Mission (1942): Offered dominion status after the war; rejected by both Congress and the League.",
                "The Quit India Movement (1942): Congress launched mass civil disobedience; leaders were arrested.",
                "Jinnah\u2019s campaign for Pakistan: The Muslim League won most Muslim seats in the 1945\u201346 elections.",
                "The Cabinet Mission (1946): Proposed a federal India; breakdown of trust followed."
              ] },
              { type: 'keyTerm', term: "Quit India Movement", definition: "Congress\u2019s 1942 mass civil disobedience campaign demanding an end to British rule." }
            ]
          },
          {
            id: "3.2",
            title: "Independence and Partition",
            blocks: [
              { type: 'text', content: "Independence in August 1947 was accompanied by the largest mass migration in human history." },
              { type: 'list', items: [
                "Mountbatten Plan (3 June 1947): Announced early British withdrawal by August 1947.",
                "The Radcliffe Line: Hastily drawn border dividing Punjab and Bengal.",
                "Human cost: 10\u201312 million displaced, 1\u20132 million killed in communal violence.",
                "Assassination of Gandhi (30 Jan 1948): Killed by a Hindu nationalist."
              ] },
              { type: 'examTip', content: "Consider whether partition was inevitable or avoidable if earlier federal solutions had been accepted." }
            ]
          }
        ]
      }
    ]
  },
  "2B": {
    id: "2B",
    title: "China, 1900–76",
    description:
      "Examine China in a period of momentous change. Track the downfall of the Qing, the rise of the Guomindang, the civil war, and the sweeping transformations under Mao's Communist regime.",
    syllabus: [
      {
        id: 1,
        title: "1. Establishing Communist Rule",
        subtitle: "1949–57",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "2B-1-1",
            year: "June 2024",
            question:
              "How far do you agree that the Chinese Communist Party's consolidation of power in the years 1949–57 was primarily achieved through terror and repression?",
            link: "/past-papers/paper-2/Option-2B/QP/June 2024 (IAL) QP 2B.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction:
                  "Define the timeframe (1949-57). Identify the methods of consolidation (terror vs. popular support/reforms). State your thesis.",
                hint: "A strong thesis might argue that while terror (Three/Five Antis, suppression of counter-revolutionaries) eliminated opposition, genuine popular support from land reform and initial economic stabilization was equally crucial to their early survival.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Define, alternative interpretations suggest that the impact of Identify was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. The Role of Terror and Repression",
                instruction:
                  "Discuss the campaigns that eliminated political opposition and 'class enemies'.",
                hint: "Mention the 'Suppression of Counter-Revolutionaries' campaign (1950-51), the 'Three Antis' and 'Five Antis' (1951-52) targeting the bourgeoisie, and the Lao Gai (labor camps) system.",
                template: "On one hand, it is compelling to argue that The Role of Terror and Repression was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Mention, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title:
                  "3. The Hundred Flowers Campaign and Anti-Rightist Campaign",
                instruction:
                  "Analyze Mao's political maneuvering to eliminate intellectual opposition.",
                hint: "Discuss how the Hundred Flowers Campaign (1956) flushed out critics, leading directly to the Anti-Rightist Campaign (1957) which purged half a million intellectuals.",
                template: "On one hand, it is compelling to argue that The Hundred Flowers Campaign and Anti-Rightist Campaign was a critical factor. This is robustly supported by the evidence of Analyze Mao Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Hundred Flowers Campaign, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. Alternative Factor: Popular Support through Reform",
                instruction:
                  "Contrast terror with policies that genuinely secured mass support.",
                hint: "Focus on the Agrarian Reform Law (1950) that redistributed land to millions of peasants, securing rural loyalty. Also mention hyperinflation control and the popular Marriage Law (1950).",
                template: "On one hand, it is compelling to argue that Alternative Factor: Popular Support through Reform was a critical factor. This is robustly supported by the evidence of Contrast, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Focus, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction: "Synthesize the arguments into a final judgment.",
                hint: "Conclude that terror provided the structural reality of the one-party state, but early reforms provided the necessary foundational legitimacy among the masses, making 'terror' an incomplete explanation.",
                template: "In conclusion, while Synthesize played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              },
            ],
          },
        ],
        sections: [
          {
            id: "1.1",
            title: "Consolidating the New State",
            blocks: [
              {
                type: "text",
                content:
                  "Following victory in the Civil War, Mao Zedong and the CCP quickly moved to consolidate their control over the newly established People's Republic of China, destroying the remnants of nationalist support.",
              },
              {
                type: "list",
                items: [
                  "The creation of the state structure: The Common Program and the democratic centralism model.",
                  "The role of the PLA (People's Liberation Army) in maintaining control and 'reunifying' areas like Tibet and Xinjiang.",
                  "The campaign to suppress counter-revolutionaries (1950-51) targeting spies, underground GMD, and secret societies.",
                ],
              },
              {
                type: "keyTerm",
                term: "Democratic Centralism",
                definition:
                  "The Leninist principle where democratic discussion occurs at the base, but once a decision is made at the center, absolute obedience is required.",
              },
            ],
          },
          {
            id: "1.2",
            title: "Mass Campaigns and Terror",
            blocks: [
              {
                type: "text",
                content:
                  "Mao utilized mass mobilization campaigns to identify, terrorize, and eliminate 'class enemies' and capitalist influences.",
              },
              {
                type: "list",
                items: [
                  "The Three Antis Campaign (1951): Targeting corruption, waste, and bureaucracy within the party and government.",
                  "The Five Antis Campaign (1952): Targeting the national bourgeoisie (bribery, tax evasion, theft of state property, etc.).",
                  "The establishment of the Laogai system (re-education through labor camps).",
                ],
              },
              {
                type: "examTip",
                content:
                  "When discussing consolidation, ensure you weigh the balance between terror/coercion (the Antis campaigns) and genuine popular support derived from Land Reform.",
              },
            ],
          },
          {
            id: "1.3",
            title: "The Hundred Flowers Campaign",
            blocks: [
              {
                type: "text",
                content:
                  "In 1956, Mao encouraged intellectuals to offer constructive criticism of the Party ('Let a hundred flowers bloom').",
              },
              {
                type: "list",
                items: [
                  "The motivations: genuine desire for feedback vs. a trap to draw out enemies ('flushing the snakes from their holes').",
                  "The ensuing Anti-Rightist Campaign (1957) which persecuted over 500,000 intellectuals and stamped out all opposition.",
                  "The result: A politically silenced intellectual class, leading to a lack of expert advice during the Great Leap Forward.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: 2,
        title: "2. Agriculture and Industry",
        subtitle: "1950–62",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "2B-2-1",
            year: 'Jan 2024',
            question:
              "How accurate is it to say that the Great Leap Forward was a total economic and human disaster for China?",
            link: "/past-papers/paper-2/Option-2B/QP/January 2024 (IAL) QP 2B.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction:
                  "Define the Great Leap Forward (1958-62). Outline its aims (rapid simultaneous industrial and agricultural growth). Formulate your thesis.",
                hint: "It is widely considered one of the worst man-made disasters in history. Your thesis should likely agree it was a total disaster, though some minor infrastructural projects occurred.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Define, alternative interpretations suggest that the impact of Great Leap Forward was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. Agricultural Disaster and Famine",
                instruction:
                  "Detail the catastrophic failure in the countryside.",
                hint: "Discuss the People's Communes abolishing private property, Lysenkoism causing crop failures, and the 'Four Pests' campaign disrupting the ecosystem. The result was the Great Famine (estimated 30-50 million dead).",
                template: "On one hand, it is compelling to argue that Agricultural Disaster and Famine was a critical factor. This is robustly supported by the evidence of Detail, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Discuss, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. Industrial Failure",
                instruction:
                  "Analyze the failure of Mao's industrial strategies.",
                hint: "Discuss the 'Backyard Furnaces' campaign, which produced useless, brittle pig iron by destroying tools and distracting peasants from the harvest. State-owned enterprises suffered from a lack of technical expertise (purged in 1957).",
                template: "On one hand, it is compelling to argue that Industrial Failure was a critical factor. This is robustly supported by the evidence of Analyze, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Mao Discuss, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. The Political Climate and Refusal to Correct",
                instruction:
                  "Explain why the disaster was allowed to continue so long.",
                hint: "The Lushan Conference (1959): Peng Dehuai told the truth about the famine and was purged. The climate of fear (established by the Anti-Rightist campaign) meant local officials wildly inflated production figures.",
                template: "On one hand, it is compelling to argue that The Political Climate and Refusal to Correct was a critical factor. This is robustly supported by the evidence of Explain, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by The Lushan Conference, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction: "Reiterate the scale of the failure.",
                hint: "Conclude that it was undeniably a total disaster. The ideological prioritization of 'Red over Expert' resulted in economic ruin and unparalleled human tragedy, forcing Mao to temporarily retreat from frontline politics.",
                template: "In conclusion, while Reiterate played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              },
            ],
          },
        ],
        sections: [
          {
            id: "2.1",
            title: "Early Economic Policies and the First Five-Year Plan",
            blocks: [
              {
                type: "text",
                content:
                  "Initial attempts to stabilize the economy and follow the Soviet model of heavy industrialization.",
              },
              {
                type: "list",
                items: [
                  "The Agrarian Reform Law (1950): Violent redistribution of landlord property to the peasantry.",
                  "The gradual move to collectivization: Mutual Aid Teams (MATs) leading to Agricultural Producers' Cooperatives (APCs).",
                  "The First Five-Year Plan (1952-56): Soviet-backed focus on heavy industry, showing substantial economic targets were met.",
                ],
              },
            ],
          },
          {
            id: "2.2",
            title: "The Great Leap Forward (1958-62)",
            blocks: [
              {
                type: "text",
                content:
                  "Mao's ambitious and ultimately disastrous attempt to rapidly industrialise and collectivise Chinese agriculture simultaneously, breaking away from the Soviet model.",
              },
              {
                type: "list",
                items: [
                  "The creation of People's Communes: Abolition of private life, communal kitchens, and militarized labor.",
                  "Industrial fantasy: The 'Backyard Furnaces' producing useless steel to meet impossible quotas.",
                  "Lysenkoism, the 'Four Pests' campaign, and the resulting ecological collapse.",
                ],
              },
              {
                type: "keyTerm",
                term: "People's Communes",
                definition:
                  "Vast collective farms established during the Great Leap Forward where all private property was abolished to achieve pure communism.",
              },
            ],
          },
          {
            id: "2.3",
            title: "The Great Famine and Retreat",
            blocks: [
              {
                type: "text",
                content:
                  "The combination of bad weather, disastrous agricultural policies, and political fear led to the deadliest famine in human history.",
              },
              {
                type: "list",
                items: [
                  "Inflated crop reports by terrified local cadres led the state to requisition grain the peasants needed to survive.",
                  "The Lushan Conference (1959): Peng Dehuai speaks out and is purged, silencing all criticism.",
                  "The retreat: Liu Shaoqi and Deng Xiaoping take economic control, restoring private plots and financial incentives to recover the economy.",
                ],
              },
              {
                type: "examTip",
                content:
                  "Contrast the pragmatic economic approaches of Liu Shaoqi and Deng Xiaoping ('Black cat, white cat') with Mao's ideological obsession with class struggle.",
              },
            ],
          },
        ],
      },
      {
        id: 3,
        title: "3. The Cultural Revolution and its aftermath",
        subtitle: "1966–76",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "2B-3-1",
            year: "June 2023",
            question:
              "To what extent was the Cultural Revolution launched primarily as an attempt by Mao to regain political power?",
            link: "/past-papers/paper-2/Option-2B/QP/June 2023 (IAL) QP 2B.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction:
                  "Define the Cultural Revolution (1966-76). Identify the main motives: Mao's political survival vs. his ideological desire to renew continuous revolution. State your thesis.",
                hint: "A strong thesis posits that while ideological concerns about 'revisionism' were real to Mao, the launch was profoundly driven by his need to purge Liu Shaoqi, Deng Xiaoping, and regain the absolute power he lost after the Great Leap Forward.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Define, alternative interpretations suggest that the impact of Cultural Revolution was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. The Political Power Struggle",
                instruction:
                  "Argue for the premise: how was this a power grab?",
                hint: "Following the disastrous Great Leap Forward, Mao was sidelined while pragmatists (Liu, Deng) fixed the economy. Mao launched the CR to bypass the party structure entirely, using the youth to destroy his rivals at the top.",
                template: "On one hand, it is compelling to argue that The Political Power Struggle was a critical factor. This is robustly supported by the evidence of Argue, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Following, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. Ideological Motivation: Ideological Purity",
                instruction: "Evaluate Mao's genuine ideological fears.",
                hint: "Mao genuinely feared 'revisionism' (as he saw in Khrushchev's USSR). He believed the pragmatists' use of capitalist incentives was rotting the revolution and creating a new class of bureaucrats.",
                template: "On one hand, it is compelling to argue that Ideological Motivation: Ideological Purity was a critical factor. This is robustly supported by the evidence of Evaluate Mao Mao, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by [_____________________], which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. The Role of the Red Guards and the 'Four Olds'",
                instruction: "Discuss the societal goals of the movement.",
                hint: "The mobilization of the Red Guards against the 'Four Olds' (customs, culture, habits, ideas) shows it was also an attempt to fundamentally rewire Chinese society and permanently embed 'Mao Zedong Thought'.",
                template: "On one hand, it is compelling to argue that The Role of the Red Guards and the was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Red Guards, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction:
                  "Synthesize the political and ideological motives.",
                hint: "Conclude that the two are inextricably linked: Mao believed that only he represented true communism, therefore destroying his political rivals was viewed simultaneously as a necessary ideological purge.",
                template: "In conclusion, while Synthesize played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              },
            ],
          },
        ],
        sections: [
          {
            id: "3.1",
            title: "Origins of the Cultural Revolution",
            blocks: [
              {
                type: "text",
                content:
                  "Driven by paranoia about his fading legacy and the 'capitalist roaders' running the economy, Mao bypassed the party apparatus to launch a massive purge.",
              },
              {
                type: "list",
                items: [
                  "The power struggle post-Great Leap Forward: Mao vs. Liu Shaoqi and Deng Xiaoping.",
                  "The fear of Soviet-style 'revisionism' and the desire for continuous revolution.",
                  "The crucial role of the PLA (under Lin Biao) and Jiang Qing (Mao's wife) in preparing the ideological ground.",
                ],
              },
            ],
          },
          {
            id: "3.2",
            title: "The Red Guards and the Descent into Chaos",
            blocks: [
              {
                type: "text",
                content:
                  "Mao called upon the youth to 'Bombard the Headquarters', leading to nationwide anarchy, violence, and the destruction of heritage.",
              },
              {
                type: "list",
                items: [
                  "The mobilization of the Red Guards and the Cult of Mao (The Little Red Book).",
                  "The campaign to destroy the 'Four Olds' (Old Customs, Culture, Habits, and Ideas).",
                  "The persecution of teachers, intellectuals, and party officials (including the deaths of Liu Shaoqi and others).",
                ],
              },
              {
                type: "keyTerm",
                term: "Red Guards",
                definition:
                  "Fanatical student paramilitaries mobilized by Mao in 1966 to destroy perceived enemies of the revolution.",
              },
            ],
          },
          {
            id: "3.3",
            title: "Restoring Order and the Fall of Lin Biao",
            blocks: [
              {
                type: "text",
                content:
                  "As the Red Guards pushed China toward civil war, Mao was forced to use the military to restore order, leading to new power struggles.",
              },
              {
                type: "list",
                items: [
                  "The 'Up to the Mountains and Down to the Villages' campaign (rustication) to disperse the disruptive Red Guards.",
                  "The rise of Lin Biao as Mao's successor and his subsequent dramatic fall and death in 1971.",
                  "The factional struggles of the 1970s: The Gang of Four vs. the pragmatists (Zhou Enlai and Deng Xiaoping) leading up to Mao's death in 1976.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
"2C": {
    id: "2C",
    title: "Russia, 1917\u201391: From Lenin to Yeltsin",
    description: "Learn about the key political, social, and economic features of Communist rule in Russia over a broad timescale. Follow its rise to superpower status through to its ultimate decline and collapse.",
    syllabus: [
      {
        id: 1,
        title: "1. Communist Government in the USSR",
        subtitle: "1917\u201353",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "1.1",
            title: "Establishing the Dictatorship",
            blocks: [
              { type: 'text', content: "The Bolsheviks consolidated power through a combination of terror, political manoeuvring, and economic control." },
              { type: 'list', items: [
                "War Communism (1918\u201321): Nationalisation, grain requisitioning, and the Red Terror during the Civil War.",
                "The NEP (1921\u201328): Lenin\u2019s strategic retreat allowing limited private enterprise to revive the economy.",
                "The power struggle after Lenin: Stalin outmanoeuvred Trotsky, Zinoviev, and Bukharin to become sole leader.",
                "Stalinism: The Great Turn (1928), collectivisation, forced industrialisation, and the purges."
              ] },
              { type: 'keyTerm', term: "Great Purge", definition: "Stalin\u2019s campaign of political repression (1936\u201338) eliminating perceived opponents through show trials and executions." }
            ]
          },
          {
            id: "1.2",
            title: "Stalin\u2019s USSR: Industrialisation and Terror",
            blocks: [
              { type: 'text', content: "Stalin transformed the USSR into a superpower at immense human cost through successive Five\u2011Year Plans." },
              { type: 'list', items: [
                "The Five\u2011Year Plans: Rapid industrialisation focused on heavy industry. Steel production quadrupled but consumer goods were neglected.",
                "Collectivisation: Forced amalgamation of peasant farms into state and collective farms (kolkhozy). Resistance was brutally crushed.",
                "The Holodomor (1932\u201333): Man\u2011made famine in Ukraine caused by grain requisitioning, killing 3\u20135 million people.",
                "The Great Terror (1936\u201338): The NKVD arrested over 1.5 million people; approximately 700,000 were executed."
              ] },
              { type: 'examTip', content: "Stalin\u2019s industrialisation is one of the most debated historical questions: did the economic transformation justify the human cost of collectivisation and terror?" }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "2. Reform, Stagnation, and Collapse",
        subtitle: "1953\u201391",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "2C-2-1",
            year: "June 2024",
            question: "How far do you agree that Khrushchev\u2019s de\u2011Stalinisation was the most significant factor in changing the nature of the Soviet Union between 1953 and 1964?",
            link: "/past-papers/paper-2/Option-2C/QP/June 2024 (IAL) QP 2C.pdf",
            writingGuide: [
              { title: "1. Introduction", instruction: "Define de\u2011Stalinisation and set the context of Khrushchev\u2019s leadership (1953\u201364). State your thesis.", hint: "De-Stalinisation was significant but its effects were limited; Khrushchev\u2019s reforms were erratic.", template: "This essay will argue that [insert your thesis statement here]." },
              { title: "2. The Case FOR: Khrushchev\u2019s De\u2011Stalinisation", instruction: "Discuss how de\u2011Stalinisation changed the USSR.", hint: "Secret Speech (1956), release of prisoners, cultural thaw, decentralisation of economic management.", template: "On one hand, de\u2011Stalinisation was a critical factor..." },
              { title: "3. The Case AGAINST: Limits of Reform", instruction: "Examine the superficiality and contradictions of Khrushchev\u2019s reforms.", hint: "The Virgin Lands scheme failed, the Hungarian Uprising was crushed, the Berlin Crisis escalated tensions.", template: "However, the limits of reform were quickly exposed..." },
              { title: "4. Alternative Factor: The Sino\u2011Soviet Split", instruction: "Evaluate the impact of the split with China.", hint: "Competition for communist leadership, ideological rivalry, withdrawal of Soviet aid from China.", template: "The Sino\u2011Soviet split was an equally significant factor..." },
              { title: "5. Conclusion", instruction: "Synthesise the arguments.", hint: "Conclude that de-Stalinisation was significant but ultimately failed to fundamentally transform the Soviet system.", template: "In conclusion, while de\u2011Stalinisation was a genuine shift..." }
            ]
          }
        ],
        sections: [
          {
            id: "2.1",
            title: "Khrushchev\u2019s Thaw and Brezhnev\u2019s Stagnation",
            blocks: [
              { type: 'text', content: "After Stalin\u2019s death, the USSR experienced alternating periods of reform and conservative retrenchment." },
              { type: 'list', items: [
                "Khrushchev\u2019s Secret Speech (1956): Denounced Stalin\u2019s cult of personality at the 20th Party Congress, beginning de\u2011Stalinisation.",
                "The Virgin Lands Scheme (1954): Agricultural expansion into Kazakhstan; initial success followed by ecological failure.",
                "The Cuban Missile Crisis (1962): Khrushchev\u2019s brinkmanship brought the world to the nuclear edge.",
                "The Brezhnev Era (1964\u201382): The \u2018Era of Stagnation\u2019. Economic growth slowed, corruption flourished, and political dissent was crushed."
              ] },
              { type: 'keyTerm', term: "Era of Stagnation", definition: "The period of economic decline, political conservatism, and social apathy under Brezhnev (1964\u201382)." }
            ]
          },
          {
            id: "2.2",
            title: "Gorbachev and the Collapse of the USSR",
            blocks: [
              { type: 'text', content: "Mikhail Gorbachev\u2019s reform programme (Perestroika and Glasnost) unintentionally triggered the collapse of the Soviet system." },
              { type: 'list', items: [
                "Perestroika (Restructuring): Economic decentralisation and limited market reforms to revive the stagnant economy.",
                "Glasnost (Openness): Allowed public criticism of the government, releasing information about Stalin\u2019s crimes and the war in Afghanistan.",
                "The fall of the Berlin Wall (1989): Eastern Bloc revolutions swept away communist governments across Europe.",
                "The August Coup (1991): Hardline communists attempted a coup, failed, and Yeltsin emerged as the dominant leader. The USSR formally dissolved in December 1991."
              ] },
              { type: 'examTip', content: "Gorbachev\u2019s reforms are a classic historical irony: he intended to save communism but his reforms destroyed it. Consider whether structural collapse was inevitable by 1985." }
            ]
          }
        ]
      }
    ]
  },
"2D": {
    id: "2D",
    title: "South Africa, 1948\u20132014",
    description: "Learn about the creation of the apartheid state, the intense resistance it provoked, its eventual dismantling, and the challenges of creating a new, democratic South Africa.",
    syllabus: [
      {
        id: 1,
        title: "1. The Creation and Consolidation of Apartheid",
        subtitle: "1948\u201359",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "1.1",
            title: "The National Party and Apartheid Laws",
            blocks: [
              { type: 'text', content: "The election of the National Party in 1948 began the systematic implementation of apartheid, building on earlier segregationist policies." },
              { type: 'list', items: [
                "The Population Registration Act (1950): Classified all South Africans by race \u2014 White, Coloured, Indian, or African.",
                "The Group Areas Act (1950): Designated separate residential and business areas for each racial group, leading to mass forced removals.",
                "The Pass Laws: Required Black South Africans to carry reference books (passes) at all times, controlling movement and labour.",
                "The Bantu Education Act (1953): Created a separate, inferior education system for Black Africans."
              ] },
              { type: 'keyTerm', term: "Apartheid", definition: "An institutionalised system of racial segregation and discrimination in South Africa (1948\u201394), meaning \u2018apartness\u2019 in Afrikaans." }
            ]
          },
          {
            id: "1.2",
            title: "Early Resistance",
            blocks: [
              { type: 'text', content: "Opposition to apartheid emerged immediately, but was met with increasing state repression." },
              { type: 'list', items: [
                "The African National Congress (ANC) Youth League: Mandela, Tambo, and Sisulu pushed the ANC towards mass action.",
                "The Defiance Campaign (1952): Non\u2011violent protests against unjust laws; over 8,000 volunteers arrested.",
                "The Freedom Charter (1955): The Congress of the People adopted a vision of a non\u2011racial, democratic South Africa.",
                "The Treason Trial (1956\u201361): 156 activists arrested and charged with high treason; all were eventually acquitted."
              ] },
              { type: 'examTip', content: "The Freedom Charter\u2019s opening line \u2014 \u2018South Africa belongs to all who live in it\u2019 \u2014 became the foundational document of the anti\u2011apartheid movement." }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "2. Resistance and Repression",
        subtitle: "1960\u201389",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "2D-2-1",
            year: "June 2024",
            question: "How far do you agree that the Soweto Uprising of 1976 was the most significant turning point in the struggle against apartheid?",
            link: "/past-papers/paper-2/Option-2D/QP/June 2024 (IAL) QP 2D.pdf",
            writingGuide: [
              { title: "1. Introduction", instruction: "Define the context of the anti\u2011apartheid struggle by 1976. State your thesis on whether Soweto was the most significant turning point.", hint: "Soweto transformed the struggle from passive resistance to armed youth rebellion and attracted global attention.", template: "This essay will argue that [insert your thesis statement here]." },
              { title: "2. The Case FOR: Soweto as Turning Point", instruction: "Discuss the impact of the Soweto Uprising.", hint: "Youth revolt, spread across the country, international media coverage, UN sanctions intensified.", template: "On one hand, Soweto was a decisive turning point..." },
              { title: "3. The Case AGAINST: Sharpeville (1960)", instruction: "Evaluate Sharpeville as an alternative turning point.", hint: "69 killed in peaceful protest; led to banning of ANC and PAC; armed struggle began.", template: "However, Sharpeville (1960) can be seen as the original turning point..." },
              { title: "4. Alternative Factor: International Pressure", instruction: "Discuss the role of international sanctions and isolation.", hint: "Sports boycotts, arms embargo (1977), economic sanctions, and disinvestment campaigns.", template: "International pressure was also highly significant..." },
              { title: "5. Conclusion", instruction: "Synthesise the arguments.", hint: "Conclude that Soweto changed the internal dynamics but international pressure and economic isolation were equally vital.", template: "In conclusion, Soweto was the most visible internal turning point..." }
            ]
          }
        ],
        sections: [
          {
            id: "2.1",
            title: "Sharpeville and the Turn to Armed Struggle",
            blocks: [
              { type: 'text', content: "The Sharpeville Massacre of 1960 marked a decisive shift from non\u2011violent resistance to armed struggle." },
              { type: 'list', items: [
                "Sharpeville (21 March 1960): Police fired on peaceful pass law protestors, killing 69 and wounding 180. The world watched in horror.",
                "The banning of the ANC and PAC: The government outlawed all major anti\u2011apartheid organisations.",
                "Umkhonto we Sizwe (MK, \u2018Spear of the Nation\u2019): The ANC\u2019s armed wing was formed in 1961, with Mandela as its first commander.",
                "The Rivonia Trial (1963\u201364): Key ANC leaders were arrested and sentenced to life imprisonment, including Mandela."
              ] },
              { type: 'keyTerm', term: "Sharpeville Massacre", definition: "The 1960 killing of 69 peaceful anti\u2011pass law protestors by South African police, which turned the anti\u2011apartheid struggle international." }
            ]
          },
          {
            id: "2.2",
            title: "The Soweto Uprising and International Isolation",
            blocks: [
              { type: 'text', content: "The 1970s saw renewed resistance from a new generation, combined with growing international pressure." },
              { type: 'list', items: [
                "The Soweto Uprising (16 June 1976): Students protested against the compulsory use of Afrikaans in schools. Police killed hundreds. The revolt spread nationwide.",
                "The Biko Movement: Steve Biko\u2019s Black Consciousness philosophy inspired a new generation. He was killed in police custody in 1977.",
                "International sanctions: UN arms embargo (1977), sports boycotts (South Africa excluded from Olympics), and economic disinvestment campaigns.",
                "The Total Strategy: Botha\u2019s government attempted limited reforms (tri\u2011cameral parliament 1984) while intensifying repression."
              ] },
              { type: 'examTip', content: "The Soweto Uprising is a classic turning point debate: did it fundamentally change the struggle, or was it merely the most visible symptom of a deeper crisis in apartheid?" }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "3. The End of Apartheid and the New South Africa",
        subtitle: "1989\u20132014",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "3.1",
            title: "The Negotiated Transition",
            blocks: [
              { type: 'text', content: "The apartheid regime, facing internal insurrection and international isolation, chose negotiation over continued confrontation." },
              { type: 'list', items: [
                "F.W. de Klerk\u2019s reforms (1989\u201390): Legalised the ANC and opposition parties, released Mandela (Feb 1990), and unbanned the PAC.",
                "The CODESA talks (1991\u201392): Multi\u2011party negotiations for a new constitution. The threat of civil war from right\u2011wing Afrikaners and Inkatha.",
                "The 1994 election: The first fully democratic election. ANC won 62.7% of the vote. Mandela became the first Black President.",
                "The Truth and Reconciliation Commission (TRC): Chaired by Desmond Tutu, it investigated apartheid\u2011era human rights abuses in exchange for amnesty."
              ] },
              { type: 'keyTerm', term: "Truth and Reconciliation Commission", definition: "A restorative justice body established in 1995 to heal the nation by uncovering the truth about apartheid\u2011era crimes in exchange for amnesty." }
            ]
          },
          {
            id: "3.2",
            title: "Post\u2011Apartheid Challenges",
            blocks: [
              { type: 'text', content: "Post\u20111994 South Africa faced enormous challenges: inequality, AIDS, and the struggle for economic justice." },
              { type: 'list', items: [
                "The Reconstruction and Development Programme (RDP): Providing housing, water, electricity, and healthcare to millions.",
                "The Truth and Reconciliation Commission hearings: Uncovering the horrors of apartheid but criticised for trading justice for peace.",
                "Thabo Mbeki\u2019s presidency (1999\u20132008): Economic growth but controversy over HIV/AIDS denialism costing hundreds of thousands of lives.",
                "Jacob Zuma\u2019s presidency (2009\u20132018): Corruption scandals, state capture, and growing inequality despite a black middle class."
              ] },
              { type: 'examTip', content: "The TRC is a key debate: did the choice of amnesty over prosecution create a genuine national reconciliation, or did it simply allow perpetrators to escape justice?" }
            ]
          }
        ]
      }
    ]
  },
};

function KeyTermBlock({
  term,
  definition,
}: {
  key?: string | number;
  term: string;
  definition: ReactNode;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="my-6 border border-[#1A1A1A] bg-gray-50 p-5 lg:p-6 relative cursor-pointer group"
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="absolute -top-3 left-4 bg-[#1A1A1A] text-white font-bold uppercase tracking-widest text-[9px] px-2 py-1 flex items-center gap-1.5 z-10 transition-transform group-hover:scale-105">
        <BookOpen className="w-3 h-3" /> Key Term
      </div>

      <div className="flex justify-between items-center mt-1">
        <strong className="text-[15px] text-[#1A1A1A]">{term}</strong>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-gray-500 group-hover:text-[#C44D32] transition-colors" />
        </motion.div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: "auto", opacity: 1, marginTop: 12 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-[15px] leading-relaxed text-gray-800">
              {definition}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const listContainerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const listItemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};
export default function Paper2() {
  const navigate = useNavigate();
  const [activeOption, setActiveOption] = useState<string | null>(null);
  const [activeTopicId, setActiveTopicId] = useState<number>(1);
  const [activeWritingGuide, setActiveWritingGuide] =
    useState<PastPaper | null>(null);
  const [isHeaderCollapsed, setIsHeaderCollapsed] = useState(true);

  if (activeOption) {
    const option = optionsData[activeOption];
    const activeTopic =
      option.syllabus.find((t) => t.id === activeTopicId) || option.syllabus[0];

    return (
      <div className="flex flex-col h-full w-full animate-in fade-in duration-500 ease-out">
        <div className={`bg-[#F4F1EE] border-b border-[#1A1A1A] shrink-0 relative z-10 transition-all duration-300 ${isHeaderCollapsed ? "py-2.5 px-6 lg:px-10" : "p-6 lg:px-10"}`}>
          <div className="max-w-7xl mx-auto flex flex-col gap-2">
            <div className="flex justify-between items-center w-full">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveOption(null)}
                  className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-[#C44D32] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Options
                </button>
                {isHeaderCollapsed && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="hidden md:flex items-center gap-2 font-sans"
                  >
                    <span className="text-gray-300">|</span>
                    <span className="text-[10px] font-bold bg-[#1A1A1A] text-white px-1.5 py-0.5 uppercase tracking-widest">
                      Option {option.id}
                    </span>
                    <span className="font-serif text-sm font-bold text-[#1A1A1A]">
                      {option.title}
                    </span>
                  </motion.div>
                )}
              </div>

              <button
                onClick={() => setIsHeaderCollapsed(!isHeaderCollapsed)}
                className="flex items-center gap-1.5 font-sans text-[10px] font-bold uppercase tracking-widest text-edexcel hover:text-edexcel-dark transition-colors border border-edexcel/20 hover:border-edexcel px-2.5 py-1 bg-white"
              >
                {isHeaderCollapsed ? (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" /> Expand Banner
                  </>
                ) : (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" /> Minimize Banner
                  </>
                )}
              </button>
            </div>

            <AnimatePresence initial={false}>
              {!isHeaderCollapsed && (
                <motion.div
                  initial={{ height: 0, opacity: 0, marginTop: 0 }}
                  animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                  exit={{ height: 0, opacity: 0, marginTop: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                      <div className="inline-flex items-center gap-2 px-2 py-1 mb-4 border border-[#1A1A1A] font-sans text-[9px] font-bold uppercase tracking-widest bg-white">
                        <FileText className="w-3 h-3" /> Unit 2 Option {option.id}
                      </div>
                      <h1 className="text-[clamp(1.8rem,4vw,40px)] leading-[1] font-black tracking-tight text-[#1A1A1A]">
                        {option.title}
                      </h1>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                      className="flex gap-3 shrink-0 font-sans text-[9px] uppercase font-bold tracking-widest text-[#1A1A1A]"
                    >
                      <div className="border border-[#1A1A1A] px-4 py-3 bg-white flex flex-col items-center justify-center min-w-[80px]">
                        <span className="text-gray-500 mb-1">Time</span>
                        <span className="text-sm">2H 00M</span>
                      </div>
                      <div className="border border-[#1A1A1A] px-4 py-3 bg-[#1A1A1A] text-white flex flex-col items-center justify-center min-w-[80px]">
                        <span className="text-gray-400 mb-1">Marks</span>
                        <span className="text-sm text-[#C44D32]">50</span>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <GradeTracker paperId={option.id} paperName={option.title} collapsed={isHeaderCollapsed} />

        <div className="flex-1 flex flex-col lg:flex-row min-h-0 bg-white">
          {/* Sidebar */}
          <div className="w-full lg:w-1/3 xl:w-1/4 border-b lg:border-b-0 lg:border-r border-[#1A1A1A] flex flex-col bg-[#FDFCFB] overflow-y-auto shrink-0">
            <div className="p-4 lg:p-6 border-b border-[#1A1A1A] bg-[#1A1A1A] text-white shrink-0 sticky top-0 z-10">
              <h2 className="font-sans text-[10px] uppercase font-bold tracking-widest flex items-center gap-2">
                <Layers className="w-4 h-4" /> Syllabus Topics
              </h2>
            </div>

            <div className="flex-1 py-2">
              {option.syllabus.map((topic, index) => {
                const isActive = topic.id === activeTopicId;

                return (
                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    key={topic.id}
                    onClick={() => {
                      setActiveTopicId(topic.id);
                      setIsHeaderCollapsed(true);
                    }}
                    className={`w-full text-left px-6 py-5 border-b border-transparent hover:bg-[#F4F1EE] transition-colors relative group block ${
                      isActive ? "bg-[#F4F1EE]" : ""
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId={`activeIndicatorBreadth-${option.id}`}
                        className="absolute left-0 top-0 bottom-0 w-1 bg-[#C44D32]"
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 30,
                        }}
                      />
                    )}
                    <div
                      className={`font-sans text-[10px] font-bold uppercase tracking-widest mb-1 transition-colors ${isActive ? "text-[#C44D32]" : "text-gray-400"}`}
                    >
                      {topic.subtitle}
                    </div>
                    <h3
                      className={`font-serif text-lg font-bold leading-tight transition-colors ${isActive ? "text-[#1A1A1A]" : "text-gray-600 group-hover:text-[#1A1A1A]"}`}
                    >
                      {topic.title}
                    </h3>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Main Content */}
          <div className="w-full lg:w-2/3 xl:w-3/4 flex flex-col bg-white overflow-y-auto">
            <div className="max-w-4xl mx-auto w-full p-6 lg:p-12 pb-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTopicId}
                  id={`topic-content-${activeTopic.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <div className="mb-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                      <h2 className="text-3xl lg:text-4xl font-black font-serif tracking-tight text-[#1A1A1A]">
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
                              navigate("/slides", {
                                state: {
                                  course:
                                    activeOption === "2B"
                                      ? "china"
                                      : activeOption === "2A"
                                        ? "india"
                                        : "china",
                                },
                              })
                            }
                            className="bg-[#C44D32] border-2 border-[#C44D32] text-white px-4 py-2 font-black uppercase tracking-widest text-xs hover:bg-[#A33C25] hover:border-[#A33C25] flex items-center gap-2 shadow-[2px_2px_0_0_#8A3521] active:translate-y-0.5 active:shadow-[0_0_0_0_#8A3521] transition-all"
                          >
                            <Presentation className="w-4 h-4" /> View Slides
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="w-full h-px bg-gray-200" />
                  </div>

                  <div className="space-y-12">
                    {activeTopic.sections.map((section, sectionIdx) => (
                      <motion.div
                        key={section.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: sectionIdx * 0.1 }}
                      >
                        <h3 className="font-sans text-xl font-bold text-[#1A1A1A] mb-6 flex items-center gap-3">
                          <span className="bg-[#C44D32] text-white px-2 py-0.5 text-sm shrink-0">
                            {section.id}
                          </span>
                          {section.title}
                        </h3>

                        <div className="space-y-6 text-[#1A1A1A] font-sans">
                          {section.blocks.map((block, idx) => {
                            if (block.type === "text") {
                              return (
                                <p
                                  key={idx}
                                  className="text-base leading-relaxed text-gray-800"
                                >
                                  {block.content}
                                </p>
                              );
                            }

                            if (block.type === "list") {
                              return (
                                <motion.ul
                                  key={idx}
                                  variants={listContainerVariants}
                                  initial="hidden"
                                  animate="show"
                                  className="space-y-3 pl-2"
                                >
                                  {block.items.map((item, i) => (
                                    <motion.li
                                      key={i}
                                      variants={listItemVariants as any}
                                      className="flex gap-3 group"
                                    >
                                      <div className="w-1.5 h-1.5 bg-[#1A1A1A] rounded-full mt-2.5 shrink-0 group-hover:bg-[#C44D32] transition-colors"></div>
                                      <div className="text-base leading-relaxed text-gray-800">
                                        {item}
                                      </div>
                                    </motion.li>
                                  ))}
                                </motion.ul>
                              );
                            }

                            if (block.type === "examTip") {
                              return (
                                <motion.div
                                  key={idx}
                                  whileHover={{ y: -2 }}
                                  className="my-6 border border-[#C44D32] bg-[#FDF8F6] p-5 lg:p-6 relative transition-transform"
                                >
                                  <div className="absolute -top-3 left-4 bg-[#C44D32] text-white font-bold uppercase tracking-widest text-[9px] px-2 py-1 flex items-center gap-1.5">
                                    <Lightbulb className="w-3 h-3" /> Exam Tip
                                  </div>
                                  <p className="text-sm font-medium leading-relaxed text-[#C44D32]">
                                    {block.content}
                                  </p>
                                </motion.div>
                              );
                            }

                            if (block.type === "keyTerm") {
                              return (
                                <KeyTermBlock
                                  key={idx}
                                  term={block.term}
                                  definition={block.definition}
                                />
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
                          Past Exam Questions (Edexcel)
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
                        <div className="text-left">
                          <div className="font-sans text-[9px] font-bold uppercase tracking-widest text-gray-400 group-hover:text-white/70 mb-1 transition-colors">
                            Next Topic
                          </div>
                          <div className="font-serif font-bold text-sm">
                            {
                              option.syllabus[
                                option.syllabus.findIndex(
                                  (t) => t.id === activeTopicId,
                                ) + 1
                              ].title
                            }
                          </div>
                        </div>
                        <ArrowRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-1" />
                      </button>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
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

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500 ease-out p-6 lg:p-10 w-full overflow-y-auto">
      <div className="border-b border-[#1A1A1A] pb-12 mb-12">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-gray-500 mb-4">
          Unit 2: Breadth Study with Source Evaluation
        </p>
        <h1 className="text-[clamp(3rem,6vw,90px)] leading-[0.85] font-black tracking-tighter uppercase max-w-4xl">
          BREADTH & <br />{" "}
          <span className="italic text-[#C44D32]">SOURCES</span>
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed pt-6 font-sans font-light text-gray-700">
          Unit 2 requires broad knowledge and understanding over an extended
          timescale. You will answer source evaluation questions alongside
          thematic essays across key topic areas.
        </p>
      </div>

      <div className="max-w-7xl">
        <h2 className="font-serif italic text-3xl font-bold mb-8 text-[#1A1A1A]">
          Curriculum Options
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {Object.values(optionsData).map((opt) => (
            <div
              key={opt.id}
              className="group border-2 border-[#1A1A1A] bg-white p-8 shadow-[8px_8px_0_0_#1A1A1A] hover:translate-y-1 hover:shadow-[4px_4px_0_0_#1A1A1A] transition-all flex flex-col"
            >
              <div className="font-sans text-[10px] font-black tracking-widest text-[#C44D32] uppercase mb-4">
                Option {opt.id}
              </div>
              <h3 className="font-serif font-black text-2xl leading-tight text-[#1A1A1A] mb-4">
                {opt.title}
              </h3>
              <p className="font-sans text-sm text-gray-600 mb-8 flex-1 leading-relaxed">
                {opt.description}
              </p>
              <button
                onClick={() => {
                  setActiveOption(opt.id);
                  setActiveTopicId(1);
                }}
                className="w-full bg-[#1A1A1A] text-white py-3 font-sans text-xs font-bold uppercase tracking-widest hover:bg-[#C44D32] transition-colors"
              >
                Explore Topic
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
