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
  "3A": {
    id: "3A",
    title: "The USA, Independence to Civil War, 1763–1865",
    description:
      "Study the young United States through crucial developments. Explore the relationship between states, the issue of slavery, the problems of governing a democracy, and the path to the Civil War.",
    syllabus: [
      {
        id: 1,
        title: "1. The path to Independence",
        subtitle: "1763–76",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "3A-1-1",
            year: "June 2024",
            question: "How far do you agree that the Stamp Act crisis of 1765 was the key turning point in the outbreak of the American Revolution?",
            link: "/past-papers/paper-3/Option-3A/QP/June 2024 (IAL) QP 3A.pdf",
            writingGuide: [
              {
                title: "1. Introduction & Context",
                instruction: "Set the context of post-Seven Years' War tensions. Define the Stamp Act (1765) as the first direct internal tax. Formulate your thesis: Was it the primary turning point, or did later escalations or earlier policies matter more?",
                hint: "Your thesis should argue that the Stamp Act was the crucial *ideological* turning point that established 'no taxation without representation', but the *political and military* point of no return was reached later with the Coercive Acts of 1774.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Set, alternative interpretations suggest that the impact of Seven Years Your was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. The Case FOR the Stamp Act as the Turning Point",
                instruction: "Develop your argument on why the 1765 crisis fractured the imperial relationship.",
                hint: "Discuss how it united the colonies for the first time (Stamp Act Congress), created active resistance groups (Sons of Liberty), and crystallized the constitutional argument that Parliament had no right to tax colonies directly without their consent.",
                template: "On one hand, it is compelling to argue that The Case FOR the Stamp Act as the Turning Point was a critical factor. This is robustly supported by the evidence of Develop, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Discuss, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. The Case AGAINST: Earlier Factors (Salutary Neglect)",
                instruction: "Analyze the role of earlier policies and conditions.",
                hint: "Argue that the end of Salutary Neglect in 1763 (debt from Seven Years' War, Proclamation Line of 1763 restricting westward expansion) had already created deep resentment and a feeling of betrayed colonial rights.",
                template: "On one hand, it is compelling to argue that The Case AGAINST: Earlier Factors (Salutary Neglect) was a critical factor. This is robustly supported by the evidence of Analyze, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Argue, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. The Case AGAINST: Later Trigger Events (1773-75)",
                instruction: "Evaluate the role of later escalations in forcing military conflict.",
                hint: "Discuss the Boston Tea Party (1773), the harsh British reaction in the Coercive Acts (1774) which suspended Massachusetts' charter, and the outbreak of armed conflict at Lexington and Concord in 1775, which physically divided the empire.",
                template: "On one hand, it is compelling to argue that The Case AGAINST: Later Trigger Events (1773-75) was a critical factor. This is robustly supported by the evidence of Evaluate, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Discuss, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction: "Synthesize the arguments into a clear concluding judgment.",
                hint: "Conclude that the Stamp Act was the ideological point of no return, transforming colonial economic grievances into permanent constitutional opposition, while subsequent British coercion made reconciliation impossible.",
                template: "In conclusion, while Synthesize played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          }
        ],
        sections: [
          {
            id: "1.1",
            title: "Colonial resistance and the end of Salutary Neglect",
            blocks: [
              {
                type: "text",
                content:
                  "Following the French and Indian War, the British Empire shifted its colonial policy dramatically. Facing a massive national debt, Britain abandoned 'salutary neglect' in favor of direct taxation and strict enforcement of trade regulations, sparking an immediate and fierce ideological resistance from the American colonies.",
              },
              {
                type: "list",
                items: [
                  "The economic burden of Empire: The end of 'salutary neglect' and the impact of the 133 million pound debt from the Seven Years' War.",
                  "The Proclamation of 1763: Banning settlement west of the Appalachians, deeply angering colonists who felt they had earned the land.",
                  "The Stamp Act crisis (1765): The first direct, internal tax levied on the colonists. Escalated to mob violence orchestrated by the Sons of Liberty and the organized resistance of the Stamp Act Congress.",
                  "Ideological arguments: The profound constitutional debate surrounding 'No taxation without representation', derived from Locke's social contract and the historical rights of Englishmen.",
                  "The descent into violence: The Townshend Duties (1767) leading to the military occupation of Boston, which culminated in the Boston Massacre (1770).",
                  "The Boston Tea Party (1773) and the destruction of East India Company property.",
                  "The Coercive or 'Intolerable' Acts (1774): Intended to isolate and punish Massachusetts, these acts backfired entirely by uniting rural and urban colonists across all 13 colonies at the First Continental Congress.",
                  "The irreversible outbreak of armed conflict at Lexington and Concord (April 1775)."
                ],
              },
              {
                 type: "keyTerm",
                 term: "Salutary Neglect",
                 definition: "An unofficial British policy of non-enforcement of trade regulations on their American colonies during the 17th and 18th centuries, which allowed smuggling to thrive and fostered a profound sense of self-governance."
              },
              {
                 type: "examTip",
                 content: "Always analyze the interaction between economic grievances (like taxation and the disruption of smuggling) and ideological grievances (republicanism, rights of Englishmen). High-level essays balance these factors, showing how economic self-interest was often framed and elevated into constitutional principles."
              }
            ],
          },
        ],
      },
      {
        id: 2,
        title: "2. Independence and the Constitution",
        subtitle: "1776–89",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "3A-2-1",
            year: 'Jan 2024',
            question: "How significant was the French Alliance in securing the American victory in the War of Independence?",
            link: "/past-papers/paper-3/Option-3A/QP/January 2024 (IAL) QP 3A.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Set the context: The outbreak of the Revolutionary War and the declaration of independence. Mention the crucial American victory at Saratoga (1777) that convinced France to enter the war in 1778. State your thesis.",
                hint: "Your thesis should argue that French naval and financial intervention was absolutely indispensable in turning a colonial rebellion into a global war that Britain could not logistically support or win.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Set, alternative interpretations suggest that the impact of Revolutionary War was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. The Role of the French Alliance",
                instruction: "Detail the direct contributions of France to the American victory.",
                hint: "Discuss the financial aid (loans and subsidies), the supply of professional soldiers under Lafayette and Rochambeau, and most importantly, the French Navy, which neutralized British control of the seas and forced the surrender of Cornwallis at Yorktown (1781).",
                template: "On one hand, it is compelling to argue that The Role of the French Alliance was a critical factor. This is robustly supported by the evidence of Detail, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by France, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. Alternative Factor: American Strengths & Washington's Leadership",
                instruction: "Examine the role of domestic American factors.",
                hint: "Focus on George Washington's tactical strategy of attrition (keeping the Continental Army intact rather than winning set-piece battles), the resilience of the troops during the winter at Valley Forge, and the local knowledge of the patriot militias.",
                template: "On one hand, it is compelling to argue that Alternative Factor: American Strengths & Washington was a critical factor. This is robustly supported by the evidence of Examine, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by American, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. Alternative Factor: British Weaknesses & Logistics",
                instruction: "Analyze the difficulties Britain faced in prosecuting the war.",
                hint: "Discuss the enormous logistical challenge of fighting a war 3,000 miles across the Atlantic, the lack of coordination among British generals, and the inability to establish permanent control over the vast American interior despite capturing major ports.",
                template: "On one hand, it is compelling to argue that Alternative Factor: British Weaknesses & Logistics was a critical factor. This is robustly supported by the evidence of Analyze, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Britain, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction: "Provide a balanced final synthesis weighing the factors.",
                hint: "Conclude that while American resilience and British mistakes created the opportunity, it was the French Alliance that supplied the professional military power and naval supremacy required to force a decisive British surrender.",
                template: "In conclusion, while Provide played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          }
        ],
        sections: [
          {
            id: "2.1",
            title: "The War of Independence and Building a Republic",
            blocks: [
              {
                type: "text",
                content:
                  "The journey from declaring independence to forming a stable, functioning federal government involved a grueling military struggle against a superpower, followed by a fragile and ultimately failed first attempt at a national constitution.",
              },
              {
                type: "list",
                items: [
                  "The tipping point of independence: Thomas Paine's mass-distributed pamphlet 'Common Sense' shined a light on republicanism, paving the way for Thomas Jefferson's drafting of the Declaration of Independence (1776).",
                  "The dynamics of the Revolutionary War: American militias fighting alongside the Continental Army against professional British regulars and Hessian mercenaries.",
                  "Military turning points: The Battle of Saratoga (1777) proving American resolve and securing the vital, indispensable French Alliance. This ultimately led to the crushing allied victory over Cornwallis at Yorktown (1781).",
                  "The failures of the Articles of Confederation (1781-1789): Designed to be deliberately extremely weak to avoid tyranny. The federal government possessed no executive branch and was denied the power to levy taxes or raise a national army.",
                  "The breaking point: Shays' Rebellion (1786) in Massachusetts exposed the severe vulnerability of the Articles, as the national government was powerless to stop an uprising of indebted farmers.",
                  "The Philadelphia Convention (1787): Called to revise the Articles, the delegates instead drafted an entirely new Constitution built on federalism and sweeping compromises.",
                  "Major Constitutional compromises: The Great Compromise (balancing proportional and equal state representation) and the Three-Fifths Compromise (allowing Southern states to count enslaved people to artificially inflate their power in Congress)."
                ],
              },
              {
                 type: "keyTerm",
                 term: "Articles of Confederation",
                 definition: "The original constitution of the US, ratified in 1781, which established a 'firm league of friendship' and an intentionally weak central government that could not impose taxes, leading to its eventual replacement."
              },
              {
                 type: "examTip",
                 content: "When evaluating the reasons for the American victory in the Revolutionary War, do not just focus on Washington's leadership or American resilience. It is crucial to evaluate the logistical difficulties Britain faced and the absolute necessity of French naval and financial intervention."
              }
            ],
          },
        ],
      },
      {
        id: 3,
        title: "3. Development of the USA",
        subtitle: "1789–1838",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "3A-3-1",
            year: "June 2023",
            question: "To what extent was the expansion of democracy in the years 1824–38 primarily due to the political leadership of Andrew Jackson?",
            link: "/past-papers/paper-3/Option-3A/QP/June 2023 (IAL) QP 3A.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Define the scope: The expansion of democracy (Universal White Male Suffrage) and the 'Era of the Common Man' (1824-38). State your thesis on Andrew Jackson's personal role versus broader structural and political trends.",
                hint: "Argue that while Andrew Jackson was the symbolic figurehead and main beneficiary of this political shift, the democratization of the franchise was primarily driven by state-level constitutional reforms and the emergence of the Second Party System.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Define, alternative interpretations suggest that the impact of Universal White Male Suffrage was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. The Case FOR: Jackson's Populist Leadership",
                instruction: "Show how Jackson actively promoted and shaped democratic changes.",
                hint: "Discuss his use of the 'Spoils System' to bring common supporters into government, his war on the Second Bank of the United States as an undemocratic elite monopoly, and his popular image as a self-made Westerner challenging the Eastern establishment.",
                template: "On one hand, it is compelling to argue that The Case FOR: Jackson was a critical factor. This is robustly supported by the evidence of Show, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Jackson, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. The Case AGAINST: State-Level Franchise Reforms",
                instruction: "Discuss the structural changes that occurred independently of Jackson.",
                hint: "Explain that the crucial shift to Universal White Male Suffrage—the removal of property-owning requirements for voting—was implemented at the state constitution level throughout the 1810s and 1820s, largely before Jackson took office in 1829.",
                template: "On one hand, it is compelling to argue that The Case AGAINST: State-Level Franchise Reforms was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Jackson, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. The Case AGAINST: Second Party System and Modern Campaigning",
                instruction: "Analyze the role of political parties in mobilizing voters.",
                hint: "Explain how the creation of the Democratic and Whig parties led to modern mass campaigning techniques (national conventions, political rallies, parades, and partisan newspapers) that dramatically increased voter turnout from 27% in 1824 to 78% by 1840.",
                template: "On one hand, it is compelling to argue that The Case AGAINST: Second Party System and Modern Campaigning was a critical factor. This is robustly supported by the evidence of Analyze, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Explain, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction: "Synthesize the individual's role against the structural changes.",
                hint: "Conclude that Andrew Jackson rode and consolidated the wave of mass democracy, but the structural reforms and party systems that enabled it were already well underway, making him the product rather than the sole creator of the democratic expansion.",
                template: "In conclusion, while Synthesize played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          }
        ],
        sections: [
          {
            id: "3.1",
            title: "Westward Expansion and Mass Democracy",
            blocks: [
              {
                type: "text",
                content:
                  "This chaotic era is characterized by aggressive territorial expansion, the violent state-sponsored displacement of Native Americans, and a radical democratization of the political system for white men, transitioning from elite rule to mass populism.",
              },
              {
                type: "list",
                items: [
                  "The First Party System: The bitter ideological divide between Alexander Hamilton's Federalists (favoring industry and a strong central state) and Jefferson's Democratic-Republicans (favoring agrarianism and states' rights).",
                  "The Louisiana Purchase (1803): President Jefferson doubled the national territory overnight, ensuring an agrarian future but guaranteeing conflict over the expansion of slavery.",
                  "The ideological engine of expansion: The concept of Manifest Destiny, the deeply held cultural belief that white Americans were divinely ordained to settle the entire North American continent.",
                  "Native American Resistance and Dispossession: The Indian Removal Act (1830) implemented under President Andrew Jackson, violently defying Supreme Court rulings and leading directly to the deadly Trail of Tears.",
                  "The ideological shift to Jacksonian Democracy: The transition from Jefferson's reliance on an educated, agrarian elite to Jackson's championing of the aggressive, uneducated 'common man' and mass political participation.",
                  "The rise of Universal White Male Suffrage: The almost total abolition of property requirements for voting among white men during the 1820s.",
                  "The Nullification Crisis (1832): Highlighting the dangerous, growing tension between extreme states' rights advocates (led by South Carolina) and federal supremacy (enforced by Andrew Jackson)."
                ],
              },
              {
                 type: "keyTerm",
                 term: "Manifest Destiny",
                 definition: "A 19th-century cultural doctrine holding that the expansion of the US throughout the American continents was both justified and inevitable, driven by a perceived divine providence and racial superiority."
              },
              {
                 type: "examTip",
                 content: "Ensure you evaluate Jacksonian Democracy critically. While it undeniably expanded democratic voting rights significantly for the common white man, it simultaneously ushered in the Spoils System, the aggressive removal of Native Americans, and a staunch defense of slavery."
              }
            ],
          },
        ],
      },
      {
        id: 4,
        title: "4. The House Divided & The Civil War",
        subtitle: "1838–1865",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "3A-4-1",
            year: "June 2024",
            question: "To what extent was the issue of the westward expansion of slavery the primary cause of the outbreak of the American Civil War?",
            link: "/past-papers/paper-3/Option-3A/QP/June 2024 (IAL) QP 3A.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Set the context: The massive territorial gains from the Mexican-American War (1848). Define the key question: Did the struggle over expanding slavery westward cause the war, or were other factors (tariffs, states' rights, cultural differences) more fundamental?",
                hint: "Your thesis should argue that the westward expansion of slavery was indeed the primary cause, because it repeatedly broke down national political parties and compromised federal systems, making a peaceful political solution impossible.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Set, alternative interpretations suggest that the impact of Mexican was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. The Case FOR: The Expansion of Slavery as the Central Engine of Crisis",
                instruction: "Show how the territorial expansion of slavery drove the political system to collapse.",
                hint: "Discuss how the acquisition of Mexican lands forced constant crises over territory. Detail the Compromise of 1850 (Fugitive Slave Act), the Kansas-Nebraska Act (1854) which repealed the Missouri compromise and caused 'Bleeding Kansas', the Dred Scott Decision (1857), and John Brown's raid.",
                template: "On one hand, it is compelling to argue that The Case FOR: The Expansion of Slavery as the Central Engine of Crisis was a critical factor. This is robustly supported by the evidence of Show, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Discuss, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. The Case AGAINST: Economic and Sectional Differences",
                instruction: "Analyze alternative economic and cultural explanations.",
                hint: "Address the argument that the war was caused by the clash between the industrial, tariff-protected North and the agrarian, free-trade South. Explain, however, how these economic interests were fundamentally intertwined with and dependent on the slave system.",
                template: "On one hand, it is compelling to argue that The Case AGAINST: Economic and Sectional Differences was a critical factor. This is robustly supported by the evidence of Analyze, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Address, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. The Case AGAINST: The Election of Lincoln and States' Rights",
                instruction: "Examine the immediate trigger of secession and the constitutional argument of States' Rights.",
                hint: "Discuss how the election of Abraham Lincoln in 1860 triggered Southern secession. Explain how the South framed their arguments in terms of 'States' Rights', but show that the specific 'right' they were defending was always the right to own and expand slavery.",
                template: "On one hand, it is compelling to argue that The Case AGAINST: The Election of Lincoln and States was a critical factor. This is robustly supported by the evidence of Examine, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by States Discuss, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction: "Synthesize the arguments into a definitive final judgment.",
                hint: "Conclude that westward expansion was the primary cause because it transformed slavery from a local, institutional reality into an urgent federal crisis—meaning the South had to expand slavery to maintain its parity in the Senate, which the North could not tolerate.",
                template: "In conclusion, while Synthesize played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          }
        ],
        sections: [
          {
            id: "4.1",
            title: "Sectionalism, Slavery Expansion, and Total War",
            blocks: [
              {
                type: "text",
                content:
                  "The fragile political compromises that had held the Union together regarding the expansion of slavery westward ultimately collapsed in the 1850s, leading directly to Southern secession and the bloodiest war in American history.",
              },
              {
                type: "list",
                items: [
                  "The explosive aftermath of the Mexican-American War (1846-1848): The acquisition of vast new Western territories immediately fractured the nation over whether slavery would be allowed to expand into them.",
                  "The Compromise of 1850: A desperate attempt to keep the peace that introduced the profoundly radicalizing Fugitive Slave Act, forcing Northerners to participate in the capture of escaped slaves.",
                  "The Kansas-Nebraska Act (1854): The catastrophic repeal of the Missouri Compromise line, introducing 'popular sovereignty' and leading directly to bloody guerrilla warfare known as 'Bleeding Kansas'.",
                  "The Dred Scott Decision (1857): An unparalleled Supreme Court ruling stating that African Americans could not be citizens and that Congress had no constitutional power to ban slavery in the territories.",
                  "Rising sectional violence: John Brown's fanatical raid on the federal armory at Harper's Ferry, convincing the South that Northerners sought to incite an armed slave rebellion.",
                  "The Election of Abraham Lincoln (1860): Winning the presidency on a platform of halting the expansion of slavery without securing a single Southern electoral vote, triggering the immediate secession of South Carolina.",
                  "The Civil War (1861-1865): The transformation of the conflict from a war to 'preserve the Union' into a revolutionary war to destroy slavery, marked critically by the Emancipation Proclamation (1863).",
                  "Union Victory: Driven by overwhelming industrial dominance, larger manpower reserves, and critical victories at Gettysburg and Vicksburg, culminating in Lee's surrender at Appomattox (1865)."
                ],
              },
              {
                 type: "keyTerm",
                 term: "Popular Sovereignty",
                 definition: "The political doctrine holding that the people of federal territories should uniquely decide for themselves whether their territories would enter the Union as free or slave states, completely abandoning federal legislative compromises."
              },
              {
                 type: "examTip",
                 content: "When answering questions on the causes of the Civil War, avoid getting bogged down purely in the timeline of events. You must critically analyze how the problem of *expanding* slavery into the west was the engine that continually broke down national political parties and fostered irreconcilable sectional identities."
              }
            ],
          },
        ],
      },
    ],
  },
"3B": {
    id: "3B",
    title: "The British Experience of Warfare, 1803\u20131945",
    description: "Explore the British experience of war through major overseas conflicts. Evaluate political leadership, military mobilisation, changing technologies of war, and public attitudes from the Napoleonic Wars to WWII.",
    syllabus: [
      {
        id: 1,
        title: "1. The Napoleonic Wars",
        subtitle: "1803\u201315",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "1.1",
            title: "Britain\u2019s Role in the Napoleonic Wars",
            blocks: [
              { type: 'text', content: "Britain\u2019s role in the Napoleonic Wars was defined by naval supremacy, financial power, and coalition diplomacy." },
              { type: 'list', items: [
                "The Royal Navy: Nelson\u2019s victory at Trafalgar (1805) established British naval dominance and prevented invasion.",
                "Economic warfare: The Continental System (Napoleon\u2019s blockade of Britain) and Britain\u2019s Orders in Council. Smuggling and the blockade\u2019s impact.",
                "The Peninsular War (1808\u201314): Wellington\u2019s campaign in Spain and Portugal, using supply lines and defensive tactics to grind down French forces.",
                "The Battle of Waterloo (1815): Wellington\u2019s victory, with Bl\u00fccher\u2019s Prussian support, ended the Napoleonic era."
              ] },
              { type: 'keyTerm', term: "Continental System", definition: "Napoleon\u2019s economic blockade of Britain (1806), banning European trade with Britain, which ultimately failed and damaged France\u2019s European allies." }
            ]
          },
          {
            id: "1.2",
            title: "Social and Political Impact",
            blocks: [
              { type: 'text', content: "The wars had a profound impact on British society, politics, and the economy." },
              { type: 'list', items: [
                "Financial cost: National debt rose from \u00a3228 million in 1793 to \u00a3876 million in 1815, leading to post-war austerity.",
                "The war economy: Industrial expansion to supply the military, agricultural enclosure, and rising food prices.",
                "Domestic unrest: Luddite machine-breaking (1811\u201316), the Peterloo Massacre (1819), and post-war radical agitation."
              ] },
              { type: 'examTip', content: "The Napoleonic Wars are a good example of \u2018total war\u2019 before the term was coined \u2014 they mobilised the entire economy and society, not just the military." }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "2. The First World War",
        subtitle: "1914\u201318",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "3B-2-1",
            year: "June 2024",
            question: "How far do you agree that the British government\u2019s decision to introduce conscription in 1916 was primarily a response to military necessity rather than political pressure?",
            link: "/past-papers/paper-3/Option-3B/QP/June 2024 (IAL) QP 3B.pdf",
            writingGuide: [
              { title: "1. Introduction", instruction: "Set the context of Britain\u2019s volunteer army in 1914\u201315 and the crisis of 1916 (Somme). State your thesis.", hint: "Military necessity (casualties at the Somme) was the decisive factor, but political pressure from the press and Unionists was significant.", template: "This essay will argue that [insert your thesis statement here]." },
              { title: "2. The Case FOR: Military Necessity", instruction: "Argue that the scale of casualties made conscription unavoidable.", hint: "The Somme offensive, casualty rates exhausting volunteer recruitment, and the need for total mobilisation.", template: "On one hand, military necessity was the decisive factor..." },
              { title: "3. The Case AGAINST: Political Pressure", instruction: "Discuss political factors driving conscription.", hint: "Unionist pressure from the coalition government, the Times and Northcliffe press campaign, and the collapse of voluntary recruitment.", template: "However, political pressure from the press and coalition partners..." },
              { title: "4. The Derby Scheme and Its Failure", instruction: "Evaluate the intermediate step of voluntary attestation.", hint: "The Derby Scheme (1915) was a final attempt at voluntary recruitment that failed to provide sufficient numbers.", template: "The failure of the Derby Scheme proved that voluntarism could not meet the army\u2019s needs..." },
              { title: "5. Conclusion", instruction: "Weigh the factors.", hint: "Conclude that military necessity was the underlying cause but political pressure shaped the timing and nature of the legislation.", template: "In conclusion, while both factors were significant..." }
            ]
          }
        ],
        sections: [
          {
            id: "2.1",
            title: "The British Army and the Western Front",
            blocks: [
              { type: 'text', content: "The First World War saw the transformation of the British Army from a small professional force to a mass citizen army." },
              { type: 'list', items: [
                "The BEF (British Expeditionary Force): The \u2018Old Contemptibles\u2019 of 1914, a highly trained professional force.",
                "Kitchener\u2019s Army (1914\u201315): The massive volunteer recruitment campaign (\u2018Your Country Needs You\u2019) raised hundreds of thousands of men.",
                "Conscription (1916): The Military Service Act introduced compulsory military service for single men, extended to married men in 1916.",
                "Trench warfare: Life in the trenches, the Somme (1916), Passchendaele (1917), and the role of new technologies (machine guns, gas, tanks)."
              ] },
              { type: 'keyTerm', term: "Conscription", definition: "Compulsory military service introduced by the Military Service Act (January 1916) for single men aged 18\u201341, later extended to married men." }
            ]
          },
          {
            id: "2.2",
            title: "Total War on the Home Front",
            blocks: [
              { type: 'text', content: "The First World War required unprecedented mobilisation of the civilian population and economy." },
              { type: 'list', items: [
                "The Defence of the Realm Act (DORA, 1914): Gave the government sweeping powers over industry, transport, and civil liberties.",
                "The Ministry of Munitions (1915): Lloyd George\u2019s department controlled arms production, leading to the \u2018Shell Crisis\u2019 and complete reorganisation.",
                "Women in the workforce: Women worked in munitions factories (the \u2018Canary Girls\u2019), transport, and farming, contributing to the war effort.",
                "Rationing: Introduced in 1918 for sugar, meat, and butter, managed through the Ministry of Food."
              ] },
              { type: 'examTip', content: "The extent of government control during WWI (DORA, Ministry of Munitions, conscription) permanently changed the relationship between the British state and its citizens." }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "3. The Second World War",
        subtitle: "1939\u201345",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "3.1",
            title: "The Phoney War, Dunkirk, and the Blitz",
            blocks: [
              { type: 'text', content: "Britain\u2019s experience of WWII was defined by the challenge of Nazi Germany\u2019s military dominance and the resilience of the home front." },
              { type: 'list', items: [
                "The Phoney War (Sept 1939 \u2013 April 1940): Little military action; the period of waiting and preparation.",
                "Dunkirk evacuation (May\u2013June 1940): Operation Dynamo rescued 338,000 British and French troops from the beaches, portrayed as a heroic defeat.",
                "The Battle of Britain (July\u2013Oct 1940): The RAF defeated the Luftwaffe, preventing invasion. Churchill\u2019s \u2018Never was so much owed by so many to so few\u2019.",
                "The Blitz (Sept 1940 \u2013 May 1941): Sustained bombing of British cities, killing 43,000 civilians. London, Coventry, and other cities devastated."
              ] },
              { type: 'keyTerm', term: "The Blitz", definition: "The German bombing campaign against British cities (1940\u201341), aiming to break civilian morale. It killed 43,000 but strengthened public resolve." }
            ]
          },
          {
            id: "3.2",
            title: "Total War and the Welfare State",
            blocks: [
              { type: 'text', content: "The demands of total war transformed British society and laid the foundations for the post\u2011war welfare state." },
              { type: 'list', items: [
                "The Beveridge Report (1942): Proposed a comprehensive welfare state \u2014 social security, national health service, full employment.",
                "Rationing and austerity: Food rationing (introduced 1940), clothes rationing, the \u2018Dig for Victory\u2019 campaign, and the Women\u2019s Land Army.",
                "The experience of empire: The contribution of troops from the Empire (India, Africa, Caribbean) and the impact of the fall of Singapore (1942)."
              ] },
              { type: 'examTip', content: "The Beveridge Report is a key document: it was published in the middle of the war and reflected the belief that victory must bring social justice. It shaped post-war British politics for decades." }
            ]
          }
        ]
      }
    ]
  },
"3C": {
    id: "3C",
    title: "Germany: United, Divided and Reunited, 1870\u20131990",
    description: "Trace how Germany evolved as a new state undergoing dramatic shifts of fortune. Analyse its birth in 1871, democratic experiments, the Third Reich, Cold War division, and ultimate reunification.",
    syllabus: [
      {
        id: 1,
        title: "1. The Second Reich",
        subtitle: "1870\u20131914",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "1.1",
            title: "Bismarck and the Unification of Germany",
            blocks: [
              { type: 'text', content: "The creation of a unified German Empire in 1871 under Prussian leadership was the culmination of Bismarck\u2019s calculated wars and diplomacy." },
              { type: 'list', items: [
                "Bismarck\u2019s wars: The Danish War (1864), the Austro\u2011Prussian War (1866), and the Franco\u2011Prussian War (1870\u201371) created a unified Germany under Prussian leadership.",
                "The Constitution of 1871: The Kaiser (Emperor), Chancellor, and Bundesrat (federal council) dominated. The Reichstag was elected by universal male suffrage but had limited power.",
                "The Kulturkampf (1871\u201378): Bismarck\u2019s struggle against the Catholic Church to assert state authority.",
                "The Anti\u2011Socialist Laws (1878\u201390): Bismarck attempted to crush the growing socialist movement through repression while introducing welfare reforms (health insurance, old\u2011age pensions)."
              ] },
              { type: 'keyTerm', term: "Kulturkampf", definition: "Bismarck\u2019s \u2018culture struggle\u2019 against the Catholic Church (1871\u201378), aiming to subordinate church authority to state control." }
            ]
          },
          {
            id: "1.2",
            title: "Wilhelmine Germany",
            blocks: [
              { type: 'text', content: "After Bismarck\u2019s dismissal (1890), Kaiser Wilhelm II pursued a more aggressive foreign policy and faced growing domestic tensions." },
              { type: 'list', items: [
                "Wilhelm II\u2019s \u2018New Course\u2019: Dropped Bismarck\u2019s cautious alliances, pursued Weltpolitik (\u2018World Policy\u2019), and naval expansion to challenge Britain.",
                "Domestic tensions: The rise of the SPD (Social Democratic Party) as the largest party in the Reichstag by 1912, despite continued repression.",
                "Agrarian and industrial interests: The alliance of \u2018iron and rye\u2019 \u2014 industrialists and landowners \u2014 dominated German politics.",
                "The arms race: Anglo\u2011German naval rivalry, the Schlieffen Plan, and the system of alliances leading to the outbreak of WWI."
              ] },
              { type: 'examTip', content: "The extent to which Germany\u2019s aggressive foreign policy (Weltpolitik) was driven by domestic pressures (social imperialism) remains a major historiographical debate." }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "2. Weimar and Nazi Germany",
        subtitle: "1918\u201345",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "3C-2-1",
            year: "June 2024",
            question: "How far do you agree that the Weimar Republic was doomed from its inception in 1919?",
            link: "/past-papers/paper-3/Option-3C/QP/June 2024 (IAL) QP 3C.pdf",
            writingGuide: [
              { title: "1. Introduction", instruction: "Define \u2018doomed\u2019 and set the context of the Weimar Republic\u2019s foundation in 1919. State your thesis.", hint: "The Republic faced severe structural flaws but was not \u2018doomed\u2019 \u2014 it survived its early crises and enjoyed a period of genuine stability.", template: "This essay will argue that [insert your thesis statement here]." },
              { title: "2. The Case FOR: Doomed from Inception", instruction: "Argue that structural flaws made collapse inevitable.", hint: "Article 48, PR system, the Versailles \u2018Diktat\u2019, the \u2018stab in the back\u2019 myth, and elite opposition.", template: "On one hand, the Republic was burdened with fatal weaknesses..." },
              { title: "3. The Case AGAINST: Survival and Stability", instruction: "Argue that the Republic\u2019s survival until 1933 shows it was not doomed.", hint: "The \u2018Golden Twenties\u2019, Stresemann\u2019s achievements, the Locarno Treaties, and the survival of multiple crises.", template: "However, the Republic survived its early crises and achieved genuine stability..." },
              { title: "4. Alternative Factor: The Great Depression", instruction: "Discuss the role of the 1929 economic crisis.", hint: "The Wall Street Crash triggered the final crisis. Before 1929, the Republic was stabilising.", template: "The Great Depression was the decisive external shock that destroyed Weimar..." },
              { title: "5. Conclusion", instruction: "Synthesise the arguments.", hint: "Conclude that the Republic\u2019s flaws made it vulnerable but not inevitably doomed \u2014 it was the Depression that was fatal.", template: "In conclusion, the Republic\u2019s flaws were manageable until the Depression..." }
            ]
          }
        ],
        sections: [
          {
            id: "2.1",
            title: "The Weimar Republic",
            blocks: [
              { type: 'text', content: "The Weimar Republic (1919\u201333) was the boldest democratic experiment of its era, yet it fell to Nazism." },
              { type: 'list', items: [
                "Crisis years (1919\u201323): Political violence, hyperinflation, and the French occupation of the Ruhr.",
                "The \u2018Golden Twenties\u2019 (1924\u201329): Economic stabilisation (Dawes Plan), cultural flowering (Bauhaus), and Stresemann\u2019s foreign policy successes.",
                "The collapse (1929\u201333): The Great Depression, Br\u00fcning\u2019s austerity, the rise of the Nazis, and Hitler\u2019s appointment as Chancellor in January 1933."
              ] },
              { type: 'keyTerm', term: "Dawes Plan", definition: "A 1924 plan restructuring German reparations and providing American loans, leading to five years of economic recovery." }
            ]
          },
          {
            id: "2.2",
            title: "The Third Reich",
            blocks: [
              { type: 'text', content: "The Nazi regime (1933\u201345) transformed Germany into a totalitarian dictatorship and launched the Second World War." },
              { type: 'list', items: [
                "The Nazi dictatorship: Gleichschaltung (coordination), the Night of the Long Knives (1934), the SS state, and Hitler\u2019s cult of personality.",
                "Economic and social policy: Autarky, rearmament, the Four\u2011Year Plan, and the racial community (Volksgemeinschaft).",
                "Persecution and terror: The Nuremberg Laws (1935), Kristallnacht (1938), the concentration camp system, and the Final Solution.",
                "The Second World War (1939\u201345): Blitzkrieg, the turning point at Stalingrad (1943), and total defeat in 1945."
              ] },
              { type: 'examTip', content: "Hitler\u2019s Germany is a key debate: was Hitler a \u2018strong dictator\u2019 with a clear programme, or a \u2018weak dictator\u2019 presiding over a chaotic polycracy?" }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "3. Division and Reunification",
        subtitle: "1945\u201390",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "3.1",
            title: "The Two Germanies",
            blocks: [
              { type: 'text', content: "After 1945, Germany was divided into two states on the front line of the Cold War." },
              { type: 'list', items: [
                "The Federal Republic (FRG/West Germany): The \u2018Economic Miracle\u2019 under Adenauer, integration into NATO and the EEC, and the Basic Law (Grundgesetz).",
                "The German Democratic Republic (GDR/East Germany): A Soviet satellite state, the planned economy, the Stasi secret police, and the Berlin Wall (1961).",
                "Ostpolitik (1970s): Willy Brandt\u2019s policy of reconciliation with the East, recognising the GDR and the Oder\u2011Neisse line.",
                "Everyday life in divided Germany: Contrasting standards of living, political freedoms, and the role of the churches."
              ] },
              { type: 'keyTerm', term: "Ostpolitik", definition: "Willy Brandt\u2019s policy of normalising relations with East Germany, Poland, and the Soviet Union in the 1970s." }
            ]
          },
          {
            id: "3.2",
            title: "The Peaceful Revolution and Reunification",
            blocks: [
              { type: 'text', content: "The collapse of the GDR in 1989 and the rapid reunification of Germany in 1990 was one of the most dramatic events of the late 20th century." },
              { type: 'list', items: [
                "The Monday Demonstrations (1989): Peaceful protests in Leipzig and other East German cities demanding reform.",
                "The fall of the Berlin Wall (9 Nov 1989): A moment of spontaneous liberation as East Berliners streamed through checkpoints.",
                "Helmut Kohl\u2019s Ten\u2011Point Plan: The Chancellor seized the moment with a rapid reunification programme.",
                "The Two Plus Four Treaty (1990) and the Unification Treaty: Germany was formally reunited on 3 October 1990."
              ] },
              { type: 'examTip', content: "German reunification was remarkably rapid \u2014 less than a year from the fall of the Wall. Consider whether this speed created economic and social problems (the \u2018costs of unity\u2019) that persist today." }
            ]
          }
        ]
      }
    ]
  },
  "3D": {
    id: "3D",
    title: "Civil Rights and Race Relations in the USA, 1865–2009",
    description:
      "Trace the struggle for civil rights in the USA from the end of the Civil War to the election of Barack Obama. Understand the development of race relations, the impact of federal government, and the role of key activists.",
    syllabus: [
      {
        id: 1,
        title: "1. 'Free at last?'",
        subtitle: "1865–77",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "3D-1-1",
            year: "June 2024",
            question:
              "How far do you agree that the most significant obstacle to Black Americans achieving civil rights in the years 1865–77 was the actions of the Ku Klux Klan?",
            link: "/past-papers/paper-3/Option-3D/QP/June 2024 (IAL) QP 3D.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction:
                  "Define the timeframe (1865-77, Reconstruction). Identify the 'actions of the KKK' (violent opposition) vs other obstacles (Presidential opposition, Supreme Court, economic factors). Formulate your thesis.",
                hint: "A strong arguments is that while the KKK was the immediate violent enforcer, the fundamental lack of continuous federal support (e.g. Johnson's vetoes) was the deeper systemic obstacle.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Define, alternative interpretations suggest that the impact of Reconstruction was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. Exploring the Premise (The KKK)",
                instruction:
                  "Discuss how the KKK physically obstructed civil rights.",
                hint: "Mention political intimidation, lynchings, preventing Black Americans from voting, and enforcing social segregation in the immediate post-war era.",
                template: "On one hand, it is compelling to argue that Exploring the Premise (The KKK) was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Mention, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. Alternative Factor 1: Lack of Federal Commitment",
                instruction:
                  "Examine the role of the government as an obstacle.",
                hint: "Discuss President Andrew Johnson's opposition to Radical Reconstruction and the failure to provide '40 acres and a mule', leaving former slaves economically dependent.",
                template: "On one hand, it is compelling to argue that Alternative Factor 1: Lack of Federal Commitment was a critical factor. This is robustly supported by the evidence of Examine, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Discuss President Andrew Johnson, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. Alternative Factor 2: White Southern Recalcitrance",
                instruction:
                  "Look beyond just the KKK to broader white southern attitudes and actions.",
                hint: "Discuss the introduction of Black Codes (1865-66) which legally restricted freedoms before Reconstruction acts overrode them, and the eventual Compromise of 1877.",
                template: "On one hand, it is compelling to argue that Alternative Factor 2: White Southern Recalcitrance was a critical factor. This is robustly supported by the evidence of Look, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Discuss, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction:
                  "Weigh the relative significance of the KKK against federal/systemic factors.",
                hint: "Conclude that the KKK was a highly significant violent manifestation of white resistance, but the ultimate obstacle was the federal government's premature abandonment of Reconstruction in 1877.",
                template: "In conclusion, while Weigh played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              },
            ],
          },
        ],
        sections: [
          {
            id: "1.1",
            title: "Presidential vs Radical Reconstruction",
            blocks: [
              {
                type: "text",
                content:
                  "Following the Civil War, the government needed a plan to readmit Southern states and manage millions of newly freed slaves. This period faced immense political struggle.",
              },
              {
                type: "list",
                items: [
                  "Lincoln's 10% Plan and Johnson's lenient Presidential Reconstruction.",
                  "The Radical Republicans in Congress demanding civil rights protections.",
                  "The Military Reconstruction Act (1867) enforcing military rule over the South.",
                ],
              },
            ],
          },
          {
            id: "1.2",
            title: "Constitutional Amendments and Freedmen's Bureau",
            blocks: [
              {
                type: "text",
                content:
                  "Significant constitutional changes aimed to cement the rights of African Americans, supported by new federal agencies.",
              },
              {
                type: "list",
                items: [
                  "13th Amendment (1865): Abolished slavery.",
                  "14th Amendment (1868): Guaranteed citizenship and equal protection under the law.",
                  "15th Amendment (1870): Granted voting rights to Black men.",
                  "The Freedmen's Bureau (1865-1872): Provided food, housing, and established schools for freedmen.",
                ],
              },
              {
                type: "examTip",
                content:
                  "When evaluating the success of Reconstruction, contrast the immense constitutional progress (the amendments) with the temporary nature of the Freedmen's Bureau's success.",
              },
            ],
          },
          {
            id: "1.3",
            title: "White Reaction and the End of Reconstruction",
            blocks: [
              {
                type: "text",
                content:
                  "The progress of Reconstruction was met with fierce and violent opposition from Southern whites, ultimately leading to its collapse.",
              },
              {
                type: "list",
                items: [
                  "The rise of the Ku Klux Klan (1866) and the White League.",
                  "Black Codes (1865-1866) aimed at restricting African American freedom and forcing them into low-wage labor.",
                  "The Compromise of 1877: Rutherford B. Hayes withdrew the last federal troops from the South, marking the abandonment of Reconstruction.",
                ],
              },
              {
                type: "keyTerm",
                term: "Black Codes",
                definition:
                  "Restrictive laws designed to limit the freedom of African Americans and ensure their availability as a cheap labor force after slavery was abolished.",
              },
            ],
          },
        ],
      },
      {
        id: 2,
        title: "2. The triumph of Jim Crow",
        subtitle: "1883–1900",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "3D-2-1",
            year: 'Jan 2024',
            question:
              "To what extent did the Supreme Court hinder the progress of civil rights for Black Americans in the years 1883–c1900?",
            link: "/past-papers/paper-3/Option-3D/QP/January 2024 (IAL) QP 3D.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction:
                  "Acknowledge the prompt focusing on the Supreme Court between 1883 and 1900. Outline the thesis: The Court was highly significant in systematically dismantling the legal protections of Reconstruction.",
                hint: "Mention the overarching impact: transforming de facto segregation into de jure segregation.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Acknowledge, alternative interpretations suggest that the impact of Supreme Court was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. The Supreme Court's Hindrance",
                instruction:
                  "Provide specific case examples that blocked progress.",
                hint: "Crucial cases: The 1883 Civil Rights Cases (invalidated Civil Rights Act of 1875), Plessy v. Ferguson 1896 ('separate but equal'), and Williams v. Mississippi 1898 (allowing poll taxes/literacy tests).",
                template: "On one hand, it is compelling to argue that The Supreme Court was a critical factor. This is robustly supported by the evidence of Provide, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Crucial, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. Alternative Hindrance: State Governments",
                instruction:
                  "Contrast the federal courts with local state actions.",
                hint: "Southern states aggressively passed Jim Crow laws, utilizing loopholes permitted by the Supreme Court to legally disenfranchise Black voters (Grandfather clauses).",
                template: "On one hand, it is compelling to argue that Alternative Hindrance: State Governments was a critical factor. This is robustly supported by the evidence of Contrast, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Southern, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. Alternative Hindrance: Economic and Social Factors",
                instruction: "Consider the lived reality beyond the courts.",
                hint: "Sharecropping kept Black Americans in economic servitude. Socially, the epidemic of lynching (often ignored by law enforcement) created a climate of terror.",
                template: "On one hand, it is compelling to argue that Alternative Hindrance: Economic and Social Factors was a critical factor. This is robustly supported by the evidence of Consider, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Sharecropping, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction:
                  "Summarize how the Supreme Court interacts with other factors.",
                hint: "Conclude that the Supreme Court was the primary enabler of the 'Jim Crow' era, as they gave constitutional legitimacy to racist state actions and economic exploitation.",
                template: "In conclusion, while Summarize played a highly significant role in [_____________________], it was ultimately Supreme Court that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              },
            ],
          },
        ],
        sections: [
          {
            id: "2.1",
            title: "The Supreme Court and Legal Segregation",
            blocks: [
              {
                type: "text",
                content:
                  "The Supreme Court played a defining role in validating racial segregation and dismantling the protections of the 14th and 15th Amendments.",
              },
              {
                type: "list",
                items: [
                  "The 1883 Civil Rights Cases determining the 14th Amendment only prohibited state discrimination, not discrimination by individuals or private businesses.",
                  "Plessy v. Ferguson (1896): Legitimized the 'separate but equal' doctrine.",
                  "Williams v. Mississippi (1898): Validated the use of literacy tests and poll taxes.",
                ],
              },
              {
                type: "keyTerm",
                term: "Jim Crow Laws",
                definition:
                  "State and local laws that enforced racial segregation in the Southern United States, persisting until 1965.",
              },
            ],
          },
          {
            id: "2.2",
            title: "Disenfranchisement and Social Terror",
            blocks: [
              {
                type: "text",
                content:
                  "Southern states utilized legal loopholes and extralegal terror to completely remove African Americans from the political process.",
              },
              {
                type: "list",
                items: [
                  "Poll taxes, literacy tests, and Grandfather clauses designed exclusively to disenfranchise Black voters.",
                  "The epidemic of lynching as a tool of social control.",
                  "Ida B. Wells' anti-lynching crusade and journalism highlighting the atrocities.",
                ],
              },
              {
                type: "examTip",
                content:
                  "Always frame lynching not just as random violence, but as a systematic tool of terror used to maintain white supremacy and economic control.",
              },
            ],
          },
          {
            id: "2.3",
            title: "Black Responses: Washington vs. Du Bois",
            blocks: [
              {
                type: "text",
                content:
                  "Given the harsh realities of Jim Crow, Black leaders formed differing strategies for advancement.",
              },
              {
                type: "list",
                items: [
                  "Booker T. Washington: The 'Atlanta Compromise' (1895), emphasizing vocational education (Tuskegee Institute) and economic self-reliance over immediate political rights.",
                  "W.E.B. Du Bois: Demanded immediate civil rights and higher education for the 'Talented Tenth', later helping found the NAACP (1909).",
                ],
              },
            ],
          },
        ],
      },
      {
        id: 3,
        title: "3. The civil rights movement",
        subtitle: "1954–68",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "3D-3-1",
            year: "June 2023",
            question:
              "How far do you agree that Martin Luther King Jr. was the most important reason for the successes of the civil rights movement in the years 1954–68?",
            link: "/past-papers/paper-3/Option-3D/QP/June 2023 (IAL) QP 3D.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction:
                  "Contextualize the golden age of Civil Rights (1954-68). Introduce MLK's role versus other vital components (grassroots activists, federal government, other leaders). State your thesis.",
                hint: "A nuanced thesis: MLK was the crucial charismatic leader and unifying figurehead, but he relied entirely on grassroots mobilization and ultimately the intervention of the federal government.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Contextualize, alternative interpretations suggest that the impact of Civil Rights was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. Evaluating MLK's Contribution",
                instruction:
                  "Detail King's specific successes and methodology.",
                hint: "Focus on Montgomery Bus Boycott (1955), founding of SCLC, Birmingham campaign (1963) media strategy, the March on Washington, and the Selma campaign (1965).",
                template: "On one hand, it is compelling to argue that Evaluating MLK was a critical factor. This is robustly supported by the evidence of Detail King Focus, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Montgomery Bus Boycott, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. Grassroots Activism and Other Organizations",
                instruction:
                  "Highlight the indispensable role of the masses and local organizers.",
                hint: "Discuss SNCC (Student Nonviolent Coordinating Committee), the sit-ins, Freedom Rides (CORE), and how local people often initiated action before King arrived.",
                template: "On one hand, it is compelling to argue that Grassroots Activism and Other Organizations was a critical factor. This is robustly supported by the evidence of Highlight, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Discuss, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. The Federal Government & Supreme Court",
                instruction:
                  "Explore the legal and legislative framework that codified success.",
                hint: "Brown v. Board (1954) pre-dated King's prominence. LBJ's political maneuvering to pass the Civil Rights Act (1964) and Voting Rights Act (1965) was essential for real change.",
                template: "On one hand, it is compelling to argue that The Federal Government & Supreme Court was a critical factor. This is robustly supported by the evidence of Explore, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Brown, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction: "Synthesize the factors into a final judgement.",
                hint: "Conclude that MLK provided the essential moral vision and media spotlight, but he was not the sole reason; success required the synergy of grassroots pressure and federal legislative action.",
                template: "In conclusion, while Synthesize played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              },
            ],
          },
          {
            id: "3D-3-2",
            year: 'June 2021',
            question: "How far do you agree that the federal government was the most significant factor in advancing civil rights in the years 1954–1968?",
            link: "/past-papers/paper-3/Option-3D/QP/June 2021 (IAL) QP 3D.pdf",
            writingGuide: [
               { title: "1. Introduction", instruction: "Define the scope of civil rights advancements (desegregation, voting rights). Outline the tension between federal top-down action versus grassroots bottom-up pressure.", hint: "Thesis: Federal government provided the constitutional and legislative framework, but their hand was consistently forced by grassroots direct action." ,
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Define, alternative interpretations suggest that the impact of Outline was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
               { title: "2. The Supreme Court and Legal Precedent", instruction: "Discuss the role of the judiciary.", hint: "Focus heavily on the Warren Court - specifically Brown v. Topeka Board of Education (1954) and how it overturned Plessy v. Ferguson's 'separate but equal'." ,
                template: "On one hand, it is compelling to argue that The Supreme Court and Legal Precedent was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Focus, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
               { title: "3. Executive and Congressional Action", instruction: "Evaluate Presidential interventions and major legislation.", hint: "Eisenhower at Little Rock (1957); JFK's moral framing; LBJ pushing through the 1964 Civil Rights Act and 1965 Voting Rights Act. Their reluctance until pressured is key to note." ,
                template: "On one hand, it is compelling to argue that Executive and Congressional Action was a critical factor. This is robustly supported by the evidence of Evaluate Presidential, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Eisenhower, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
               { title: "4. The Catalyst Role of Grassroots Activism", instruction: "Argue that federal action was reactive.", hint: "Without the SCLC at Birmingham (1963) exposing Bull Connor's brutality, the 1964 Act wouldn't have passed. Without the March on Washington or Selma (1965), LBJ wouldn't have had the political capital." ,
                template: "On one hand, it is compelling to argue that The Catalyst Role of Grassroots Activism was a critical factor. This is robustly supported by the evidence of Argue, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Without, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
               { title: "5. Conclusion", instruction: "Bring the argument together.", hint: "Federal action was the indispensable structural mechanism for change, but grassroots activism was the vital engine that forced the government to act." ,
                template: "In conclusion, while Bring played a highly significant role in [_____________________], it was ultimately Federal that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          }
        ],
        sections: [
          {
            id: "3.1",
            title: "The Landscape of Segregation and Early Legal Battles",
            blocks: [
              {
                type: "text",
                content:
                  "In 1954, the USA was profoundly segregated. De jure segregation dominated the Deep South, while de facto segregation restricted African Americans economically and socially in the North.",
              },
              {
                type: "keyTerm",
                term: "De jure vs De facto Segregation",
                definition: "De jure segregation is enforced by law (Jim Crow laws in the South). De facto segregation occurs through societal conventions, economics, and residential patterns (e.g., Northern urban ghettos)."
              },
              {
                type: "list",
                items: [
                  "The NAACP (National Association for the Advancement of Colored People) pursued a long-term legal strategy led by Thurgood Marshall to dismantle 'separate but equal'.",
                  "Brown v. Board of Education of Topeka (1954): Chief Justice Earl Warren declared that 'separate educational facilities are inherently unequal', explicitly overturning Plessy v. Ferguson (1896).",
                  "White Resistance: The 'Southern Manifesto' (1956) was signed by 101 Southern congressmen vowing to resist integration by 'all lawful means'. Emmet Till's brutal murder (1955) highlighted the extreme violence upholding white supremacy.",
                  "Little Rock Nine (1957): President Eisenhower reluctantly federalized the National Guard to enforce the integration of Central High School in Arkansas, marking the first major federal military intervention in the South since Reconstruction."
                ],
              },
              {
                type: "examTip",
                content: "When discussing Supreme Court victories like Brown, always evaluate the difference between a legal ruling (de jure victory) and practical implementation (de facto change). Remember 'Brown II' stated integration must happen 'with all deliberate speed', a vague phrase that Southern states exploited to delay integration for years."
              }
            ],
          },
          {
            id: "3.2",
            title: "Boycotts, Sit-ins, and the Power of Direct Action",
            blocks: [
              {
                type: "text",
                content:
                  "While legal battles continued in courts, grassroots activists and new leaders initiated widespread non-violent direct action, fundamentally shifting the movement's center of gravity to the streets.",
              },
              {
                type: "list",
                items: [
                  "Montgomery Bus Boycott (1955-1956): Initiated by Rosa Parks' arrest and the Women's Political Council, this 381-day mass protest economically crippled the bus company. It propelled Martin Luther King Jr. to national prominence and led to the Browder v. Gayle ruling desegregating buses.",
                  "Formation of the SCLC (Southern Christian Leadership Conference) in 1957, utilizing black churches as organizing hubs.",
                  "The Greensboro Sit-ins (1960): Four black college students requested service at a segregated Woolworth's lunch counter. The tactic spread rapidly across the upper South, revitalizing the movement.",
                  "Formation of SNCC (1960): Ella Baker gathered student leaders to form the Student Nonviolent Coordinating Committee, promoting a more decentralized and impatient form of activism compared to SCLC."
                ],
              },
              {
                type: "keyTerm",
                term: "Non-Violent Direct Action",
                definition: "A tactical strategy (heavily influenced by Gandhi) that uses peaceful protests, boycotts, and civil disobedience to create a crisis or tension that forces the opposing power to negotiate."
              }
            ],
          },
          {
            id: "3.3",
            title: "Taking the Fight to the Deep South: Freedom Rides and Birmingham",
            blocks: [
              {
                 type: "text",
                 content: "In the early 1960s, activists directly challenged the federal government to enforce its own desegregation laws by provoking crises in the most staunchly racist areas of the Deep South."
              },
              {
                type: "list",
                items: [
                  "The Freedom Rides (1961): Organized by CORE (Congress of Racial Equality). An interracial group rode interstate buses through the South to test the Boynton v. Virginia ruling. They faced firebombing in Anniston and mob beatings in Montgomery, eventually forcing Attorney General Robert Kennedy to enforce interstate desegregation.",
                  "Albany Movement (1961-62): An early SCLC campaign that largely failed because local police chief Laurie Pritchett used mass arrests but avoided public violence, denying MLK the media spectacle needed for federal intervention.",
                  "Birmingham Campaign 'Project C' (1963): MLK and the SCLC targeted Birmingham, Alabama (often called 'Bombingham'). Police Commissioner Bull Connor used attack dogs and high-pressure fire hoses on marching youth. The horrifying television broadcasts horrified the nation and John F. Kennedy, making civil rights a pressing moral issue.",
                  "March on Washington for Jobs and Freedom (Aug 1963): Over 250,000 peacefully marched, showcasing maximum civil rights unity. MLK delivered his visionary 'I Have a Dream' speech, cementing his status as the moral leader of the movement."
                ]
              },
              {
                 type: "examTip",
                 content: "Contrast the failure of Albany with the success of Birmingham. MLK learned that his strategy completely relied on provoking a violent, televised reaction from white authorities to generate national outrage and force federal legislative intervention."
              }
            ],
          },
          {
            id: "3.4",
            title: "Legislative Triumphs and the Push for Voting Rights",
            blocks: [
              {
                type: "text",
                content:
                  "Following JFK's assassination, President Lyndon B. Johnson utilized the national mourning and his unmatched legislative mastery to push through the most significant civil rights laws of the century.",
              },
              {
                type: "keyTerm",
                term: "Civil Rights Act of 1964",
                definition: "Landmark legislation that prohibited discrimination on the basis of race, color, religion, sex, or national origin. It ended unequal application of voter registration requirements and racial segregation in schools, at the workplace, and in public accommodations."
              },
              {
                type: "list",
                items: [
                  "Mississippi Freedom Summer (1964): Organized heavily by SNCC (like Bob Moses). Volunteers travelled to Mississippi to register black voters and run 'Freedom Schools'. The murders of activists Chaney, Goodman, and Schwerner drew massive FBI attention.",
                  "Selma to Montgomery March (1965): Recognizing the 1964 Act did not secure voting rights, MLK targeted Selma, Alabama. The violent beatings of marchers on the Edmund Pettus Bridge on 'Bloody Sunday' were broadcast nationally.",
                  "Voting Rights Act of 1965: Passed rapidly in response to Selma. It banned literacy tests and provided federal preclearance and examiners for jurisdictions with histories of voter discrimination. By 1968, nearly 60% of eligible black voters in the South were registered (up from roughly 20% in 1960)."
                ],
              },
            ],
          },
          {
            id: "3.5",
            title: "Splintering of the Movement and the Rise of Black Nationalism",
            blocks: [
              {
                type: "text",
                content: "Despite the legislative victories of 1964-65, the movement began fracturing. The laws did little to address the systemic poverty, police brutality, and squalid housing faced by African Americans in Northern urban ghettos."
              },
              {
                 type: "list",
                 items: [
                   "Watts Riots (1965): Just days after the Voting Rights Act was signed, catastrophic riots erupted in Los Angeles, signaling that Southern legislative victories did not resolve Northern urban distress.",
                   "Malcolm X and the Nation of Islam: Articulated the frustration of the urban North. Malcolm X mocked MLK's non-violence as 'defenselessness' and advocated for Black pride, separatism, and self-defense 'by any means necessary'.",
                   "Shift in SNCC and CORE: Younger activists grew disillusioned with the slow pace of change and MLK's moderate reliance on white liberal allies. Under Stokely Carmichael, SNCC expelled white members and adopted the 'Black Power' slogan in 1966.",
                   "King's Northern Campaign: MLK's attempt to address economic inequality via the Chicago Freedom Movement (1966) failed to produce significant results against Mayor Richard Daley's entrenched political machine."
                 ]
              }
            ]
          }
        ],
      },
      {
        id: 4,
        title: "4. 'We shall overcome'?",
        subtitle: "1968–2009",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "3D-4-1",
            year: "Jan 2022",
            question:
              "How far do you agree that the Black Power movement hindered rather than helped the campaign for civil rights in the years 1965–75?",
            link: "/past-papers/paper-3/Option-3D/QP/January 2022 (IAL) QP 3D.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction:
                  "Define the Black Power movement (Malcolm X, Black Panthers, Stokely Carmichael) and the timeframe (mid 60s shifting away from non-violence). State your thesis assessing its impact.",
                hint: "A strong thesis might argue that while it alienated white liberal support and divided the movement, it uniquely addressed Northern systemic poverty and instilled crucial black pride.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Define, alternative interpretations suggest that the impact of Black Power was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. Argument for 'Hindered' (Alienation & Division)",
                instruction:
                  "Discuss how Black Power negatively impacted the broader civil rights coalition.",
                hint: "Mention the expulsion of white members from SNCC, rhetoric that frightened moderate white supporters, and how the violence of urban riots (Watts, Detroit) invited a harsh 'law and order' crackdown (Nixon).",
                template: "On one hand, it is compelling to argue that Argument for was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Black Power, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title:
                  "3. Argument for 'Helped' (Addressing Northern/Urban Issues)",
                instruction:
                  "Analyze what Black Power achieved that King's Southern campaigns could not.",
                hint: "SCLC's non-violence failed in Chicago (1966). The Black Panthers addressed police brutality directly and created survival programs (Free Breakfast for Children) to help ghetto communities.",
                template: "On one hand, it is compelling to argue that Argument for was a critical factor. This is robustly supported by the evidence of Analyze, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Black Power, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. Argument for 'Helped' (Cultural Impact)",
                instruction:
                  "Evaluate the psychological and cultural successes.",
                hint: "Discuss the 'Black is Beautiful' movement, the promotion of African heritage, and the instilling of self-reliance and empowerment among black youth.",
                template: "On one hand, it is compelling to argue that Argument for was a critical factor. This is robustly supported by the evidence of Evaluate, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Discuss, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction:
                  "Synthesize whether it was a net positive or negative.",
                hint: "Conclude that it 'hindered' legislative alliances and non-violent unity, but it vitally 'helped' by highlighting systemic economic inequality and revolutionizing black consciousness.",
                template: "In conclusion, while Synthesize played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              },
            ],
          },
        ],
        sections: [
          {
            id: "4.1",
            title: "Black Power and Radicalization",
            blocks: [
              {
                type: "text",
                content:
                  "As frustration grew over the slow pace of economic change and Northern urban poverty, the movement shifted from non-violence to demands for Black Power.",
              },
              {
                type: "list",
                items: [
                  "The influence of Malcolm X and the Nation of Islam.",
                  "Stokely Carmichael electing to expel white members from SNCC (1966).",
                  "The Black Panther Party (Oakland, 1966): Armed self-defense against police brutality and community survival programs (e.g., Free Breakfast for Children).",
                ],
              },
              {
                type: "keyTerm",
                term: "Black Power",
                definition:
                  "A political slogan and ideology emphasizing racial pride, economic empowerment, and the creation of black political and cultural institutions.",
              },
            ],
          },
          {
            id: "4.2",
            title: "Post-1968 Politics and Affirmative Action",
            blocks: [
              {
                type: "text",
                content:
                  "Following MLK's assassination in 1968, the political landscape shifted, bringing new legal strategies and political figures.",
              },
              {
                type: "list",
                items: [
                  "Nixon's 'Southern Strategy' and the pushback against forced school busing (Swann v. Charlotte-Mecklenburg Board of Education, 1971).",
                  "The implementation and subsequent intense debate over Affirmative Action policies (Bakke case, 1978).",
                  "The rise of Black political leaders: Jesse Jackson's historic presidential campaigns (1984, 1988).",
                ],
              },
            ],
          },
          {
            id: "4.3",
            title: "The Road to 2009",
            blocks: [
              {
                type: "text",
                content:
                  "While de jure segregation was defeated, racial tensions related to economics and criminal justice persisted into the 21st century.",
              },
              {
                type: "list",
                items: [
                  "The impact of the War on Drugs and mass incarceration on Black communities.",
                  "The 1992 Los Angeles riots following the Rodney King verdict.",
                  "The historic election of Barack Obama as the first African American President in 2008, symbolizing immense progress while debate continued over a 'post-racial' America.",
                ],
              },
              {
                type: "examTip",
                content:
                  "When evaluating the period up to 2009, acknowledge the paradox of incredible individual political success (Obama, Condoleezza Rice) alongside persistent systemic economic and judicial inequalities.",
              },
            ],
          },
        ],
      },
    ],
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

export default function Paper3() {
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
        {/* Collapsible Header Banner */}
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
                        <FileText className="w-3 h-3" /> Unit 3 Option {option.id}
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
                        layoutId={`activeIndicatorThemes-${option.id}`}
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
                                    activeOption === "3D"
                                      ? "civilRights"
                                      : activeOption === "3A"
                                        ? "usa"
                                        : "france",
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
          Unit 3: Thematic Study with Source Evaluation
        </p>
        <h1 className="text-[clamp(3rem,6vw,90px)] leading-[0.85] font-black tracking-tighter uppercase max-w-4xl">
          THEMES & <br /> <span className="italic text-[#C44D32]">SOURCES</span>
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed pt-6 font-sans font-light text-gray-700">
          Unit 3 focuses on breadth, requiring broad knowledge and understanding
          of developments and changes over an extended timescale, alongside
          source analysis and evaluation skills.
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
