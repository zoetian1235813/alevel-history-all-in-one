import { useState, ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Layers, FileText, Lightbulb, BookOpen, ChevronDown, ChevronUp, Presentation, Download, Edit3 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import WritingGuideModal, { WritingStep } from "../components/WritingGuideModal";
import GradeTracker from "../components/GradeTracker";
import { exportElementToPDF } from "../lib/pdf";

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
  description: string;
  syllabus: Topic[];
};

const optionsData: Record<string, OptionData> = {
  "1A": {
    id: "1A",
    title: "France in Revolution, 1774–99",
    description: "Study the causes and course of the French Revolution, a tumultuous period of change where the French people became citizens instead of subjects in a maelstrom of revolutionary activity and constitutional experiment.",
    syllabus: [
      {
        id: 1,
        title: "1. The origins and onset of revolution",
        subtitle: "1774–89",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "1A-1-1",
            year: "June 2024",
            question: "To what extent was the failure of the reform process the main cause of the outbreak of the French Revolution in 1789?",
            link: "/past-papers/paper-1/Option-1A/QP/June 2024 (IAL) QP 1A.pdf",
            writingGuide: [
              {
                title: "1. Deconstruct & Introduction",
                instruction: "Identify key terms: 'failure of reform process', 'main cause', 'outbreak of French Revolution'. Start by setting the context (1780s crisis). State your thesis clearly: Do you agree reform failure was the main cause, or were other factors (like economic crisis or Enlightenment ideas) more significant?",
                hint: "A good thesis might argue that while the 'failure of reform' was the immediate political catalyst, it was underscored by deeper structural economic issues that mobilized the masses.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Identify, alternative interpretations suggest that the impact of [_____________________] was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. The Case FOR the Failure of Reform",
                instruction: "Write your first main paragraph focusing on the premise of the question. Explain how the failure of financial/political reforms directly led to the revolution.",
                hint: "Discuss Calonne's proposed reforms, the failure of the Assembly of Notables (1787), and how this forced Louis XVI to call the Estates-General.",
                template: "On one hand, it is compelling to argue that The Case FOR the Failure of Reform was a critical factor. This is robustly supported by the evidence of Write, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Explain, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. The Case AGAINST: Economic Crisis",
                instruction: "Explore an alternative factor: the immediate economic and social crisis.",
                hint: "Mention the bad harvests of 1788, rising bread prices, and the Eden Treaty's impact. Explain how this turned a political dispute among elites into a popular revolution (e.g., Storming of the Bastille).",
                template: "On one hand, it is compelling to argue that The Case AGAINST: Economic Crisis was a critical factor. This is robustly supported by the evidence of Explore, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Mention, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. The Case AGAINST: Enlightenment & Royal Weakness",
                instruction: "Explore the role of Enlightenment ideas and the weakness of the monarchy.",
                hint: "How did ideas spread through pamphlets (like Sieyès' 'What is the Third Estate?') challenge absolute monarchy? Contrast this with the indecisiveness of Louis XVI.",
                template: "On one hand, it is compelling to argue that The Case AGAINST: Enlightenment & Royal Weakness was a critical factor. This is robustly supported by the evidence of Explore, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Enlightenment, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction: "Synthesize your arguments. Make a final judgment answering 'to what extent'. Which factor was the underlying cause, and which was the trigger?",
                hint: "Conclude by weighing the causes: the failure of reform broke the political system, but the economic crisis provided the revolutionary force.",
                template: "In conclusion, while Synthesize played a highly significant role in [_____________________], it was ultimately Make that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          },
          {
            id: "1A-1-2",
            year: "Oct 2023",
            question: "How significant was the involvement of France in the American Revolution in the development of the financial crisis by 1789?",
            link: "/past-papers/paper-1/Option-1A/QP/October 2023 (IAL) QP 1A.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Define the scope: financial crisis by 1789, French involvement in the American Revolution (1778-1783). State your thesis on its significance compared to other financial factors.",
                hint: "Establish if it was the primary cause or just the 'final straw' that broke an already flawed financial system.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Define, alternative interpretations suggest that the impact of American Revolution was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. Significance of the American Revolution",
                instruction: "Argue how the American Revolution contributed to the crisis.",
                hint: "Discuss Necker's Compte Rendu (1781) covering up the cost of the war, the massive loans taken at high interest, and the 1.06 billion livres spent.",
                template: "On one hand, it is compelling to argue that Significance of the American Revolution was a critical factor. This is robustly supported by the evidence of Argue, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by American Revolution, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. Other Factors: Inefficient Taxation",
                instruction: "Discuss the structural issues with French taxation.",
                hint: "Mention the exemption of the First and Second Estates from the taille, tax farming, and how this meant the crown couldn't increase revenue despite its debts.",
                template: "On one hand, it is compelling to argue that Other Factors: Inefficient Taxation was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Mention, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. Other Factors: Court Spending & Mini-Crises",
                instruction: "Evaluate the role of royal extravagance and subsequent economic shocks.",
                hint: "Address Marie Antoinette's spending (even if exaggerated in propaganda, it mattered politically) and the costly peacetime army.",
                template: "On one hand, it is compelling to argue that Other Factors: Court Spending & Mini-Crises was a critical factor. This is robustly supported by the evidence of Evaluate, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Address Marie Antoinette, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction: "Weigh the significance of the American Revolution against the structural flaws.",
                hint: "A strong conclusion: The American Revolution was highly significant as the immediate trigger of the debt crisis, but it only proved fatal due to the fundamentally flawed taxation system.",
                template: "In conclusion, while Weigh played a highly significant role in [_____________________], it was ultimately American Revolution that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          }
        ],
        sections: [
          {
            id: "1.1",
            title: "Challenges to the Ancien Régime",
            blocks: [
              { type: 'text', content: "The situation in France in 1774 saw a society facing deep structural and political issues." },
              { type: 'list', items: [
                "Absolutism and the system of government.",
                "The impact of court faction and the power of the parlements.",
                "The rigid social hierarchy, including the rights of the nobility and church privileges."
              ] }
            ]
          },
          {
            id: "1.2",
            title: "Problems facing France in the 1780s",
            blocks: [
              { type: 'text', content: "Economic, financial, and political crises escalated during the 1780s, weakening the monarchy." },
              { type: 'list', items: [
                "Rural poverty and rising urban food prices.",
                "The taxation system, crown debt, and corruption at court.",
                "The ideological and financial impact of the American Revolution.",
                "The personal failings of Louis XVI and his successive ministers (Turgot, Necker, Calonne, Brienne)."
              ] },
              { type: 'examTip', content: "Consider how both structural problems (like taxation) and the personalities of leaders contributed to the crisis." }
            ]
          },
          {
             id: "1.3",
             title: "The onset of revolution",
             blocks: [
               { type: 'text', content: "The sequence of events leading to the collapse of absolute monarchy and the beginning of the Revolution." },
               { type: 'list', items: [
                 "The Aristocratic revolt and the summoning of the Estates-General.",
                 "The declaration of the National Assembly and the Tennis Court Oath.",
                 "The storming of the Bastille and its significance.",
                 "The Great Fear and the spread of revolution to the countryside."
               ] }
             ]
          }
        ]
      },
      {
        id: 2,
        title: "2. Revolution and failure of constitutional monarchy",
        subtitle: "1789–93",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "1A-2-1",
            year: "June 2024",
            question: "How far does the outbreak of war in 1792 explain the rapid fall of the constitutional monarchy?",
            link: "/past-papers/paper-1/Option-1A/QP/June 2024 (IAL) QP 1A.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Outline the fall of the constitutional monarchy (Aug 1792). State your thesis on the role of war versus internal pressures (like the King's actions).",
                hint: "War undoubtedly accelerated the crisis, but arguably only because the King was already suspected of treason.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Outline, alternative interpretations suggest that the impact of Aug was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. The Impact of War",
                instruction: "Explain how the war (from April 1792) destabilized the regime.",
                hint: "Focus on military defeats, the Brunswick Manifesto (July 1792) linking the King to foreign enemies, and the radicalization caused by fear of invasion.",
                template: "On one hand, it is compelling to argue that The Impact of War was a critical factor. This is robustly supported by the evidence of Explain, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by April, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. The King's Own Actions",
                instruction: "Discuss Louis XVI's role in his own downfall.",
                hint: "Mention his use of the veto (against laws on émigrés and non-juring priests) and the prior Flight to Varennes (1791) which shattered trust.",
                template: "On one hand, it is compelling to argue that The King was a critical factor. This is robustly supported by the evidence of Discuss Louis, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Mention, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. The Radicalization of Paris",
                instruction: "Examine the role of the sans-culottes and radical political clubs.",
                hint: "How did the Cordeliers Club, the Jacobins, and the journee of 10 August (storming of the Tuileries) physically overthrow the monarchy?",
                template: "On one hand, it is compelling to argue that The Radicalization of Paris was a critical factor. This is robustly supported by the evidence of Examine, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by How, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction: "Assess the 'how far' aspect by combining the factors.",
                hint: "Conclude that the war was the crucial catalyst that brought existing tensions to a boiling point, transforming political opposition into armed insurrection.",
                template: "In conclusion, while Assess played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          },
          {
            id: "1A-2-2",
            year: "Oct 2023",
            question: "How accurate is it to say that the Flight to Varennes was the turning point in the fortunes of the constitutional monarchy?",
            link: "/past-papers/paper-1/Option-1A/QP/October 2023 (IAL) QP 1A.pdf",
            writingGuide: [
               {
                 title: "1. Introduction",
                 instruction: "Define the constitutional monarchy (1789-1792) and the Flight to Varennes (June 1791). State if it was the turning point or if other events were more critical.",
                 hint: "You can argue it was the ideological point of no return for the King's reputation.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Define, alternative interpretations suggest that the impact of Flight was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
               {
                 title: "2. Why Varennes WAS the Turning Point",
                 instruction: "Explain the immediate and profound impact of the Flight on the monarchy.",
                 hint: "It destroyed the myth of the 'good king', led to calls for a republic, fueled the Champ de Mars massacre, and showed Louis rejected the revolution.",
                template: "On one hand, it is compelling to argue that Why Varennes WAS the Turning Point was a critical factor. This is robustly supported by the evidence of Explain, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Flight, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
               {
                 title: "3. Alternative Turning Point: The Civil Constitution of the Clergy",
                 instruction: "Discuss an earlier event that fractured the consensus.",
                 hint: "The 1790 Civil Constitution alienated the pious peasantry and forced the King's conscience, arguably making the Flight inevitable.",
                template: "On one hand, it is compelling to argue that Alternative Turning Point: The Civil Constitution of the Clergy was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Civil Constitution, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
               {
                 title: "4. Alternative Turning Point: Outbreak of War",
                 instruction: "Discuss a later event that caused the actual collapse.",
                 hint: "The war in 1792, military defeats, and the Brunswick Manifesto directly led to the armed overthrow on 10 August.",
                template: "On one hand, it is compelling to argue that Alternative Turning Point: Outbreak of War was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Brunswick Manifesto, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
               {
                 title: "5. Conclusion",
                 instruction: "Synthesize whether Varennes was truly 'the' turning point.",
                 hint: "Conclude that Varennes was the psychological turning point that made the constitutional monarchy unviable, even if war provided the final physical blow.",
                template: "In conclusion, while Synthesize played a highly significant role in [_____________________], it was ultimately Varennes that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          }
        ],
        sections: [
          {
            id: "2.1",
            title: "Attempts to create a constitution",
            blocks: [
              { type: 'text', content: "The National Assembly sought to create a new political and social order between 1789 and 1791." },
              { type: 'list', items: [
                "The August Decrees and the abolition of feudalism.",
                "The Declaration of the Rights of Man and of the Citizen.",
                "The October Days and their impact on the monarchy.",
                "The Civil Constitution of the Clergy and its divisive consequences."
              ] },
               { type: 'keyTerm', term: "Civil Constitution of the Clergy", definition: "A law passed in 1790 subordinating the Catholic Church in France to the French government, requiring clergy to swear loyalty to the state." }
            ]
          },
          {
            id: "2.2",
            title: "The failure of constitutional monarchy",
            blocks: [
              { type: 'text', content: "Growing radicalization and external threats led to the downfall of the constitutional experiment." },
              { type: 'list', items: [
                "The Flight to Varennes and its impact on Louis XVI's credibility.",
                "The Champ de Mars massacre and growing divisions among revolutionaries.",
                "The Legislative Assembly and the outbreak of war with Austria in 1792.",
                "The storming of the Tuileries and the fall of the monarchy."
              ] }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "3. The National Convention and the Terror",
        subtitle: "1793–94",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "1A-3-1",
            year: "June 2025",
            question: "To what extent was the influence of the sans-culottes the main reason for the radicalisation of the Revolution?",
            link: "/past-papers/paper-1/Option-1A/QP/June 2025 (IAL) QP 1A.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Define radicalization (moving from constitutional monarchy to Republic/Terror, 1792-94) and the sans-culottes. Form your thesis: were the sans-culottes the main driver, or were they tools of the Jacobins, or was the war the true engine?",
                hint: "Your thesis should acknowledge the sans-culottes' physical power but weigh it against the political direction provided by Robespierre.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Define, alternative interpretations suggest that the impact of Republic was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. The Influence of the Sans-Culottes",
                instruction: "Demonstrate how the sans-culottes drove radicalization.",
                hint: "Provide examples: the journées of 10 August (fall of monarchy), the September Massacres, and the purge of the Girondins (June 1793). They provided the physical force that intimidated moderates.",
                template: "On one hand, it is compelling to argue that The Influence of the Sans-Culottes was a critical factor. This is robustly supported by the evidence of Demonstrate, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Provide, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. Alternative Reason: The Jacobins & Political Leadership",
                instruction: "Discuss how political leaders harnessed and directed the radicalization.",
                hint: "The sans-culottes lacked a cohesive political program. The Jacobins (Robespierre, Marat) provided the ideology, passing the Law of Suspects and Law of the Maximum to appease the mob while consolidating their own power.",
                template: "On one hand, it is compelling to argue that Alternative Reason: The Jacobins & Political Leadership was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by The Jacobins, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. Alternative Reason: War and Counter-Revolution",
                instruction: "Explain how external and internal threats necessitated radical measures.",
                hint: "The threat of invasion (First Coalition) and internal revolt (Vendée, Federalists) created paranoia. The Terror was arguably a pragmatic response to these existential threats.",
                template: "On one hand, it is compelling to argue that Alternative Reason: War and Counter-Revolution was a critical factor. This is robustly supported by the evidence of Explain, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by First Coalition, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction: "Synthesize your argument. Formulate a concluding judgment.",
                hint: "A strong conclusion: The sans-culottes were the indispensable physical engine of radicalization, but the context of war and the political manipulation by the Jacobins were necessary to translate mob violence into state terror.",
                template: "In conclusion, while Synthesize played a highly significant role in [_____________________], it was ultimately Formulate that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          },
          {
            id: "1A-3-2",
            year: "June 2024",
            question: "To what extent was the fall of Robespierre brought about by his own actions rather than external opposition?",
            link: "/past-papers/paper-1/Option-1A/QP/June 2024 (IAL) QP 1A.pdf",
            writingGuide: [
               {
                 title: "1. Introduction",
                 instruction: "Outline the context of Thermidor (July 1794). State your thesis on whether his own mistakes or the growing opposition (CGS, CPS, Moderates) caused his downfall.",
                 hint: "Robespierre's own actions alienated his allies, meaning the opposition was largely a monster of his own making.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Outline, alternative interpretations suggest that the impact of Thermidor was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
               {
                 title: "2. Robespierre's Actions: Ideological & Political Blunders",
                 instruction: "Detail how his decisions isolated him.",
                 hint: "Discuss the Cult of the Supreme Being (alienated atheists and Catholics alike), his month-long absence closely prior, and his disastrous speech on 8 Thermidor threatening unnamed deputies.",
                template: "On one hand, it is compelling to argue that Robespierre was a critical factor. This is robustly supported by the evidence of Detail, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Discuss, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
               {
                 title: "3. Robespierre's Actions: The Escalation of Terror",
                 instruction: "Examine how his intensification of violence backfired.",
                 hint: "The Law of 22 Prairial (Great Terror) removed deputies' immunity. By executing both left (Hébertists) and right (Dantonists), he lost support across the spectrum.",
                template: "On one hand, it is compelling to argue that Robespierre was a critical factor. This is robustly supported by the evidence of Examine, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by The Law, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
               {
                 title: "4. External Opposition: The Committees and the Convention",
                 instruction: "Discuss the role of the organized opposition.",
                 hint: "Highlight the jealousy and fear within the Committee of General Security (CGS) and the alignment of the Plain (moderates) with former terrorists (like Fouché) out of self-preservation.",
                template: "On one hand, it is compelling to argue that External Opposition: The Committees and the Convention was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Highlight, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
               {
                 title: "5. Conclusion",
                 instruction: "Weigh the internal vs. external factors.",
                 hint: "Conclude that while external opposition pulled the trigger, Robespierre's own actions—specifically creating an environment of paralyzing fear where no one felt safe—made that opposition inevitable.",
                template: "In conclusion, while Weigh played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          }
        ],
        sections: [
          {
            id: "3.1",
            title: "The Republican experiment",
            blocks: [
              { type: 'text', content: "France declared itself a republic, but faced intense internal conflicts and foreign wars." },
              { type: 'list', items: [
                "The trial and execution of Louis XVI.",
                "The struggle between the Girondins and the Jacobins.",
                "The outbreak of the Vendée revolt.",
                "The establishment of the Committee of Public Safety."
              ] }
            ]
          },
          {
            id: "3.2",
            title: "The Reign of Terror",
            blocks: [
              { type: 'text', content: "The Revolution entered its most radical and violent phase under Jacobin control." },
              { type: 'list', items: [
                 "Robespierre, the Jacobin dictatorship, and the role of the sans-culottes.",
                 "The machinery of the Terror, including the Law of Suspects and Revolutionary Tribunal.",
                 "The Great Terror and the Law of 22 Prairial.",
                 "The fall of Robespierre and the Thermidorian Reaction."
              ] }
            ]
          }
        ]
      },
      {
        id: 4,
        title: "4. From the Directory to Brumaire",
        subtitle: "1795–99",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "1A-4-1",
            year: "June 2025",
            question: "How far do you agree that the Directory successfully brought political stability to France in the years 1795–99?",
            link: "/past-papers/paper-1/Option-1A/QP/June 2025 (IAL) QP 1A.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Define 'political stability'. Outline the aims of the Directory (Constitution of Year III) to avoid both royalism and Jacobin dictatorship. State your thesis.",
                hint: "The Directory achieved survival, not true stability; it relied on military force and extra-constitutional coups to maintain power.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Define  The Directory, alternative interpretations suggest that the impact of [_____________________] was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. Argument FOR Stability",
                instruction: "Discuss the successes of the Directory in maintaining order.",
                hint: "It survived for four years (the longest revolutionary regime). It successfully crushed extremist threats: the left (Babeuf's Conspiracy of Equals) and the right (Vendémiaire uprising, defeated with 'a whiff of grapeshot').",
                template: "On one hand, it is compelling to argue that Argument FOR Stability was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by It, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. Argument FOR Stability: Economic/Military Context",
                instruction: "Explain how broader factors helped it maintain control.",
                hint: "Mention some economic stabilization (Ramel's reforms, introduction of the franc de germinal) and reliance on the army/plunder from successful foreign wars to balance the books.",
                template: "On one hand, it is compelling to argue that Argument FOR Stability: Economic/Military Context was a critical factor. This is robustly supported by the evidence of Explain, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Mention, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. Argument AGAINST Stability: Reliance on Coups",
                instruction: "Detail how the Directory undermined its own constitution.",
                hint: "The fatal flaw: whenever elections didn't go their way, they annulled them. Discuss the Coup of Fructidor (1797) against Royalists and the Coup of Floréal (1798) against Jacobins.",
                template: "On one hand, it is compelling to argue that Argument AGAINST Stability: Reliance on Coups was a critical factor. This is robustly supported by the evidence of Detail, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by [_____________________], which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction: "Provide your final assessment of the Directory's legacy.",
                hint: "Conclude that the Directory brought a superficial order by force, but fundamentally failed to create political stability, eventually leaving a vacuum filled by Napoleon.",
                template: "In conclusion, while Provide played a highly significant role in [_____________________], it was ultimately Directory Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          },
          {
            id: "1A-4-2",
            year: "June 2024",
            question: "How significant was the Coup of 18 Brumaire in ending the revolutionary period?",
            link: "/past-papers/paper-1/Option-1A/QP/June 2024 (IAL) QP 1A.pdf",
            writingGuide: [
               {
                 title: "1. Introduction",
                 instruction: "Briefly explain the Coup of 18 Brumaire (Nov 1799). State your thesis on its significance: did it definitively end the revolution, or was the revolution already effectively over?",
                 hint: "You can argue Brumaire was the institutional end, replacing a republic with an authoritarian Consulate, but the ideological end had happened earlier during the Directory.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Briefly, alternative interpretations suggest that the impact of Coup was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
               {
                 title: "2. Significance of Brumaire: Making the End Official",
                 instruction: "Explain how the coup marked a structural break from revolutionary governments.",
                 hint: "It established the Consulate. The Constitution of Year VIII concentrated power in the First Consul (Napoleon), abandoning democratic elections in favor of rigged plebiscites.",
                template: "On one hand, it is compelling to argue that Significance of Brumaire: Making the End Official was a critical factor. This is robustly supported by the evidence of Explain, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by It, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
               {
                 title: "3. Significance of Brumaire: The Rise of Napoleon",
                 instruction: "Discuss how it shifted power from politicians to a military dictator.",
                 hint: "Unlike previous coups organized by Directors to protect the republic, Brumaire elevated a military hero who would go on to declare himself Emperor, destroying the republican ideal.",
                template: "On one hand, it is compelling to argue that Significance of Brumaire: The Rise of Napoleon was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Unlike, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
               {
                 title: "4. Other Factors: The Revolution Was Already 'Over'",
                 instruction: "Argue that the revolution's end was a longer process, diminishing Brumaire's unique significance.",
                 hint: "The Directory had already abandoned revolutionary ideals. They had cracked down on popular protest, relied on the military (Fructidor), and crushed the sans-culottes in 1795.",
                template: "On one hand, it is compelling to argue that Other Factors: The Revolution Was Already was a critical factor. This is robustly supported by the evidence of Argue, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by The Directory, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
               {
                 title: "5. Conclusion",
                 instruction: "Synthesize the arguments into a final judgment.",
                 hint: "The Coup of 18 Brumaire was highly significant as the immediate institutional end of the Republic, bringing a dictator to power, but it was the logical conclusion of years of growing military reliance by the Directory.",
                template: "In conclusion, while Synthesize played a highly significant role in [_____________________], it was ultimately The Coup that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          }
        ],
        sections: [
          {
            id: "4.1",
            title: "The Directory",
            blocks: [
              { type: 'text', content: "A new, more conservative regime attempted to restore stability." },
              { type: 'list', items: [
                "The Constitution of Year III and the structure of the Directory.",
                "Challenges from within: Babeuf's Conspiracy of Equals and Royalist uprisings.",
                "Attempts at financial stabilization and ongoing economic problems."
              ] }
            ]
          },
          {
            id: "4.2",
            title: "The rise of Napoleon",
            blocks: [
              { type: 'text', content: "Military success brought Napoleon Bonaparte to political prominence, culminating in a coup." },
              { type: 'list', items: [
                 "The Italian and Egyptian campaigns and their impact on Napoleon's reputation.",
                 "The weaknesses and failures of the Directory.",
                 "The Coup of 18 Brumaire.",
                 "The establishment of the Consulate."
              ] },
              { type: 'keyTerm', term: "Coup of 18 Brumaire", definition: "The bloodless coup d'état on November 9, 1799, that overthrew the Directory and replaced it with the French Consulate, bringing Napoleon to power." }
            ]
          }
        ]
      }
    ]
  },
"1B": {
    id: "1B",
    title: "Russia in Revolution, 1881\u2013917",
    description: "Examine the causes and course of revolution in Russia. Understand the response of successive Tsarist governments to opposition, and the reasons for the successful seizure of power by Lenin and the Bolsheviks.",
    syllabus: [
      {
        id: 1,
        title: "1. Political Reaction and Economic Change",
        subtitle: "1881\u20131903",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "1.1",
            title: "Alexander III and Nicholas II",
            blocks: [
              { type: 'text', content: "The period 1881\u20131903 saw a fierce reactionary crackdown under Alexander III and the early reign of Nicholas II." },
              { type: 'list', items: [
                "Alexander III\u2019s counter\u2011reforms: Restrictions on education, the zemstva, and censorship. Intensified Russification.",
                "Sergei Witte\u2019s economic modernisation: Rapid industrialisation, Trans\u2011Siberian Railway, foreign investment generated severe social tensions.",
                "The emergence of opposition: Marxist groups (RSDLP, 1898), the Socialist Revolutionaries, and liberal constitutionalists."
              ] },
              { type: 'keyTerm', term: "Russification", definition: "Tsarist policy imposing Russian language, culture, and Orthodox Christianity on the empire\u2019s national minorities." }
            ]
          },
          {
            id: "1.2",
            title: "Opposition to Tsarist Rule",
            blocks: [
              { type: 'text', content: "Opposition movements developed along three distinct paths." },
              { type: 'list', items: [
                "Liberals: Zemstva activists demanding a constitution and civil rights, leading to the Union of Liberation (1903).",
                "Socialist Revolutionaries (SRs): Advocated for the peasantry and used terrorism.",
                "Marxists (RSDLP): Split into Bolsheviks (Lenin) and Mensheviks (Martov) in 1903."
              ] },
              { type: 'examTip', content: "When analysing opposition to Tsarism, distinguish between groups\u2019 social bases (peasants vs workers vs intelligentsia) and methods (terrorism vs agitation vs union activism)." }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "2. The 1905 Revolution and its Aftermath",
        subtitle: "1904\u201314",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "2.1",
            title: "The 1905 Revolution",
            blocks: [
              { type: 'text', content: "Humiliating defeat in the Russo\u2011Japanese War catalysed a massive wave of popular unrest that nearly toppled the autocracy." },
              { type: 'list', items: [
                "Bloody Sunday (9 Jan 1905): Father Gapon\u2019s peaceful march fired upon by troops, killing hundreds and shattering the myth of the \u2018Good Tsar\u2019.",
                "General strike in October, peasant land seizures, mutiny on the Potemkin, and the formation of the St Petersburg Soviet.",
                "The October Manifesto: Nicholas II reluctantly granted a constitution, civil liberties, and an elected Duma."
              ] },
              { type: 'keyTerm', term: "October Manifesto", definition: "The Tsar\u2019s 1905 decree promising civil liberties and an elected Duma, issued to pacify the revolutionary movement." }
            ]
          },
          {
            id: "2.2",
            title: "The Stolypin Reforms and Duma Experience",
            blocks: [
              { type: 'text', content: "Between 1906 and 1914, the government alternated between repression and reform." },
              { type: 'list', items: [
                "The Fundamental Laws (1906): The Tsar retained supreme authority over military and foreign policy, with power to dissolve the Duma.",
                "Stolypin\u2019s reforms: Allowed peasants to leave the commune (mir) for private farms, creating conservative landowners.",
                "Four progressively conservative Dumas; the Third Duma (1907\u201312) cooperated with Stolypin.",
                "Political repression: The \u2018Stolypin necktie\u2019 and mass exile to Siberia."
              ] },
              { type: 'examTip', content: "The Stolypin reforms are a key debate: were they truly transforming Russia\u2019s economy, or were they too little too late?" }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "3. The First World War and the Revolutions of 1917",
        subtitle: "1914\u201317",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "1B-3-1",
            year: "June 2024",
            question: "How far do you agree that the First World War was the main cause of the February Revolution of 1917?",
            link: "/past-papers/paper-1/Option-1B/QP/June 2024 (IAL) QP 1B.pdf",
            writingGuide: [
              { title: "1. Introduction", instruction: "Define the timeframe (1914\u201317) and Russia\u2019s involvement in WWI. State your thesis on whether the war was the primary cause or long\u2011term structural problems were more significant.", hint: "The war was the immediate catalyst exposing pre\u2011existing weaknesses, but the fundamental cause was the Tsarist system\u2019s inability to modernise.", template: "This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence." },
              { title: "2. The Case FOR: The War as Catalyst", instruction: "Argue that WWI directly caused the February Revolution.", hint: "Military disasters (Tannenberg), Nicholas II\u2019s personal command, economic collapse, food shortages.", template: "On one hand, it is compelling to argue that the war was the critical catalyst..." },
              { title: "3. The Case AGAINST: Long\u2011Term Structural Problems", instruction: "Analyse deeper problems in Russian society pre\u20131914.", hint: "Unresolved peasant land question, industrial working class, Stolypin reform failures.", template: "Alternatively, it can be argued that long\u2011term structural problems..." },
              { title: "4. Alternative Factor: The Role of Leadership", instruction: "Discuss the personal failings of Nicholas II.", hint: "The Tsar\u2019s stubbornness, reliance on Rasputin, and the Tsarina\u2019s German origins.", template: "The role of personal leadership was also highly significant..." },
              { title: "5. Conclusion", instruction: "Weigh the factors.", hint: "Conclude that the war was the essential trigger but it proved fatal only because of deep structural crisis within Tsarist autocracy.", template: "In conclusion, while both played significant roles, it was ultimately the war that acted as the decisive turning point..." }
            ]
          }
        ],
        sections: [
          {
            id: "3.1",
            title: "The Impact of the First World War",
            blocks: [
              { type: 'text', content: "The First World War placed unbearable strain on the Tsarist state, exposing its incompetence." },
              { type: 'list', items: [
                "Military disasters: Tannenberg (1914) and the Great Retreat (1915). Nicholas II took personal command, tying the monarchy to defeat.",
                "Economic collapse: Hyperinflation, food shortages, railway breakdown. The \u2018Progressive Bloc\u2019 (1915) demanded a government of public confidence.",
                "Social disintegration: Rising strikes, Rasputin\u2019s influence, and widespread rumours of treason at court."
              ] },
              { type: 'keyTerm', term: "Rasputin", definition: "A Siberian mystic who gained extraordinary influence over Tsarina Alexandra, deeply discrediting the imperial family." }
            ]
          },
          {
            id: "3.2",
            title: "The February Revolution (1917)",
            blocks: [
              { type: 'text', content: "In February 1917, a spontaneous bread riot escalated into a revolution ending three centuries of Romanov rule." },
              { type: 'list', items: [
                "International Women\u2019s Day (23 Feb): Protests over bread shortages, 200,000 workers on strike.",
                "Military mutiny: Petrograd garrison soldiers refused to fire on the crowd.",
                "Abdication (2 March): Nicholas II abdicated after his generals advised he had lost the army\u2019s support."
              ] },
              { type: 'examTip', content: "The February Revolution was spontaneous and leaderless \u2014 not organised by any political party. The Bolsheviks were in exile." }
            ]
          },
          {
            id: "3.3",
            title: "The October Revolution",
            blocks: [
              { type: 'text', content: "The Provisional Government\u2019s failure on land, peace, and bread allowed the Bolsheviks to seize power." },
              { type: 'list', items: [
                "Dual power: The Provisional Government and the Petrograd Soviet competed for authority.",
                "Lenin\u2019s April Theses: Demanding \u2018Peace, Land, Bread\u2019 and \u2018All Power to the Soviets\u2019.",
                "The Kornilov Affair (Aug 1917): Discredited the government and armed the Red Guards.",
                "25 October 1917: Bolsheviks seized key buildings in Petrograd with minimal resistance."
              ] },
              { type: 'keyTerm', term: "April Theses", definition: "Lenin\u2019s programme demanding peace, land nationalisation, and all power to the soviets." }
            ]
          }
        ]
      }
    ]
  },
  "1C": {
    id: "1C",
    title: "Germany, 1918–45",
    description: "Explore the momentous years between the end of WWI and WWII. Analyze the emergence of Weimar's functioning democracy and its tragic transformation into a repressive tyranny under the Third Reich.",
    syllabus: [
      {
        id: 1,
        title: "1. The democratic experiment & constitution",
        subtitle: "1918–19",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "1C-1-1",
            year: "June 2024",
            question: "To what extent was the 'stab in the back' myth (Dolchstoßlegende) the primary reason for the political instability of the early Weimar Republic in the years 1919–24?",
            link: "/past-papers/paper-1/Option-1C/QP/June 2024 (IAL) QP 1C.pdf",
            writingGuide: [
              {
                title: "1. Introduction & Context",
                instruction: "Set the context of the early Weimar Republic (1919-24) born out of defeat in WWI. Define the 'stab in the back' myth (Dolchstoßlegende) propagated by Ludendorff and Hindenburg. State your thesis clearly: Was it the primary cause of instability, or did structural flaws and economic crises play a more significant role?",
                hint: "Argue that while the myth provided a toxic ideological weapon that permanently delegitimized the Republic among conservatives, the immediate instability was also driven by the harsh terms of Versailles and left-wing/right-wing armed uprisings.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Set, alternative interpretations suggest that the impact of Weimar Republic was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. The Case FOR: Psychological and Ideological Impact of the Myth",
                instruction: "Develop your first main paragraph showing how the Dolchstoßlegende directly undermined political stability.",
                hint: "Explain how the myth branded democratic politicians as 'November Criminals' who betrayed the undefeated army. Discuss how this fueled political violence, such as the assassination of Erzberger and Rathenau by Organization Consul, and justified right-wing attempts to overthrow the state (like the Kapp Putsch).",
                template: "On one hand, it is compelling to argue that The Case FOR: Psychological and Ideological Impact of the Myth was a critical factor. This is robustly supported by the evidence of Develop, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Dolchsto, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. The Case AGAINST: The Impact of the Treaty of Versailles",
                instruction: "Evaluate the Treaty of Versailles as an independent and massive source of instability.",
                hint: "Discuss the crushing reparations (£6.6 billion), territorial losses (Alsace-Lorraine, Polish Corridor), and military cuts (100,000 men). Explain how the 'Diktat' humiliated the nation and gave physical substance to the 'stab in the back' myth.",
                template: "On one hand, it is compelling to argue that The Case AGAINST: The Impact of the Treaty of Versailles was a critical factor. This is robustly supported by the evidence of Evaluate, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Versailles, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. The Case AGAINST: Structural Constitution Flaws & Economic Crisis",
                instruction: "Examine internal constitutional flaws and the role of hyperinflation in 1923.",
                hint: "Highlight proportional representation leading to weak coalition governments, and the double-edged sword of Article 48 emergency powers. Mention how the Ruhr occupation and the subsequent hyperinflation wiped out middle-class savings, destroying economic faith in democracy.",
                template: "On one hand, it is compelling to argue that The Case AGAINST: Structural Constitution Flaws & Economic Crisis was a critical factor. This is robustly supported by the evidence of Examine, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Highlight, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion & Synthesis",
                instruction: "Synthesize the arguments to present a balanced historical judgment.",
                hint: "Conclude that the 'stab in the back' myth was highly significant because it acted as the psychological foundation for all other grievances—transforming economic distress and international humiliation into direct proof of democratic betrayal.",
                template: "In conclusion, while Synthesize played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          }
        ],
        sections: [
          {
            id: "1.1",
            title: "Collapse of the Second Reich & The Revolution",
            blocks: [
              { type: 'text', content: "The German Republic was forged in the fire of military defeat. In autumn 1918, facing imminent collapse on the Western Front and an Allied naval blockade that caused mass starvation, High Command generals Ludendorff and Hindenburg initiated a 'revolution from above' to hand power to a civilian government, hoping to shift blame for the war." },
              { type: 'list', items: [
                "The Kiel Mutiny (Nov 1918): Sailors refused to embark on a suicidal final clash with the British Navy, sparking a grassroots workers' and soldiers' revolution across Germany.",
                "Abdication of Kaiser Wilhelm II (9 Nov 1918): The Kaiser fled to Holland; Social Democrat Philipp Scheidemann hastily declared the Republic from the Reichstag balcony to pre-empt a communist coup.",
                "Provisional Government: Friedrich Ebert assumed the chancellorship, leading the Council of the People's Deputies."
              ] },
              { type: 'keyTerm', term: "November Criminals", definition: "A derogatory term used by right-wing nationalists to describe the democratic politicians who signed the WWI Armistice in November 1918, accusing them of national betrayal." }
            ]
          },
          {
            id: "1.2",
            title: "The Founding Compromises of the Republic",
            blocks: [
              { type: 'text', content: "To secure immediate survival, Ebert made historic compromises with the conservative elites of the old imperial regime, establishing a dual-edged foundation." },
              { type: 'list', items: [
                "Ebert-Groener Pact (10 Nov 1918): General Groener promised military loyalty to defend the Republic. In return, Ebert guaranteed the army's complete autonomy and agreed not to democratize its leadership.",
                "Stinnes-Legien Agreement (Nov 1918): Industrialists recognized trade unions and granted an 8-hour workday; in return, unions respected private ownership and neutralized socialist factory seizures."
              ] },
              { type: 'examTip', content: "Be prepared to analyze the cost of survival. While these pacts successfully prevented a Bolshevik-style takeover, they left the deeply anti-democratic imperial military and corporate elites in full control of their institutions." }
            ]
          },
          {
            id: "1.3",
            title: "The Weimar Constitution: Strengths and Weaknesses",
            blocks: [
              { type: 'text', content: "Drafted in 1919, the constitution created one of the most progressive democracies in the world, yet contained structural flaws that eventually proved fatal." },
              { type: 'list', items: [
                "Universal Suffrage: Granted full voting rights to all men and women over 20, alongside a progressive Bill of Rights.",
                "Proportional Representation: Seats in the Reichstag were allocated strictly in proportion to votes, ensuring absolute representation but guaranteeing weak, fragmented coalitions.",
                "Article 48: Allowed the directly elected President to suspend civil rights and rule by emergency decree without Reichstag consent during crises."
              ] },
              { type: 'keyTerm', term: "Article 48", definition: "A constitutional provision giving the Weimar President emergency dictatorial powers to rule by decree without parliamentary approval during national crises." }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "2. Weimar Crises and Survival",
        subtitle: "1919–23",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "1C-2-1",
            year: "Oct 2023",
            question: "To what extent was the hyperinflation of 1923 primarily caused by the French occupation of the Ruhr?",
            link: "/past-papers/paper-1/Option-1C/QP/October 2023 (IAL) QP 1C.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Define the scope: Hyperinflation in 1923, reaching peak crisis by November. Identify the French Occupation of the Ruhr (Jan 1923) as the immediate trigger. State your thesis clearly.",
                hint: "Argue that while the Ruhr occupation and the government's policy of 'passive resistance' was the immediate catalyst that drove inflation into hyperinflation, the underlying cause was structural—namely, WWI war debts and the unchecked printing of money since 1914.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Define, alternative interpretations suggest that the impact of Hyperinflation was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. The Role of the Ruhr Occupation",
                instruction: "Show how the French invasion directly caused the 1923 hyperinflation.",
                hint: "Explain that when France occupied Germany's industrial heart, it paralyzed tax revenues and output. The Weimar government's choice to pay striking workers by printing trillions of marks flooded the economy with worthless currency, collapsing its value.",
                template: "On one hand, it is compelling to argue that The Role of the Ruhr Occupation was a critical factor. This is robustly supported by the evidence of Show, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Explain, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. Alternative Cause: Long-Term War Financing (1914-18)",
                instruction: "Discuss how the fiscal policies of WWI laid the groundwork for inflation.",
                hint: "Detail how the Kaiserreich chose to finance WWI through massive borrowing rather than taxes, intending to pay debts by extracting tribute from defeated Allies. This meant the currency was already highly inflated by 1918.",
                template: "On one hand, it is compelling to argue that Alternative Cause: Long-Term War Financing (1914-18) was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Detail, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. Alternative Cause: Repayments & Reparations (£6.6 Billion)",
                instruction: "Examine the role of post-war reparations and government weakness.",
                hint: "Explain how the £6.6 billion reparations bill forced the Reichsbank to sell marks to buy foreign gold/currency, driving down the mark's value on international exchanges.",
                template: "On one hand, it is compelling to argue that Alternative Cause: Repayments & Reparations (£6.6 Billion) was a critical factor. This is robustly supported by the evidence of Examine, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Explain, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction: "Synthesize the immediate trigger against the long-term structural failures.",
                hint: "Conclude that the Ruhr invasion was the definitive trigger that transformed a severe, chronic inflationary problem into an acute, uncontrollable hyperinflationary collapse.",
                template: "In conclusion, while Synthesize played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          }
        ],
        sections: [
          {
            id: "2.1",
            title: "Threats from the Left and Right",
            blocks: [
              { type: 'text', content: "Between 1919 and 1923, the Republic faced continuous armed attempts to overthrow democracy from both extremes." },
              { type: 'list', items: [
                "The Spartacist Uprising (Jan 1919): Rosa Luxemburg and Karl Liebknecht led a communist armed revolt in Berlin, which Ebert crushed using the army and Freikorps, permanently alienating the left.",
                "The Kapp Putsch (March 1920): A right-wing Freikorps coup led by Wolfgang Kapp occupied Berlin. The Reichswehr refused to fire ('Reichswehr does not fire upon Reichswehr'). The government fled but was saved by a massive workers' General Strike.",
                "Organization Consul: A right-wing terror group that assassinated over 350 politicians (including Walter Rathenau and Matthias Erzberger), aided by extreme leniency from conservative judges."
              ] }
            ]
          },
          {
            id: "2.2",
            title: "The Ruhr Occupation & Hyperinflation (1923)",
            blocks: [
              { type: 'text', content: "1923 was Weimar's 'Year of Crisis', combining foreign military occupation, economic annihilation, and domestic rebellions." },
              { type: 'list', items: [
                "The Invasion of the Ruhr (Jan 1923): France and Belgium occupied the Ruhr industrial basin after Germany defaulted on reparations coal shipments.",
                "Passive Resistance: The German government paid Ruhr workers to strike, funding this by printing paper money, which triggered hyperinflation.",
                "Social Impact: Life savings were completely wiped out, destroying the middle class financially and psychologically, while industrialists like Hugo Stinnes profited on cheap debts.",
                "The Munich Putsch (Nov 1923): Adolf Hitler and the SA attempted to seize power in Munich. It failed, but Hitler's trial gave him national prominence and led him to adopt a legal path to power."
              ] },
              { type: 'keyTerm', term: "Passive Resistance", definition: "The Weimar government's policy of calling for a general strike in the Ruhr valley to prevent occupying French troops from extracting coal and resources, funded by printing money." }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "3. The Golden Era of Weimar",
        subtitle: "1924–29",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "1C-3-1",
            year: "June 2024",
            question: "How accurate is it to say that the years 1924-29 were a 'Golden Age' of political and economic stability for the Weimar Republic?",
            link: "/past-papers/paper-1/Option-1C/QP/June 2024 (IAL) QP 1C.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Define the 'Golden Era' (1924-29) associated with Gustav Stresemann's chancellorship and foreign policy. Frame your thesis: Was the stability genuine, or was it a superficial illusion hiding deep structural vulnerabilities?",
                hint: "A strong thesis argues that while there was undeniable economic stabilization and a brilliant cultural boom, the prosperity was dangerously fragile, built on short-term US loans, and political divisions remained unbridled.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Define, alternative interpretations suggest that the impact of [_____________________] was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. Argument FOR: Economic Recovery & The Rentenmark",
                instruction: "Discuss the economic successes under Stresemann.",
                hint: "Mention the introduction of the Rentenmark in late 1923, which successfully halted hyperinflation. Discuss the Dawes Plan (1924) bringing 800 million marks in American loans, sparking an industrial boom, modernizing factories, and funding public works.",
                template: "On one hand, it is compelling to argue that Argument FOR: Economic Recovery & The Rentenmark was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Stresemann, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. Argument FOR: Foreign Policy & Cultural Boom",
                instruction: "Examine international achievements and cultural liberation.",
                hint: "Discuss the Locarno Treaties (1925) guaranteeing western borders, Germany's admission into the League of Nations (1926) as a superpower, and the Kellogg-Briand Pact (1928). Address the brilliant cultural golden age: Bauhaus, modern art, and Berlin cabaret.",
                template: "On one hand, it is compelling to argue that Argument FOR: Foreign Policy & Cultural Boom was a critical factor. This is robustly supported by the evidence of Examine, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Discuss, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. Argument AGAINST: Deep Structural Weaknesses",
                instruction: "Expose the underlying vulnerabilities of the era.",
                hint: "Detail the 'Illusion of Prosperity': Germany was dangerously reliant on short-term US loans (could be recalled at 90 days notice). Point out the deep agrarian crisis (farmers bankrupt since 1927), high structural unemployment, and political coalition instability (6 cabinets in 5 years, election of conservative Hindenburg in 1925).",
                template: "On one hand, it is compelling to argue that Argument AGAINST: Deep Structural Weaknesses was a critical factor. This is robustly supported by the evidence of Expose, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Detail, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction: "Synthesize the recovery against the structural flaws.",
                hint: "Conclude that the 'Golden Era' was a highly brilliant and successful window of stabilization, but it was essentially 'dancing on a volcano'—entirely dependent on a stable US economy to survive.",
                template: "In conclusion, while Synthesize played a highly significant role in [_____________________], it was ultimately Conclude that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          }
        ],
        sections: [
          {
            id: "3.1",
            title: "Gustav Stresemann & Economic Recovery",
            blocks: [
              { type: 'text', content: "As Chancellor and Foreign Minister, Gustav Stresemann navigated Germany out of the 1923 crisis, ushering in five years of relative stability." },
              { type: 'list', items: [
                "The Rentenmark (Nov 1923): Backed by German industrial and agricultural land value, this temporary currency stopped hyperinflation instantly.",
                "The Dawes Plan (1924): USA bankrolled Germany with 800 million marks in loans, restructuring reparations to match Germany's capacity and ending the Ruhr occupation.",
                "The Young Plan (1929): Reduced reparations to £2 billion, extending payment over 59 years."
              ] },
              { type: 'keyTerm', term: "Dawes Plan", definition: "A 1924 international agreement restructuring Germany's reparations payments and providing massive short-term American loans to kickstart the German economy." }
            ]
          },
          {
            id: "3.2",
            title: "Foreign Policy & The Fulfillment Strategy",
            blocks: [
              { type: 'text', content: "Stresemann pursued a strategy of 'fulfillment'—cooperating with the Allies to peacefully negotiate revisions to the Versailles Treaty." },
              { type: 'list', items: [
                "Locarno Pact (1925): Germany officially recognized its western borders with France and Belgium, bringing peace to the western front.",
                "League of Nations (1926): Germany was admitted to the League with a permanent seat on the council, restoring its status as a respected superpower."
              ] }
            ]
          },
          {
            id: "3.3",
            title: "Social Change and the Bauhaus Culture",
            blocks: [
              { type: 'text', content: "Weimar culture blossomed into a revolutionary modernism, centered in Berlin, though it deeply alienated traditional rural Germans." },
              { type: 'list', items: [
                "Bauhaus: Founded by Walter Gropius, this design school championed functionalism, clean geometric lines, and modern materials (steel, concrete).",
                "New Art & Cabaret: Artists like Otto Dix painted cynical masterpieces exposing war trauma, while Berlin cabaret clubs flourished with jazz, political satire, and sexual liberation."
              ] },
              { type: 'examTip', content: "Make sure you can explain the 'culture wars' of the 1920s. The avant-garde modernism of Berlin was viewed as decadent, immoral, and anti-German by conservative and religious communities, creating a cultural divide that the Nazis later successfully exploited." }
            ]
          }
        ]
      },
      {
        id: 4,
        title: "4. The Collapse of Weimar & Nazi Seizure of Power",
        subtitle: "1929–33",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "1C-4-1",
            year: "June 2025",
            question: "How significant was the role of Franz von Papen in Hitler's appointment as Chancellor in January 1933?",
            link: "/past-papers/paper-1/Option-1C/QP/June 2025 (IAL) QP 1C.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction: "Set the scene: Germany in January 1933, paralyzed by the Great Depression. State your thesis on the significance of backroom intrigues (led by Papen) vs the mass popularity of the Nazis.",
                hint: "Argue that while Hitler's mass electoral support (the Depression crisis) made him a major player, the actual appointment in January 1933 was entirely the result of backroom conspiracies orchestrated by Papen, who foolishly believed he could control Hitler.",
                template: "The question of [_____________________] remains a central debate in modern scholarship. While traditional accounts emphasise the primary importance of Set, alternative interpretations suggest that the impact of Germany was a more decisive factor. This essay will argue that [insert your thesis statement here], as this position aligns most closely with the historical evidence."
              },
              {
                title: "2. The Significance of Papen's Intrigue",
                instruction: "Show how Papen directly brought Hitler to power in January 1933.",
                hint: "Explain that Papen, dismissed as Chancellor and seeking revenge against Schleicher, proposed a coalition to Hindenburg with Hitler as Chancellor and himself as Vice-Chancellor. He convinced Hindenburg that the conservative majority in the cabinet would 'tame' Hitler.",
                template: "On one hand, it is compelling to argue that The Significance of Papen was a critical factor. This is robustly supported by the evidence of Show, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Papen, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "3. Alternative Factor: The Great Depression & Mass Appeal",
                instruction: "Discuss the role of the economic collapse in driving the Nazi rise.",
                hint: "Detail how the Wall Street Crash led to 6 million unemployed, paralyzing Brüning's government and driving voters to the NSDAP (winning 230 seats in July 1932). This gave Hitler the political weight that made him unavoidable.",
                template: "On one hand, it is compelling to argue that Alternative Factor: The Great Depression & Mass Appeal was a critical factor. This is robustly supported by the evidence of Discuss, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Nazi, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "4. Alternative Factor: Joseph Goebbels & Nazi Campaigning",
                instruction: "Evaluate the role of propaganda and violence in the Nazi rise.",
                hint: "Mention Goebbels' modern campaigning (radio, flights over Germany, targeted posters) and the SA's street violence against communists, which projected an image of order amidst Weimar's chaos.",
                template: "On one hand, it is compelling to argue that Alternative Factor: Joseph Goebbels & Nazi Campaigning was a critical factor. This is robustly supported by the evidence of Evaluate, which demonstrated that [_____________________]. Furthermore, the significance of this is shown by Nazi, which directly resulted in [_____________________]. Consequently, this confirms that [_____________________]."
              },
              {
                title: "5. Conclusion",
                instruction: "Weigh Papen's specific trigger action against the mass context.",
                hint: "Conclude that while the Depression provided the explosive fuel, Franz von Papen was the spark that pulled the trigger—his backroom intrigue actively bypassed democratic channels to hand power to a dictator.",
                template: "In conclusion, while Weigh Papen Conclude played a highly significant role in [_____________________], it was ultimately Depression that acted as the decisive turning point. While the former provided the immediate political catalyst, the latter represented the fundamental underlying cause. Ultimately, [insert your final synthesised judgment here], which highlights that [_____________________]."
              }
            ]
          }
        ],
        sections: [
          {
            id: "4.1",
            title: "The Great Depression & Political Paralysis",
            blocks: [
              { type: 'text', content: "The Wall Street Crash of October 1929 triggered a devastating economic and political collapse, shattering the fragile foundations of Weimar democracy." },
              { type: 'list', items: [
                "Economic Shock: American banks recalled their short-term loans. German businesses failed, leading to a record 6 million unemployed by 1932 (33% of the workforce).",
                "Heinrich Brüning: Appointed Chancellor in 1930, he implemented brutal austerity cuts. When the Reichstag rejected his budget, he asked Hindenburg to pass it using Article 48 emergency decrees, bypassing democracy.",
                "Electoral Surge: In the September 1930 elections, Nazi seats leaped from 12 to 107, and by July 1932, they won 230 seats, becoming the largest party in the Reichstag."
              ] },
              { type: 'keyTerm', term: "Austerity", definition: "A set of harsh economic policies implemented by Chancellor Brüning, involving cutting government spending, slashing welfare benefits, and raising taxes during a depression." }
            ]
          },
          {
            id: "4.2",
            title: "Backroom Intrigues and Hitler's Appointment",
            blocks: [
              { type: 'text', content: "Between 1932 and 1933, conservative elites abandoned parliamentary democracy entirely, engaging in private conspiracies that ultimately handed power to Adolf Hitler." },
              { type: 'list', items: [
                "Intrigues of Schleicher & Papen: Schleicher orchestrated the fall of Brüning and appointed Franz von Papen. Following Papen's failure, Schleicher himself became Chancellor in late 1932.",
                "The Secret Deal (Jan 1933): Franz von Papen, seeking revenge against Schleicher, met secretly with Hitler. They proposed a coalition with Hitler as Chancellor and Papen as Vice-Chancellor, persuading Hindenburg that the conservative majority in the cabinet would 'tame' Hitler.",
                "30 January 1933: President Hindenburg officially appointed Adolf Hitler as Chancellor of Germany."
              ] }
            ]
          },
          {
            id: "4.3",
            title: "The Death of the Republic (Jan–March 1933)",
            blocks: [
              { type: 'text', content: "Once appointed, Hitler rapidly transformed the democracy into a totalitarian dictatorship using a combination of legal loopholes, violence, and terror." },
              { type: 'list', items: [
                "The Reichstag Fire (27 Feb 1933): A mysterious fire destroyed the parliament building. Hitler blamed the communists, persuading Hindenburg to sign the 'Reichstag Fire Decree', suspending all civil liberties.",
                "The Enabling Act (March 1933): Bypassing the Reichstag and allowing Hitler to pass laws on his own authority. Under SA intimidation and Center Party capitulation, the act passed, legally ending Weimar democracy."
              ] },
              { type: 'keyTerm', term: "Enabling Act", definition: "A March 1933 law passed under SA intimidation that transferred full legislative power from the Reichstag to Chancellor Hitler, establishing a legal dictatorship." }
            ]
          }
        ]
      }
    ]
  },
"1D": {
    id: "1D",
    title: "Britain, 1964\u201390",
    description: "Study in depth the fascinating years in Britain between Wilson\u2019s victory in 1964 and the downfall of Thatcher in 1990, witnessing deep social and economic transformation.",
    syllabus: [
      {
        id: 1,
        title: "1. Labour in Power",
        subtitle: "1964\u201370",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "1.1",
            title: "Wilson\u2019s Modernisation Agenda",
            blocks: [
              { type: 'text', content: "Harold Wilson\u2019s Labour government (1964\u201370) attempted to modernise Britain through economic planning, technological revolution, and social reform." },
              { type: 'list', items: [
                "The \u2018white hot heat of technology\u2019: Creation of the Ministry of Technology and the Department of Economic Affairs (DEA).",
                "Economic challenges: Balance of payments crisis and forced devaluation of sterling in 1967 from $2.80 to $2.40.",
                "\u2018In Place of Strife\u2019 (1969): Proposed trade union reforms withdrawn after backbench rebellion."
              ] },
              { type: 'keyTerm', term: "Devaluation", definition: "The 1967 reduction in sterling\u2019s value from $2.80 to $2.40, seen as a humiliating failure of Wilson\u2019s economic policy." }
            ]
          },
          {
            id: "1.2",
            title: "The Permissive Society",
            blocks: [
              { type: 'text', content: "The 1960s saw dramatic liberalisation of social laws, transforming British society." },
              { type: 'list', items: [
                "The Abortion Act (1967): Legalised abortion under certain conditions.",
                "The Sexual Offences Act (1967): Decriminalised homosexual acts between consenting adults aged 21.",
                "Divorce Reform Act (1969): Made irretrievable breakdown the sole ground for divorce.",
                "Abolition of the death penalty (1965, confirmed 1969)."
              ] },
              { type: 'examTip', content: "Was the permissive legislation a genuine liberal consensus or enlightened MPs pushing ahead of public opinion?" }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "2. The Rise and Fall of Thatcherism",
        subtitle: "1979\u201390",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "2.1",
            title: "The Winter of Discontent and Conservative Victory",
            blocks: [
              { type: 'text', content: "The Labour government of James Callaghan (1976\u201379) collapsed under economic crisis and industrial unrest." },
              { type: 'list', items: [
                "The IMF crisis (1976): Britain borrowed from the IMF, imposing deep spending cuts and ending the Keynesian consensus.",
                "The Winter of Discontent (1978\u201379): Widespread public sector strikes creating an image of Britain as ungovernable.",
                "Thatcher\u2019s election (May 1979): Promising to reverse decline, reduce union power, and roll back the state."
              ] },
              { type: 'keyTerm', term: "Winter of Discontent", definition: "The winter of 1978\u201379 marked by widespread public sector strikes against Labour\u2019s pay policy." }
            ]
          },
          {
            id: "2.2",
            title: "Thatcher\u2019s Economic Revolution",
            blocks: [
              { type: 'text', content: "Thatcher pursued radical economic liberalisation, privatisation, and monetarism." },
              { type: 'list', items: [
                "Monetarism: Targeting the money supply to control inflation. Interest rates hit 17%.",
                "Privatisation: British Telecom (1984), British Gas (1986), British Airways (1987), water and electricity.",
                "Union reform: Acts (1980\u201388) restricted picketing, closed shop, and required secret ballots before strikes.",
                "The \u2018Big Bang\u2019 (1986): Deregulation of the London Stock Exchange."
              ] },
              { type: 'examTip', content: "Thatcher\u2019s economic record: supporters credit ending decline, critics point to deindustrialisation and 3 million+ unemployed." }
            ]
          },
          {
            id: "2.3",
            title: "Social Division and the Fall of Thatcher",
            blocks: [
              { type: 'text', content: "Thatcher\u2019s policies created deep social divisions; her uncompromising style caused her downfall." },
              { type: 'list', items: [
                "The Falklands War (1982): Military victory transformed Thatcher\u2019s political fortunes.",
                "The Miners\u2019 Strike (1984\u201385): Thatcher\u2019s preparation led to defeat of the NUM.",
                "The Poll Tax (Community Charge, 1989\u201390): Flat\u2011rate local tax provoking mass protests; immediate cause of Thatcher\u2019s fall.",
                "Thatcher\u2019s resignation (Nov 1990): John Major succeeded as Prime Minister."
              ] },
              { type: 'keyTerm', term: "Poll Tax", definition: "The Community Charge, a flat-rate local tax provoking widespread civil disobedience." }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "3. Social Change in Britain",
        subtitle: "1964\u201390",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "3.1",
            title: "Immigration and Race Relations",
            blocks: [
              { type: 'text', content: "Post\u2011war immigration transformed British society, generating both enrichment and tension." },
              { type: 'list', items: [
                "Commonwealth immigration peaked in the early 1960s, driven by labour shortages.",
                "Enoch Powell\u2019s \u2018Rivers of Blood\u2019 speech (1968): Won massive public support.",
                "Race Relations Acts: 1965 (public places), 1968 (housing/employment), 1976 (CRE)."
              ] },
              { type: 'examTip', content: "Evaluate the tension between restrictive immigration controls and progressive anti-discrimination legislation." }
            ]
          },
          {
            id: "3.2",
            title: "The End of Consensus",
            blocks: [
              { type: 'text', content: "The post\u2011war consensus came under increasing strain and was eventually dismantled." },
              { type: 'list', items: [
                "The Troubles in Northern Ireland (1968\u201398): Bloody Sunday (1972), Birmingham bombs (1974), Hunger Strikes (1981).",
                "Rise of third parties: SNP, Plaid Cymru, and the Liberal\u2011SDP Alliance (1981).",
                "European integration: Britain joined the EEC (1973); 1975 referendum confirmed membership with 67% support."
              ] },
              { type: 'keyTerm', term: "Post\u2011war Consensus", definition: "The agreement between Labour and Conservatives (1945\u201379) on Keynesian economics, welfare state, full employment, and mixed economy." }
            ]
          }
        ]
      }
    ]
  },
};

function KeyTermBlock({ term, definition }: { key?: string | number, term: string, definition: ReactNode }) {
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
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const listItemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

export default function Paper1() {
  const navigate = useNavigate();
  const [activeOption, setActiveOption] = useState<string | null>(null);
  const [activeTopicId, setActiveTopicId] = useState<number>(1);
  const [activeWritingGuide, setActiveWritingGuide] = useState<PastPaper | null>(null);
  const [isHeaderCollapsed, setIsHeaderCollapsed] = useState(true);

  if (activeOption) {
    const option = optionsData[activeOption];
    const activeTopic = option.syllabus.find(t => t.id === activeTopicId) || option.syllabus[0];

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
                        <FileText className="w-3 h-3" /> Unit 1 Option {option.id}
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
          {/* Sidebar: Navigation Structure */}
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
                        layoutId={`activeIndicatorDepth-${option.id}`}
                        className="absolute left-0 top-0 bottom-0 w-1 bg-[#C44D32]"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <div className={`font-sans text-[10px] font-bold uppercase tracking-widest mb-1 transition-colors ${isActive ? 'text-[#C44D32]' : 'text-gray-400'}`}>
                      {topic.subtitle}
                    </div>
                    <h3 className={`font-serif text-lg font-bold leading-tight transition-colors ${isActive ? 'text-[#1A1A1A]' : 'text-gray-600 group-hover:text-[#1A1A1A]'}`}>
                      {topic.title}
                    </h3>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Note Content Area */}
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
                           onClick={() => exportElementToPDF(
                                `topic-content-${activeTopic.id}`,
                                `${activeTopic.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_notes`
                              )}
                           className="bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] px-4 py-2 font-black uppercase tracking-widest text-xs hover:bg-gray-50 flex items-center gap-2 shadow-[2px_2px_0_0_#1A1A1A] active:translate-y-0.5 active:shadow-[0_0_0_0_#1A1A1A] transition-all"
                         >
                           <FileText className="w-4 h-4" /> Download Notes
                         </button>
                        )}
                        {activeTopic.hasSlides && (
                         <button 
                           onClick={() => navigate('/slides', { state: { course: activeOption === '1A' ? 'france' : activeOption === '1C' ? 'germany' : 'france' } })}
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
                          <span className="bg-[#C44D32] text-white px-2 py-0.5 text-sm shrink-0">{section.id}</span>
                          {section.title}
                        </h3>

                        <div className="space-y-6 text-[#1A1A1A] font-sans">
                          {section.blocks.map((block, idx) => {
                            if (block.type === 'text') {
                              return <p key={idx} className="text-base leading-relaxed text-gray-800">{block.content}</p>;
                            }
                            
                            if (block.type === 'list') {
                              return (
                                <motion.ul 
                                  key={idx} 
                                  variants={listContainerVariants}
                                  initial="hidden"
                                  animate="show"
                                  className="space-y-3 pl-2"
                                >
                                  {block.items.map((item, i) => (
                                    <motion.li key={i} variants={listItemVariants as any} className="flex gap-3 group">
                                      <div className="w-1.5 h-1.5 bg-[#1A1A1A] rounded-full mt-2.5 shrink-0 group-hover:bg-[#C44D32] transition-colors"></div>
                                      <div className="text-base leading-relaxed text-gray-800">{item}</div>
                                    </motion.li>
                                  ))}
                                </motion.ul>
                              );
                            }

                            if (block.type === 'examTip') {
                              return (
                                <motion.div 
                                  key={idx} 
                                  whileHover={{ y: -2 }}
                                  className="my-6 border border-[#C44D32] bg-[#FDF8F6] p-5 lg:p-6 relative transition-transform"
                                >
                                  <div className="absolute -top-3 left-4 bg-[#C44D32] text-white font-bold uppercase tracking-widest text-[9px] px-2 py-1 flex items-center gap-1.5">
                                    <Lightbulb className="w-3 h-3" /> Exam Tip
                                  </div>
                                  <p className="text-sm font-medium leading-relaxed text-[#C44D32]">{block.content}</p>
                                </motion.div>
                              );
                            }

                            if (block.type === 'keyTerm') {
                              return <KeyTermBlock key={idx} term={block.term} definition={block.definition} />;
                            }

                            return null;
                          })}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Past Papers Section */}
                  {activeTopic.pastPapers && activeTopic.pastPapers.length > 0 && (
                    <div className="mt-16 pt-10 border-t-2 border-[#1A1A1A]">
                      <h3 className="font-serif text-2xl font-black text-[#1A1A1A] mb-8 flex items-center gap-3">
                        <Download className="w-6 h-6 text-[#C44D32]" />
                        Past Exam Questions (Edexcel)
                      </h3>
                      <div className="grid grid-cols-1 gap-6">
                        {activeTopic.pastPapers.map((paper) => (
                          <div key={paper.id} className="border-2 border-[#1A1A1A] bg-white p-6 shadow-[6px_6px_0_0_#1A1A1A] flex flex-col md:flex-row md:items-center gap-6 group hover:translate-y-1 hover:shadow-none transition-all">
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

                  {/* Bottom Nav / Next Topic */}
                  <div className="mt-16 pt-8 border-t border-gray-200 flex justify-end">
                     {option.syllabus.findIndex(t => t.id === activeTopicId) < option.syllabus.length - 1 && (
                       <button 
                         onClick={() => setActiveTopicId(option.syllabus[option.syllabus.findIndex(t => t.id === activeTopicId) + 1].id)}
                         className="group inline-flex items-center gap-4 bg-[#1A1A1A] text-white px-6 py-4 hover:bg-[#C44D32] transition-colors"
                       >
                         <div className="text-left">
                           <div className="font-sans text-[9px] font-bold uppercase tracking-widest text-gray-400 group-hover:text-white/70 mb-1 transition-colors">Next Topic</div>
                           <div className="font-serif font-bold text-sm">
                             {option.syllabus[option.syllabus.findIndex(t => t.id === activeTopicId) + 1].title}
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
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-gray-500 mb-4">Unit 1: Depth Study with Interpretations</p>
        <h1 className="text-[clamp(3rem,6vw,90px)] leading-[0.85] font-black tracking-tighter uppercase max-w-4xl">
          DEPTH & <br/> <span className="italic text-[#C44D32]">INTERPRETATIONS</span>
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed pt-6 font-sans font-light text-gray-700">
          Unit 1 investigates the history of one country in detail over a relatively short period. You will develop critical skills to understand the period in depth and evaluate different historical interpretations of key events.
        </p>
      </div>

      <div className="max-w-7xl">
        <h2 className="font-serif italic text-3xl font-bold mb-8 text-[#1A1A1A]">Curriculum Options</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {Object.values(optionsData).map((opt) => (
            <div key={opt.id} className="group border-2 border-[#1A1A1A] bg-white p-8 shadow-[8px_8px_0_0_#1A1A1A] hover:translate-y-1 hover:shadow-[4px_4px_0_0_#1A1A1A] transition-all flex flex-col">
              <div className="font-sans text-[10px] font-black tracking-widest text-[#C44D32] uppercase mb-4">Option {opt.id}</div>
              <h3 className="font-serif font-black text-2xl leading-tight text-[#1A1A1A] mb-4">{opt.title}</h3>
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
