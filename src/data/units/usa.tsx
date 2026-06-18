import { ReactNode } from "react";

export const usaData = {
  title: "Paper 3: The USA 1763–1865",
  weeks: [
    {
      weekId: 1,
      title: "1. The Path to Independence (1763–76)",
      assignments: [
        {
          id: 1,
          type: "basic",
          title: "Concept Map: Acts and Reactions",
          description: (
            <>
              Create a detailed timeline tracing British legislation (Stamp Act, Townshend Acts, Coercive Acts) and colonial reactions.
            </>
          )
        },
        {
          id: 2,
          type: "exam",
          title: "Past Paper Essay: Causes of Revolution",
          description: (
            <>
              Economic grievances, rather than ideological principles, were the primary cause of the American Revolution. How far do you agree?
            </>
          )
        }
      ],
      periods: [
        {
          id: 1,
          title: "L1: The End of Salutary Neglect (1763)",
          duration: "45 min",
          objective: "Analyze the consequences of the Seven Years' War on British colonial policy.",
          slides: [
            {
              id: 1,
              title: "Intro: The End of Salutary Neglect (1763)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Allan_Ramsay_%28artist%29_-_Portrait_of_George_III_-_WGA18994.jpg/800px-Allan_Ramsay_%28artist%29_-_Portrait_of_George_III_-_WGA18994.jpg",
              narrationScript: "Welcome to our core analysis of L1: The End of Salutary Neglect (1763). Today, our central objective is to analyze the consequences of the seven years' war on british colonial policy. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L1: The End of Salutary Neglect (1763)</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "The Price of Empire",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/NorthAmerica1762-83.png/800px-NorthAmerica1762-83.png",
              narrationScript: "The Price of Empire was a crucial element in the lesson. This development demonstrates how wwi expenditures left the british empire with a crushing national debt of £133 million. and directly resulted in london officials concluded the colonies should pay for their own defense.",
              points: [
                <><b>Key Point:</b> WWI expenditures left the British Empire with a crushing national debt of £133 million.</>,
                <><b>Historical Detail:</b> London officials concluded the colonies should pay for their own defense.</>,
                <><b>Analysis:</b> Terminated the long-standing policy of Salutary Neglect.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Price of Empire. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Price of Empire and the broader lessons."
            },
            {
              id: 3,
              title: "The Proclamation of 1763",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/NorthAmerica1762-83.png/800px-NorthAmerica1762-83.png",
              narrationScript: "The Proclamation of 1763 was a crucial element in the lesson. This development demonstrates how drawn to pacify native american coalitions after pontiac's rebellion. and directly resulted in prohibits colonial settlement west of the appalachian mountains.",
              points: [
                <><b>Key Point:</b> Drawn to pacify Native American coalitions after Pontiac's Rebellion.</>,
                <><b>Historical Detail:</b> Prohibits colonial settlement west of the Appalachian Mountains.</>,
                <><b>Analysis:</b> Deeply angered pioneering families and colonial land speculators.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Proclamation of 1763. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Proclamation of 1763 and the broader lessons."
            },
            {
              id: 4,
              title: "The Sugar Act of 1764",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/George_Grenville_%281712%E2%80%931770%29_by_William_Hoare_%281707-1792%29.jpg/800px-George_Grenville_%281712%E2%80%931770%29_by_William_Hoare_%281707-1792%29.jpg",
              narrationScript: "The Sugar Act of 1764 was a crucial element in the lesson. This development demonstrates how  george grenville rigidly enforced molasses tariffs under the sugar act. and directly resulted in targeted new england smuggling networks trading with foreign ports.",
              points: [
                <><b>Key Point:</b>  George Grenville rigidly enforced molasses tariffs under the Sugar Act.</>,
                <><b>Historical Detail:</b> Targeted New England smuggling networks trading with foreign ports.</>,
                <><b>Analysis:</b> Established the precedent of taxing the colonies to raise revenue.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Sugar Act of 1764. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Sugar Act of 1764 and the broader lessons."
            },
            {
              id: 5,
              title: "The Currency Act of 1764",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/US-Colonial_%28PA-115%29-Pennsylvania-18_Jun_1764.jpg/800px-US-Colonial_%28PA-115%29-Pennsylvania-18_Jun_1764.jpg",
              narrationScript: "The Currency Act of 1764 was a crucial element in the lesson. This development demonstrates how banned the printing of paper currency by colonial legislatures. and directly resulted in triggered a severe liquidity crisis due to chronic metal shortages.",
              points: [
                <><b>Key Point:</b> Banned the printing of paper currency by colonial legislatures.</>,
                <><b>Historical Detail:</b> Triggered a severe liquidity crisis due to chronic metal shortages.</>,
                <><b>Analysis:</b> Convinced merchants that British policies suppressed local independence.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Currency Act of 1764. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Currency Act of 1764 and the broader lessons."
            },
            {
              id: 6,
              title: "Writs of Assistance",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/John_Locke.jpg/800px-John_Locke.jpg",
              narrationScript: "Writs of Assistance was a crucial element in the lesson. This development demonstrates how general search warrants requiring no probable cause or specific targets. and directly resulted in empowered customs officers to enter private residences and shops.",
              points: [
                <><b>Key Point:</b> General search warrants requiring no probable cause or specific targets.</>,
                <><b>Historical Detail:</b> Empowered customs officers to enter private residences and shops.</>,
                <><b>Analysis:</b> Boston lawyer James Otis challenged the writs in a historic court case.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Writs of Assistance. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Writs of Assistance and the broader lessons."
            },
            {
              id: 7,
              title: "Ideological Roots & James Otis",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/James_Otis_Jr._1755.jpg/800px-James_Otis_Jr._1755.jpg",
              narrationScript: "Ideological Roots & James Otis was a crucial element in the lesson. This development demonstrates how otis declared that 'an act against the constitution is void', citing locke. and directly resulted in laid the intellectual foundation for early representative arguments.",
              points: [
                <><b>Key Point:</b> Otis declared that 'an act against the Constitution is void', citing Locke.</>,
                <><b>Historical Detail:</b> Laid the intellectual foundation for early representative arguments.</>,
                <><b>Analysis:</b> Synthesized natural rights theory to oppose arbitrary parliamentary acts.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Ideological Roots & James Otis. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Ideological Roots & James Otis and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: The End of Salutary Neglect (1763)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Quill_pen1.jpg/800px-Quill_pen1.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L1: The End of Salutary Neglect (1763)</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 2,
          title: "L2: The Stamp Act Crisis (1765-1766)",
          duration: "45 min",
          objective: "Examine the ideological and popular backlash against direct internal taxation.",
          slides: [
            {
              id: 1,
              title: "Intro: The Stamp Act Crisis (1765-1766)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/1765_BostoniansReadingStampAct.png/800px-1765_BostoniansReadingStampAct.png",
              narrationScript: "Welcome to our core analysis of L2: The Stamp Act Crisis (1765-1766). Today, our central objective is to examine the ideological and popular backlash against direct internal taxation. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L2: The Stamp Act Crisis (1765-1766)</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "The Stamp Act of 1765",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Proof_sheet_of_one_penny_stamps_Stamp_Act_1765.jpg/800px-Proof_sheet_of_one_penny_stamps_Stamp_Act_1765.jpg",
              narrationScript: "The Stamp Act of 1765 was a crucial element in the lesson. This development demonstrates how first direct internal tax, requiring stamps on all printed papers. and directly resulted in fiercely opposed by lawyers, printers, and tavern keepers.",
              points: [
                <><b>Key Point:</b> First direct internal tax, requiring stamps on all printed papers.</>,
                <><b>Historical Detail:</b> Fiercely opposed by lawyers, printers, and tavern keepers.</>,
                <><b>Analysis:</b> Sparked the constitutional cry: 'No taxation without representation'.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Stamp Act of 1765. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Stamp Act of 1765 and the broader lessons."
            },
            {
              id: 3,
              title: "The Sons of Liberty",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Philip_Dawe_%28attributed%29%2C_The_Bostonians_Paying_the_Excise-man%2C_or_Tarring_and_Feathering_%281774%29.jpg/800px-Philip_Dawe_%28attributed%29%2C_The_Bostonians_Paying_the_Excise-man%2C_or_Tarring_and_Feathering_%281774%29.jpg",
              narrationScript: "The Sons of Liberty was a crucial element in the lesson. This development demonstrates how secret activist networks formed to organize mob resistance and protests. and directly resulted in used intimidation and tarring-and-feathering against tax collectors.",
              points: [
                <><b>Key Point:</b> Secret activist networks formed to organize mob resistance and protests.</>,
                <><b>Historical Detail:</b> Used intimidation and tarring-and-feathering against tax collectors.</>,
                <><b>Analysis:</b> Forced the resignation of stamp distributors before the act took effect.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Sons of Liberty. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Sons of Liberty and the broader lessons."
            },
            {
              id: 4,
              title: "Virginia Resolves & Patrick Henry",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Patrick_Henry_Rothermel.jpg/800px-Patrick_Henry_Rothermel.jpg",
              narrationScript: "Virginia Resolves & Patrick Henry was a crucial element in the lesson. This development demonstrates how henry introduced resolutions declaring only assemblies could tax virginians. and directly resulted in warned king george of caesar's fate in a dramatic public speech.",
              points: [
                <><b>Key Point:</b> Henry introduced resolutions declaring only assemblies could tax Virginians.</>,
                <><b>Historical Detail:</b> Warned King George of Caesar's fate in a dramatic public speech.</>,
                <><b>Analysis:</b> Galvanized other assemblies to pass similar bold constitutional resolutions.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Virginia Resolves & Patrick Henry. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Virginia Resolves & Patrick Henry and the broader lessons."
            },
            {
              id: 5,
              title: "The Stamp Act Congress",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Federal_Hall%2C_Wall_Street%2C_1789.jpg/800px-Federal_Hall%2C_Wall_Street%2C_1789.jpg",
              narrationScript: "The Stamp Act Congress was a crucial element in the lesson. This development demonstrates how first coordinated inter-colonial political gathering, meeting in new york. and directly resulted in drafted the declaration of rights and grievances for the crown.",
              points: [
                <><b>Key Point:</b> First coordinated inter-colonial political gathering, meeting in New York.</>,
                <><b>Historical Detail:</b> Drafted the Declaration of Rights and Grievances for the crown.</>,
                <><b>Analysis:</b> Affirmed loyalty to the king but rejected parliamentary taxation.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Stamp Act Congress. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Stamp Act Congress and the broader lessons."
            },
            {
              id: 6,
              title: "Economic Non-Importation",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Burning_of_Stamp_Act_cph.3b53085.jpg/800px-Burning_of_Stamp_Act_cph.3b53085.jpg",
              narrationScript: "Economic Non-Importation was a crucial element in the lesson. This development demonstrates how colonial merchants signed binding agreements to boycott british trade. and directly resulted in unsold inventories pressured british merchants to petition parliament.",
              points: [
                <><b>Key Point:</b> Colonial merchants signed binding agreements to boycott British trade.</>,
                <><b>Historical Detail:</b> Unsold inventories pressured British merchants to petition Parliament.</>,
                <><b>Analysis:</b> Proved that economic leverage was the colonies' most powerful weapon.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Economic Non-Importation. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Economic Non-Importation and the broader lessons."
            },
            {
              id: 7,
              title: "The Repeal & Declaratory Act",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Stamp_Act_Repeal%27d.jpg/800px-Stamp_Act_Repeal%27d.jpg",
              narrationScript: "The Repeal & Declaratory Act was a crucial element in the lesson. This development demonstrates how parliament repealed the stamp act under severe merchant pressure in 1766. and directly resulted in simultaneously passed the declaratory act to affirm absolute sovereignty.",
              points: [
                <><b>Key Point:</b> Parliament repealed the Stamp Act under severe merchant pressure in 1766.</>,
                <><b>Historical Detail:</b> Simultaneously passed the Declaratory Act to affirm absolute sovereignty.</>,
                <><b>Analysis:</b> Asserted power to bind the colonies 'in all cases whatsoever'.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Repeal & Declaratory Act. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Repeal & Declaratory Act and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: The Stamp Act Crisis (1765-1766)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Quill_pen1.jpg/800px-Quill_pen1.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L2: The Stamp Act Crisis (1765-1766)</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 3,
          title: "L3: Townshend Duties & Boston Massacre (1767-1770)",
          duration: "45 min",
          objective: "Understand the renewed tensions from indirect taxation and military occupation.",
          slides: [
            {
              id: 1,
              title: "Intro: Townshend Duties & Boston Massacre (1767-1770)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Boston_Massacre_high-res.jpg/800px-Boston_Massacre_high-res.jpg",
              narrationScript: "Welcome to our core analysis of L3: Townshend Duties & Boston Massacre (1767-1770). Today, our central objective is to understand the renewed tensions from indirect taxation and military occupation. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L3: Townshend Duties & Boston Massacre (1767-1770)</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "The Townshend Acts",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/CharlesTownshend.jpg/800px-CharlesTownshend.jpg",
              narrationScript: "The Townshend Acts was a crucial element in the lesson. This development demonstrates how duties on imported glass, lead, paint, paper, and tea in 1767. and directly resulted in designated revenues to pay governors, removing assembly control.",
              points: [
                <><b>Key Point:</b> Duties on imported glass, lead, paint, paper, and tea in 1767.</>,
                <><b>Historical Detail:</b> Designated revenues to pay governors, removing assembly control.</>,
                <><b>Analysis:</b> Assemblies immediately protested this threat to their self-government.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Townshend Acts. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Townshend Acts and the broader lessons."
            },
            {
              id: 3,
              title: "Letters from a Farmer",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/John_Dickinson_portrait.jpg/800px-John_Dickinson_portrait.jpg",
              narrationScript: "Letters from a Farmer was a crucial element in the lesson. This development demonstrates how john dickinson argued that taxes to raise revenue were unconstitutional. and directly resulted in emphasized that parliament had no right to tax colonies for money.",
              points: [
                <><b>Key Point:</b> John Dickinson argued that taxes to raise revenue were unconstitutional.</>,
                <><b>Historical Detail:</b> Emphasized that Parliament had no right to tax colonies for money.</>,
                <><b>Analysis:</b> Encouraged coordinated non-importation agreements across colonies.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Letters from a Farmer. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Letters from a Farmer and the broader lessons."
            },
            {
              id: 4,
              title: "The Circular Letter Controversy",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Samuel_Adams_by_John_Singleton_Copley.jpg/800px-Samuel_Adams_by_John_Singleton_Copley.jpg",
              narrationScript: "The Circular Letter Controversy was a crucial element in the lesson. This development demonstrates how massachusetts urged other colonies to coordinate peaceful resistance. and directly resulted in london ordered governors to dissolve any assembly endorsing the letter.",
              points: [
                <><b>Key Point:</b> Massachusetts urged other colonies to coordinate peaceful resistance.</>,
                <><b>Historical Detail:</b> London ordered governors to dissolve any assembly endorsing the letter.</>,
                <><b>Analysis:</b> Elected legislatures dissolved across colonies, triggering outrage.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Circular Letter Controversy. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Circular Letter Controversy and the broader lessons."
            },
            {
              id: 5,
              title: "The Liberty Affair of 1768",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/John_Hancock_painting.jpg/800px-John_Hancock_painting.jpg",
              narrationScript: "The Liberty Affair of 1768 was a crucial element in the lesson. This development demonstrates how john hancock's sloop seized on smuggling charges, sparking riots. and directly resulted in customs officials fled to castle william for military protection.",
              points: [
                <><b>Key Point:</b> John Hancock's sloop seized on smuggling charges, sparking riots.</>,
                <><b>Historical Detail:</b> Customs officials fled to Castle William for military protection.</>,
                <><b>Analysis:</b> Prompted London to dispatch regular army troops to occupy Boston.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Liberty Affair of 1768. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Liberty Affair of 1768 and the broader lessons."
            },
            {
              id: 6,
              title: "The Boston Occupation",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/A_view_of_the_Town_of_Boston_in_New_England_and_British_ships_of_war_landing_their_troops%2C_1768_-_DPLA_-_4ed4e8f50042094f750ac013412bb26d.jpg/800px-A_view_of_the_Town_of_Boston_in_New_England_and_British_ships_of_war_landing_their_troops%2C_1768_-_DPLA_-_4ed4e8f50042094f750ac013412bb26d.jpg",
              narrationScript: "The Boston Occupation was a crucial element in the lesson. This development demonstrates how four regiments occupied a town of 16,000, creating constant friction. and directly resulted in soldiers competed for local jobs, driving down bostonian wages.",
              points: [
                <><b>Key Point:</b> Four regiments occupied a town of 16,000, creating constant friction.</>,
                <><b>Historical Detail:</b> Soldiers competed for local jobs, driving down Bostonian wages.</>,
                <><b>Analysis:</b> Harassment and street fights made a violent clash highly inevitable.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Boston Occupation. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Boston Occupation and the broader lessons."
            },
            {
              id: 7,
              title: "The Boston Massacre",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Boston_Massacre_high-res.jpg/800px-Boston_Massacre_high-res.jpg",
              narrationScript: "The Boston Massacre was a crucial element in the lesson. This development demonstrates how a mob cornered a lone sentry outside the customs house in march 1770. and directly resulted in soldiers fired into the crowd, killing five, including crispus attucks.",
              points: [
                <><b>Key Point:</b> A mob cornered a lone sentry outside the Customs House in March 1770.</>,
                <><b>Historical Detail:</b> Soldiers fired into the crowd, killing five, including Crispus Attucks.</>,
                <><b>Analysis:</b> Paul Revere published sensationalized engravings of the 'Massacre'.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Boston Massacre. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Boston Massacre and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: Townshend Duties & Boston Massacre (1767-1770)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Quill_pen1.jpg/800px-Quill_pen1.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L3: Townshend Duties & Boston Massacre (1767-1770)</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 4,
          title: "L4: Tea Act & Intolerable Acts (1773-1774)",
          duration: "45 min",
          objective: "Analyze the escalatory cycle of the Boston Tea Party and the Coercive Acts.",
          slides: [
            {
              id: 1,
              title: "Intro: Tea Act & Intolerable Acts (1773-1774)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/The_destruction_of_tea_at_Boston_Harbor.jpg/800px-The_destruction_of_tea_at_Boston_Harbor.jpg",
              narrationScript: "Welcome to our core analysis of L4: Tea Act & Intolerable Acts (1773-1774). Today, our central objective is to analyze the escalatory cycle of the boston tea party and the coercive acts. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L4: Tea Act & Intolerable Acts (1773-1774)</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "The Gaspee Affair of 1772",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Gaspee_Affair.jpg/800px-Gaspee_Affair.jpg",
              narrationScript: "The Gaspee Affair of 1772 was a crucial element in the lesson. This development demonstrates how patriots burned the hms gaspee customs ship in rhode island. and directly resulted in london's plan to try suspects in england sparked legal outrage.",
              points: [
                <><b>Key Point:</b> Patriots burned the HMS Gaspee customs ship in Rhode Island.</>,
                <><b>Historical Detail:</b> London's plan to try suspects in England sparked legal outrage.</>,
                <><b>Analysis:</b> Reignited fears of the erosion of colonial trial-by-jury rights.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Gaspee Affair of 1772. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Gaspee Affair of 1772 and the broader lessons."
            },
            {
              id: 3,
              title: "Committees of Correspondence",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Samuel_Adams_by_John_Singleton_Copley.jpg/800px-Samuel_Adams_by_John_Singleton_Copley.jpg",
              narrationScript: "Committees of Correspondence was a crucial element in the lesson. This development demonstrates how samuel adams created a letter network to share political intelligence. and directly resulted in established the communication infrastructure for a unified front.",
              points: [
                <><b>Key Point:</b> Samuel Adams created a letter network to share political intelligence.</>,
                <><b>Historical Detail:</b> Established the communication infrastructure for a unified front.</>,
                <><b>Analysis:</b> Functioned as a shadow government bypassing royal post offices.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Committees of Correspondence. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Committees of Correspondence and the broader lessons."
            },
            {
              id: 4,
              title: "The Tea Act of 1773",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Boston_Tea_Party_Currier_colored.jpg/800px-Boston_Tea_Party_Currier_colored.jpg",
              narrationScript: "The Tea Act of 1773 was a crucial element in the lesson. This development demonstrates how granted the east india company a monopoly on the colonial tea trade. and directly resulted in lowered tea prices below smuggled goods while retaining the tax.",
              points: [
                <><b>Key Point:</b> Granted the East India Company a monopoly on the colonial tea trade.</>,
                <><b>Historical Detail:</b> Lowered tea prices below smuggled goods while retaining the tax.</>,
                <><b>Analysis:</b> Viewed as a trick to force acceptance of parliamentary taxation.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Tea Act of 1773. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Tea Act of 1773 and the broader lessons."
            },
            {
              id: 5,
              title: "The Boston Tea Party",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/The_destruction_of_tea_at_Boston_Harbor.jpg/800px-The_destruction_of_tea_at_Boston_Harbor.jpg",
              narrationScript: "The Boston Tea Party was a crucial element in the lesson. This development demonstrates how patriots refused to land east india tea; governor refused departure. and directly resulted in sons of liberty dumped 342 tea chests (£10,000 value) in the harbor.",
              points: [
                <><b>Key Point:</b> Patriots refused to land East India tea; Governor refused departure.</>,
                <><b>Historical Detail:</b> Sons of Liberty dumped 342 tea chests (£10,000 value) in the harbor.</>,
                <><b>Analysis:</b> Represented a deliberate, irreversible destruction of crown property.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Boston Tea Party. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Boston Tea Party and the broader lessons."
            },
            {
              id: 6,
              title: "The Coercive Acts of 1774",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Philip_Dawe_%28attributed%29%2C_The_Bostonians_Paying_the_Excise-man%2C_or_Tarring_and_Feathering_%281774%29.jpg/800px-Philip_Dawe_%28attributed%29%2C_The_Bostonians_Paying_the_Excise-man%2C_or_Tarring_and_Feathering_%281774%29.jpg",
              narrationScript: "The Coercive Acts of 1774 was a crucial element in the lesson. This development demonstrates how passed to punish massachusetts: closed boston port, suspended charter. and directly resulted in quartering act allowed housing troops in private occupied buildings.",
              points: [
                <><b>Key Point:</b> Passed to punish Massachusetts: closed Boston Port, suspended charter.</>,
                <><b>Historical Detail:</b> Quartering Act allowed housing troops in private occupied buildings.</>,
                <><b>Analysis:</b> Labeled 'Intolerable Acts' in America, prompting unified opposition.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Coercive Acts of 1774. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Coercive Acts of 1774 and the broader lessons."
            },
            {
              id: 7,
              title: "The Quebec Act of 1774",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Quebec_Act_1774_map.png/800px-Quebec_Act_1774_map.png",
              narrationScript: "The Quebec Act of 1774 was a crucial element in the lesson. This development demonstrates how extended quebec border to the ohio river, blocking colonial land claims. and directly resulted in guaranteed practice of catholicism, sparking protestant paranoia.",
              points: [
                <><b>Key Point:</b> Extended Quebec border to the Ohio River, blocking colonial land claims.</>,
                <><b>Historical Detail:</b> Guaranteed practice of Catholicism, sparking Protestant paranoia.</>,
                <><b>Analysis:</b> Established government without an assembly, feared as an autocracy blueprint.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Quebec Act of 1774. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Quebec Act of 1774 and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: Tea Act & Intolerable Acts (1773-1774)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Quill_pen1.jpg/800px-Quill_pen1.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L4: Tea Act & Intolerable Acts (1773-1774)</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 5,
          title: "L5: 1st Continental Congress & Lexington (1774-1775)",
          duration: "45 min",
          objective: "Trace the final steps toward armed conflict and united rebellion.",
          slides: [
            {
              id: 1,
              title: "Intro: 1st Continental Congress & Lexington (1774-1775)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/CarpentersHall00.jpg/800px-CarpentersHall00.jpg",
              narrationScript: "Welcome to our core analysis of L5: 1st Continental Congress & Lexington (1774-1775). Today, our central objective is to trace the final steps toward armed conflict and united rebellion. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L5: 1st Continental Congress & Lexington (1774-1775)</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "First Continental Congress",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/CarpentersHall00.jpg/800px-CarpentersHall00.jpg",
              narrationScript: "First Continental Congress was a crucial element in the lesson. This development demonstrates how delegates from 12 colonies met in philadelphia in september 1774. and directly resulted in endorsed suffolk resolves, calling for the arming of local militias.",
              points: [
                <><b>Key Point:</b> Delegates from 12 colonies met in Philadelphia in September 1774.</>,
                <><b>Historical Detail:</b> Endorsed Suffolk Resolves, calling for the arming of local militias.</>,
                <><b>Analysis:</b> Created the Continental Association to enforce a total trade boycott.</>
              ],
              visualPrompt: "Detailed historical setting focusing on First Continental Congress. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between First Continental Congress and the broader lessons."
            },
            {
              id: 3,
              title: "Patrick Henry's Speech",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Patrick_Henry_Rothermel.jpg/800px-Patrick_Henry_Rothermel.jpg",
              narrationScript: "Patrick Henry's Speech was a crucial element in the lesson. This development demonstrates how declared war inevitable at the virginia convention in march 1775. and directly resulted in delivered the famous call: 'give me liberty, or give me death!'",
              points: [
                <><b>Key Point:</b> Declared war inevitable at the Virginia Convention in March 1775.</>,
                <><b>Historical Detail:</b> Delivered the famous call: 'Give me liberty, or give me death!'</>,
                <><b>Analysis:</b> Convinced moderate delegates to prepare for armed conflict.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Patrick Henry's Speech. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Patrick Henry's Speech and the broader lessons."
            },
            {
              id: 4,
              title: "The Midnight Ride",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Midnight_Ride_of_Paul_Revere_by_Edward_Mason_Eggleston.jpg/800px-Midnight_Ride_of_Paul_Revere_by_Edward_Mason_Eggleston.jpg",
              narrationScript: "The Midnight Ride was a crucial element in the lesson. This development demonstrates how paul revere and others rode to warn adams and hancock of arrest. and directly resulted in utilized church tower lanterns ('one if by land, two if by sea').",
              points: [
                <><b>Key Point:</b> Paul Revere and others rode to warn Adams and Hancock of arrest.</>,
                <><b>Historical Detail:</b> Utilized church tower lanterns ('One if by land, two if by sea').</>,
                <><b>Analysis:</b> Mobilized local minutemen to defend Concord gunpowder stores.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Midnight Ride. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Midnight Ride and the broader lessons."
            },
            {
              id: 5,
              title: "Lexington: First Shots",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Battle_of_Lexington_by_Nicolas_Ponce.jpg/800px-Battle_of_Lexington_by_Nicolas_Ponce.jpg",
              narrationScript: "Lexington: First Shots was a crucial element in the lesson. This development demonstrates how seventy minutemen faced british regulars on lexington green at dawn. and directly resulted in an unknown shot fired, prompting a volley that killed eight patriots.",
              points: [
                <><b>Key Point:</b> Seventy minutemen faced British regulars on Lexington Green at dawn.</>,
                <><b>Historical Detail:</b> An unknown shot fired, prompting a volley that killed eight patriots.</>,
                <><b>Analysis:</b> Marked the 'shot heard round the world' and the outbreak of war.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Lexington: First Shots. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Lexington: First Shots and the broader lessons."
            },
            {
              id: 6,
              title: "The Battle of Concord",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Concord_Retreat.png/800px-Concord_Retreat.png",
              narrationScript: "The Battle of Concord was a crucial element in the lesson. This development demonstrates how minutemen fired back at north bridge, forcing a british retreat. and directly resulted in guerrilla tactics harassed the retreating column along a 16-mile march.",
              points: [
                <><b>Key Point:</b> Minutemen fired back at North Bridge, forcing a British retreat.</>,
                <><b>Historical Detail:</b> Guerrilla tactics harassed the retreating column along a 16-mile march.</>,
                <><b>Analysis:</b> British suffered over 250 casualties, retreats inside Boston.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Battle of Concord. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Battle of Concord and the broader lessons."
            },
            {
              id: 7,
              title: "The Battle of Bunker Hill",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/The_death_of_general_warren_at_the_battle_of_bunker_hill.jpg/800px-The_death_of_general_warren_at_the_battle_of_bunker_hill.jpg",
              narrationScript: "The Battle of Bunker Hill was a crucial element in the lesson. This development demonstrates how colonial forces entrenched on breed's hill overlooking boston. and directly resulted in british launched frontal assaults, suffering over 1,000 casualties.",
              points: [
                <><b>Key Point:</b> Colonial forces entrenched on Breed's Hill overlooking Boston.</>,
                <><b>Historical Detail:</b> British launched frontal assaults, suffering over 1,000 casualties.</>,
                <><b>Analysis:</b> Proved colonial militias could stand against professional troops.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Battle of Bunker Hill. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Battle of Bunker Hill and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: 1st Continental Congress & Lexington (1774-1775)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Quill_pen1.jpg/800px-Quill_pen1.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L5: 1st Continental Congress & Lexington (1774-1775)</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        }
      ]
    },
    {
      weekId: 2,
      title: "2. Independence and Constitution (1776–89)",
      assignments: [
        {
          id: 1,
          type: "basic",
          title: "Timeline: Revolutionary War",
          description: (
            <>
              Build a timeline detailing military and diplomatic turning points of the War of Independence.
            </>
          )
        }
      ],
      periods: [
        {
          id: 1,
          title: "L1: Common Sense & The Declaration (1776)",
          duration: "45 min",
          objective: "Understand the ideological push for formal independence.",
          slides: [
            {
              id: 1,
              title: "Intro: Common Sense & The Declaration (1776)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Declaration_independence.jpg/800px-Declaration_independence.jpg",
              narrationScript: "Welcome to our core analysis of L1: Common Sense & The Declaration (1776). Today, our central objective is to understand the ideological push for formal independence. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L1: Common Sense & The Declaration (1776)</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "Common Sense (Jan 1776)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Common_Sense_title_page.jpg/800px-Common_Sense_title_page.jpg",
              narrationScript: "Common Sense (Jan 1776) was a crucial element in the lesson. This development demonstrates how thomas paine's pamphlet directly attacked the institution of monarchy. and directly resulted in sold over 100,000 copies, popularizing the concept of independence.",
              points: [
                <><b>Key Point:</b> Thomas Paine's pamphlet directly attacked the institution of monarchy.</>,
                <><b>Historical Detail:</b> Sold over 100,000 copies, popularizing the concept of Independence.</>,
                <><b>Analysis:</b> Argued it was absurd for a small island to govern a continent.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Common Sense (Jan 1776). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Common Sense (Jan 1776) and the broader lessons."
            },
            {
              id: 3,
              title: "The Call for Sovereignty",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Thomas_Paine%2C_portrait.jpg/800px-Thomas_Paine%2C_portrait.jpg",
              narrationScript: "The Call for Sovereignty was a crucial element in the lesson. This development demonstrates how paine argued that republicanism was superior to royal absolutism. and directly resulted in pushed the second continental congress to abandon reconciliation efforts.",
              points: [
                <><b>Key Point:</b> Paine argued that republicanism was superior to royal absolutism.</>,
                <><b>Historical Detail:</b> Pushed the Second Continental Congress to abandon reconciliation efforts.</>,
                <><b>Analysis:</b> Mobilized ordinary citizens to support active revolutionary change.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Call for Sovereignty. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Call for Sovereignty and the broader lessons."
            },
            {
              id: 4,
              title: "Drafting the Declaration",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg",
              narrationScript: "Drafting the Declaration was a crucial element in the lesson. This development demonstrates how continental congress appointed the 'committee of five' in june 1776. and directly resulted in thomas jefferson drafted the document in a quiet lodging in philadelphia.",
              points: [
                <><b>Key Point:</b> Continental Congress appointed the 'Committee of Five' in June 1776.</>,
                <><b>Historical Detail:</b> Thomas Jefferson drafted the document in a quiet lodging in Philadelphia.</>,
                <><b>Analysis:</b> Synthesized Lockean principles of life, liberty, and natural rights.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Drafting the Declaration. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Drafting the Declaration and the broader lessons."
            },
            {
              id: 5,
              title: "Ideological Assertions",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/United_States_Declaration_of_Independence.jpg/800px-United_States_Declaration_of_Independence.jpg",
              narrationScript: "Ideological Assertions was a crucial element in the lesson. This development demonstrates how stated that governments derive their just powers from consent of governed. and directly resulted in established that people have the right to alter or abolish tyranny.",
              points: [
                <><b>Key Point:</b> Stated that governments derive their just powers from consent of governed.</>,
                <><b>Historical Detail:</b> Established that people have the right to alter or abolish tyranny.</>,
                <><b>Analysis:</b> Listed twenty-seven specific grievances against King George III.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Ideological Assertions. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Ideological Assertions and the broader lessons."
            },
            {
              id: 6,
              title: "Signing and Proclamation",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/John_Hancock_signature.svg/800px-John_Hancock_signature.svg",
              narrationScript: "Signing and Proclamation was a crucial element in the lesson. This development demonstrates how congress formally adopted the declaration on july 4, 1776. and directly resulted in john hancock signed first in bold hand, asserting sovereignty.",
              points: [
                <><b>Key Point:</b> Congress formally adopted the Declaration on July 4, 1776.</>,
                <><b>Historical Detail:</b> John Hancock signed first in bold hand, asserting sovereignty.</>,
                <><b>Analysis:</b> Transformed the war from an imperial dispute into a war of liberation.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Signing and Proclamation. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Signing and Proclamation and the broader lessons."
            },
            {
              id: 7,
              title: "British Reaction & Division",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/King_George_III_in_Coronation_Robes.jpg/800px-King_George_III_in_Coronation_Robes.jpg",
              narrationScript: "British Reaction & Division was a crucial element in the lesson. This development demonstrates how king george iii officially rejected all colonial appeals as treasonous. and directly resulted in british commanders prepared for a massive military invasion of new york.",
              points: [
                <><b>Key Point:</b> King George III officially rejected all colonial appeals as treasonous.</>,
                <><b>Historical Detail:</b> British commanders prepared for a massive military invasion of New York.</>,
                <><b>Analysis:</b> Loyalists (Tories) in America faced persecution and property seizure.</>
              ],
              visualPrompt: "Detailed historical setting focusing on British Reaction & Division. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between British Reaction & Division and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: Common Sense & The Declaration (1776)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg/800px-Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L1: Common Sense & The Declaration (1776)</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 2,
          title: "L2: The American Revolution (1776-1781)",
          duration: "45 min",
          objective: "Analyze the military dynamics and turning points of the war.",
          slides: [
            {
              id: 1,
              title: "Intro: The American Revolution (1776-1781)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg/800px-Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg",
              narrationScript: "Welcome to our core analysis of L2: The American Revolution (1776-1781). Today, our central objective is to analyze the military dynamics and turning points of the war. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L2: The American Revolution (1776-1781)</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "Crossing the Delaware",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg/800px-Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg",
              narrationScript: "Crossing the Delaware was a crucial element in the lesson. This development demonstrates how washington launched a surprise attack on hessian forces at trenton. and directly resulted in boosted colonial morale during the low point of winter 1776.",
              points: [
                <><b>Key Point:</b> Washington launched a surprise attack on Hessian forces at Trenton.</>,
                <><b>Historical Detail:</b> Boosted colonial morale during the low point of winter 1776.</>,
                <><b>Analysis:</b> Demonstrated Washington's tactical flexibility and persistence.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Crossing the Delaware. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Crossing the Delaware and the broader lessons."
            },
            {
              id: 3,
              title: "Saratoga: The Turning Point",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Surrender_of_General_Burgoyne.jpg/1280px-Surrender_of_General_Burgoyne.jpg",
              narrationScript: "Saratoga: The Turning Point was a crucial element in the lesson. This development demonstrates how general burgoyne surrendered his entire army at saratoga in 1777. and directly resulted in proved to european powers that the continental army could win.",
              points: [
                <><b>Key Point:</b> General Burgoyne surrendered his entire army at Saratoga in 1777.</>,
                <><b>Historical Detail:</b> Proved to European powers that the Continental Army could win.</>,
                <><b>Analysis:</b> Secured a formal military alliance with France in 1778.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Saratoga: The Turning Point. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Saratoga: The Turning Point and the broader lessons."
            },
            {
              id: 4,
              title: "Valley Forge (1777-78)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/The_March_to_Valley_Forge_William_Trego.jpeg/1280px-The_March_to_Valley_Forge_William_Trego.jpeg",
              narrationScript: "Valley Forge (1777-78) was a crucial element in the lesson. This development demonstrates how continental army suffered severe winter shortages of food and clothes. and directly resulted in baron von steuben implemented professional prussian military training.",
              points: [
                <><b>Key Point:</b> Continental Army suffered severe winter shortages of food and clothes.</>,
                <><b>Historical Detail:</b> Baron von Steuben implemented professional Prussian military training.</>,
                <><b>Analysis:</b> Army emerged as a highly disciplined, cohesive fighting force.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Valley Forge (1777-78). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Valley Forge (1777-78) and the broader lessons."
            },
            {
              id: 5,
              title: "The French Alliance Impact",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Benjamin_Franklin_at_the_court_of_France.jpg/1280px-Benjamin_Franklin_at_the_court_of_France.jpg",
              narrationScript: "The French Alliance Impact was a crucial element in the lesson. This development demonstrates how france provided crucial naval power, troops, and vast financial loans. and directly resulted in forced britain to fight a global war in the caribbean and europe.",
              points: [
                <><b>Key Point:</b> France provided crucial naval power, troops, and vast financial loans.</>,
                <><b>Historical Detail:</b> Forced Britain to fight a global war in the Caribbean and Europe.</>,
                <><b>Analysis:</b> Spain and the Dutch Republic joined the war against Britain.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The French Alliance Impact. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The French Alliance Impact and the broader lessons."
            },
            {
              id: 6,
              title: "Siege of Yorktown (1781)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Surrender_of_Lord_Cornwallis.jpg/1280px-Surrender_of_Lord_Cornwallis.jpg",
              narrationScript: "Siege of Yorktown (1781) was a crucial element in the lesson. This development demonstrates how washington trapped cornwallis on the yorktown peninsula in virginia. and directly resulted in french admiral de grasse blocked british evacuation routes at sea.",
              points: [
                <><b>Key Point:</b> Washington trapped Cornwallis on the Yorktown peninsula in Virginia.</>,
                <><b>Historical Detail:</b> French Admiral De Grasse blocked British evacuation routes at sea.</>,
                <><b>Analysis:</b> Cornwallis surrendered his army, effectively ending military campaigns.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Siege of Yorktown (1781). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Siege of Yorktown (1781) and the broader lessons."
            },
            {
              id: 7,
              title: "Treaty of Paris (1783)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg",
              narrationScript: "Treaty of Paris (1783) was a crucial element in the lesson. This development demonstrates how britain formally recognized the independence of the united states. and directly resulted in established generous borders extending west to the mississippi river.",
              points: [
                <><b>Key Point:</b> Britain formally recognized the independence of the United States.</>,
                <><b>Historical Detail:</b> Established generous borders extending west to the Mississippi River.</>,
                <><b>Analysis:</b> Required states to restore loyalist properties (largely ignored).</>
              ],
              visualPrompt: "Detailed historical setting focusing on Treaty of Paris (1783). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Treaty of Paris (1783) and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: The American Revolution (1776-1781)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg/800px-Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L2: The American Revolution (1776-1781)</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 3,
          title: "L3: The Articles of Confederation",
          duration: "45 min",
          objective: "Evaluate the design and weaknesses of the first US government.",
          slides: [
            {
              id: 1,
              title: "Intro: The Articles of Confederation",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Articles_of_Confederation.jpg/1280px-Articles_of_Confederation.jpg",
              narrationScript: "Welcome to our core analysis of L3: The Articles of Confederation. Today, our central objective is to evaluate the design and weaknesses of the first us government. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L3: The Articles of Confederation</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "Weak National Framework",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Articles_of_Confederation.jpg/1280px-Articles_of_Confederation.jpg",
              narrationScript: "Weak National Framework was a crucial element in the lesson. This development demonstrates how articles of confederation (1781) created a 'firm league of friendship'. and directly resulted in fearing central tyranny, founders omitted executive and judicial branches.",
              points: [
                <><b>Key Point:</b> Articles of Confederation (1781) created a 'firm league of friendship'.</>,
                <><b>Historical Detail:</b> Fearing central tyranny, founders omitted executive and judicial branches.</>,
                <><b>Analysis:</b> Each state held one vote in Congress, requiring nine votes to pass laws.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Weak National Framework. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Weak National Framework and the broader lessons."
            },
            {
              id: 3,
              title: "Northwest Ordinance (1787)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Northwest_Ordinance_map.png/1280px-Northwest_Ordinance_map.png",
              narrationScript: "Northwest Ordinance (1787) was a crucial element in the lesson. This development demonstrates how established rules for surveying and organizing western territories. and directly resulted in created the path for territories to enter the union as equal states.",
              points: [
                <><b>Key Point:</b> Established rules for surveying and organizing western territories.</>,
                <><b>Historical Detail:</b> Created the path for territories to enter the Union as equal states.</>,
                <><b>Analysis:</b> Banned the expansion of slavery in the Northwest Territory.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Northwest Ordinance (1787). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Northwest Ordinance (1787) and the broader lessons."
            },
            {
              id: 4,
              title: "Financial Paralysis",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Continental_Currency_dollar_bill.jpg/1280px-Continental_Currency_dollar_bill.jpg",
              narrationScript: "Financial Paralysis was a crucial element in the lesson. This development demonstrates how federal congress had no power to levy direct taxes or regulate trade. and directly resulted in relied on voluntary state requisitions, causing massive unpaid debts.",
              points: [
                <><b>Key Point:</b> Federal Congress had no power to levy direct taxes or regulate trade.</>,
                <><b>Historical Detail:</b> Relied on voluntary state requisitions, causing massive unpaid debts.</>,
                <><b>Analysis:</b> Printed currency ('Continentals') suffered hyperinflation and collapsed.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Financial Paralysis. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Financial Paralysis and the broader lessons."
            },
            {
              id: 5,
              title: "Interstate Trade Wars",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Map_of_the_United_States_1783.svg/1280px-Map_of_the_United_States_1783.svg.png",
              narrationScript: "Interstate Trade Wars was a crucial element in the lesson. This development demonstrates how states levied custom duties on goods crossing state borders. and directly resulted in new york taxed connecticut firewood; new jersey taxed ny goods.",
              points: [
                <><b>Key Point:</b> States levied custom duties on goods crossing state borders.</>,
                <><b>Historical Detail:</b> New York taxed Connecticut firewood; New Jersey taxed NY goods.</>,
                <><b>Analysis:</b> Paralyzed domestic commerce and prevented a national trade policy.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Interstate Trade Wars. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Interstate Trade Wars and the broader lessons."
            },
            {
              id: 6,
              title: "Diplomatic Impasse",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/John_Jay_by_Gilbert_Stuart.jpg/1200px-John_Jay_by_Gilbert_Stuart.jpg",
              narrationScript: "Diplomatic Impasse was a crucial element in the lesson. This development demonstrates how britain refused to evacuate western forts, citing unpaid treaty debts. and directly resulted in spain closed the mississippi river to american trade in 1784.",
              points: [
                <><b>Key Point:</b> Britain refused to evacuate western forts, citing unpaid treaty debts.</>,
                <><b>Historical Detail:</b> Spain closed the Mississippi River to American trade in 1784.</>,
                <><b>Analysis:</b> Weak federal government could not negotiate credible treaties.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Diplomatic Impasse. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Diplomatic Impasse and the broader lessons."
            },
            {
              id: 7,
              title: "The Call for Revision",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/King_George_III_in_Coronation_Robes.jpg/800px-King_George_III_in_Coronation_Robes.jpg",
              narrationScript: "The Call for Revision was a crucial element in the lesson. This development demonstrates how nationalists warned that the confederation faced imminent collapse. and directly resulted in mount vernon and annapolis meetings discussed trade coordination.",
              points: [
                <><b>Key Point:</b> Nationalists warned that the Confederation faced imminent collapse.</>,
                <><b>Historical Detail:</b> Mount Vernon and Annapolis meetings discussed trade coordination.</>,
                <><b>Analysis:</b> Called for a convention in Philadelphia in May 1787 to amend.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Call for Revision. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Call for Revision and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: The Articles of Confederation",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/United_States_Declaration_of_Independence.jpg/800px-United_States_Declaration_of_Independence.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L3: The Articles of Confederation</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 4,
          title: "L4: Shays' Rebellion & Reassessment (1786)",
          duration: "45 min",
          objective: "Understand how domestic unrest forced a constitutional convention.",
          slides: [
            {
              id: 1,
              title: "Intro: Shays' Rebellion & Reassessment (1786)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/An_Emblematic_Print_on_the_Rebellion_in_Massachusetts.jpg/1280px-An_Emblematic_Print_on_the_Rebellion_in_Massachusetts.jpg",
              narrationScript: "Welcome to our core analysis of L4: Shays' Rebellion & Reassessment (1786). Today, our central objective is to understand how domestic unrest forced a constitutional convention. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L4: Shays' Rebellion & Reassessment (1786)</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "The Agrarian Crisis",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Northwest_Ordinance_map.png/1280px-Northwest_Ordinance_map.png",
              narrationScript: "The Agrarian Crisis was a crucial element in the lesson. This development demonstrates how indebted farmers faced heavy state taxes in gold and silver. and directly resulted in courts foreclosed on farms, arresting farmers for unpaid debts.",
              points: [
                <><b>Key Point:</b> Indebted farmers faced heavy state taxes in gold and silver.</>,
                <><b>Historical Detail:</b> Courts foreclosed on farms, arresting farmers for unpaid debts.</>,
                <><b>Analysis:</b> Widespread social anger among Revolutionary War veterans in Massachusetts.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Agrarian Crisis. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Agrarian Crisis and the broader lessons."
            },
            {
              id: 3,
              title: "Daniel Shays' Rebellion",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Map_of_the_United_States_1783.svg/1280px-Map_of_the_United_States_1783.svg.png",
              narrationScript: "Daniel Shays' Rebellion was a crucial element in the lesson. This development demonstrates how shays led armed mobs to close massachusetts foreclosure courts. and directly resulted in demanded paper money, tax relief, and abolition of debt imprisonment.",
              points: [
                <><b>Key Point:</b> Shays led armed mobs to close Massachusetts foreclosure courts.</>,
                <><b>Historical Detail:</b> Demanded paper money, tax relief, and abolition of debt imprisonment.</>,
                <><b>Analysis:</b> Showed that economic distress directly threatened social stability.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Daniel Shays' Rebellion. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Daniel Shays' Rebellion and the broader lessons."
            },
            {
              id: 4,
              title: "The Arsenal Confrontation",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg/800px-Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg",
              narrationScript: "The Arsenal Confrontation was a crucial element in the lesson. This development demonstrates how shaysites attempted to seize weapons from the springfield arsenal. and directly resulted in state militia fired artillery, scattering the rebel forces in jan 1787.",
              points: [
                <><b>Key Point:</b> Shaysites attempted to seize weapons from the Springfield Arsenal.</>,
                <><b>Historical Detail:</b> State militia fired artillery, scattering the rebel forces in Jan 1787.</>,
                <><b>Analysis:</b> The rebellion was suppressed, but left the political elite terrified.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Arsenal Confrontation. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Arsenal Confrontation and the broader lessons."
            },
            {
              id: 5,
              title: "Federal Powerlessness",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg",
              narrationScript: "Federal Powerlessness was a crucial element in the lesson. This development demonstrates how the articles congress had no authority or funds to send troops. and directly resulted in massachusetts had to fund its own private militia to crush the rebellion.",
              points: [
                <><b>Key Point:</b> The Articles Congress had no authority or funds to send troops.</>,
                <><b>Historical Detail:</b> Massachusetts had to fund its own private militia to crush the rebellion.</>,
                <><b>Analysis:</b> Exposed the absolute weakness of national security under the Articles.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Federal Powerlessness. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Federal Powerlessness and the broader lessons."
            },
            {
              id: 6,
              title: "Annapolis Convention (1786)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/John_Hancock_signature.svg/800px-John_Hancock_signature.svg",
              narrationScript: "Annapolis Convention (1786) was a crucial element in the lesson. This development demonstrates how five states met to discuss commercial disputes prior to the rebellion. and directly resulted in alexander hamilton drafted a report calling for a grander convention.",
              points: [
                <><b>Key Point:</b> Five states met to discuss commercial disputes prior to the rebellion.</>,
                <><b>Historical Detail:</b> Alexander Hamilton drafted a report calling for a grander convention.</>,
                <><b>Analysis:</b> Argued that political survival required a complete rewrite of government.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Annapolis Convention (1786). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Annapolis Convention (1786) and the broader lessons."
            },
            {
              id: 7,
              title: "Consensus for Reform",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/King_George_III_in_Coronation_Robes.jpg/800px-King_George_III_in_Coronation_Robes.jpg",
              narrationScript: "Consensus for Reform was a crucial element in the lesson. This development demonstrates how george washington was persuaded to attend the philadelphia convention. and directly resulted in state legislatures realized that absolute liberty led to social chaos.",
              points: [
                <><b>Key Point:</b> George Washington was persuaded to attend the Philadelphia Convention.</>,
                <><b>Historical Detail:</b> State legislatures realized that absolute liberty led to social chaos.</>,
                <><b>Analysis:</b> The rebellion acted as the direct catalyst for drafting a constitution.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Consensus for Reform. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Consensus for Reform and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: Shays' Rebellion & Reassessment (1786)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/United_States_Declaration_of_Independence.jpg/800px-United_States_Declaration_of_Independence.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L4: Shays' Rebellion & Reassessment (1786)</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 5,
          title: "L5: The Philadelphia Convention (1787)",
          duration: "45 min",
          objective: "Analyze the compromises that formed the United States Constitution.",
          slides: [
            {
              id: 1,
              title: "Intro: The Philadelphia Convention (1787)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Map_of_the_United_States_1783.svg/1280px-Map_of_the_United_States_1783.svg.png",
              narrationScript: "Welcome to our core analysis of L5: The Philadelphia Convention (1787). Today, our central objective is to analyze the compromises that formed the united states constitution. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L5: The Philadelphia Convention (1787)</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "The Virginia Plan",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/John_Jay_by_Gilbert_Stuart.jpg/1200px-John_Jay_by_Gilbert_Stuart.jpg",
              narrationScript: "The Virginia Plan was a crucial element in the lesson. This development demonstrates how james madison proposed a powerful national government with three branches. and directly resulted in bicameral legislature with representation based strictly on population.",
              points: [
                <><b>Key Point:</b> James Madison proposed a powerful national government with three branches.</>,
                <><b>Historical Detail:</b> Bicameral legislature with representation based strictly on population.</>,
                <><b>Analysis:</b> Favored large states, sparking intense anger from smaller provinces.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Virginia Plan. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Virginia Plan and the broader lessons."
            },
            {
              id: 3,
              title: "The New Jersey Plan",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg",
              narrationScript: "The New Jersey Plan was a crucial element in the lesson. This development demonstrates how william paterson proposed a unicameral legislature with equal votes. and directly resulted in preserved the core structure of the articles but added taxing power.",
              points: [
                <><b>Key Point:</b> William Paterson proposed a unicameral legislature with equal votes.</>,
                <><b>Historical Detail:</b> Preserved the core structure of the Articles but added taxing power.</>,
                <><b>Analysis:</b> Favored small states, threatening to break up the convention.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The New Jersey Plan. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The New Jersey Plan and the broader lessons."
            },
            {
              id: 4,
              title: "The Great Compromise",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
              narrationScript: "The Great Compromise was a crucial element in the lesson. This development demonstrates how combined both plans: a proportional house and an equal senate. and directly resulted in all revenue-raising bills must originate in the house of representatives.",
              points: [
                <><b>Key Point:</b> Combined both plans: a proportional House and an equal Senate.</>,
                <><b>Historical Detail:</b> All revenue-raising bills must originate in the House of Representatives.</>,
                <><b>Analysis:</b> Broken the deadlock, allowing the convention to proceed to other topics.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Great Compromise. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Great Compromise and the broader lessons."
            },
            {
              id: 5,
              title: "The Three-Fifths Compromise",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Benjamin_Franklin_at_the_court_of_France.jpg/1280px-Benjamin_Franklin_at_the_court_of_France.jpg",
              narrationScript: "The Three-Fifths Compromise was a crucial element in the lesson. This development demonstrates how southern states demanded enslaved people count toward representation. and directly resulted in compromised to count three-fifths of enslaved populations.",
              points: [
                <><b>Key Point:</b> Southern states demanded enslaved people count toward representation.</>,
                <><b>Historical Detail:</b> Compromised to count three-fifths of enslaved populations.</>,
                <><b>Analysis:</b> Institutionalized slavery in the representation metric of the nation.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Three-Fifths Compromise. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Three-Fifths Compromise and the broader lessons."
            },
            {
              id: 6,
              title: "The Slave Trade Compromise",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg/800px-Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg",
              narrationScript: "The Slave Trade Compromise was a crucial element in the lesson. This development demonstrates how northern delegates agreed to forbid banning the slave trade until 1808. and directly resulted in passed a fugitive slave clause requiring the return of runaway slaves.",
              points: [
                <><b>Key Point:</b> Northern delegates agreed to forbid banning the slave trade until 1808.</>,
                <><b>Historical Detail:</b> Passed a Fugitive Slave Clause requiring the return of runaway slaves.</>,
                <><b>Analysis:</b> Sacrificed moral principle to secure Southern signatures for the Union.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Slave Trade Compromise. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Slave Trade Compromise and the broader lessons."
            },
            {
              id: 7,
              title: "Federalist vs Anti-Federalist",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/John_Hancock_signature.svg/800px-John_Hancock_signature.svg",
              narrationScript: "Federalist vs Anti-Federalist was a crucial element in the lesson. This development demonstrates how federalists supported ratification, writing the federalist papers. and directly resulted in anti-federalists feared a strong president and lack of individual rights.",
              points: [
                <><b>Key Point:</b> Federalists supported ratification, writing the Federalist Papers.</>,
                <><b>Historical Detail:</b> Anti-Federalists feared a strong president and lack of individual rights.</>,
                <><b>Analysis:</b> Federalists promised to add a Bill of Rights to secure ratification.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Federalist vs Anti-Federalist. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Federalist vs Anti-Federalist and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: The Philadelphia Convention (1787)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/United_States_Declaration_of_Independence.jpg/800px-United_States_Declaration_of_Independence.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L5: The Philadelphia Convention (1787)</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        }
      ]
    },
    {
      weekId: 3,
      title: "3. Development of the USA (1789–1838)",
      assignments: [
        {
          id: 1,
          type: "basic",
          title: "Chart: Jefferson vs. Jackson",
          description: (
            <>
              Compare Jeffersonian and Jacksonian Democracy across three criteria.
            </>
          )
        }
      ],
      periods: [
        {
          id: 1,
          title: "L1: Washington and Hamilton",
          duration: "45 min",
          objective: "Observe the establishment of the federal government and early financial stabilization.",
          slides: [
            {
              id: 1,
              title: "Intro: Washington and Hamilton",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Gilbert_Stuart_-_George_Washington_%28Lansdowne_portrait%29.jpg/800px-Gilbert_Stuart_-_George_Washington_%28Lansdowne_portrait%29.jpg",
              narrationScript: "Welcome to our core analysis of L1: Washington and Hamilton. Today, our central objective is to observe the establishment of the federal government and early financial stabilization. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L1: Washington and Hamilton</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "Assumption of State Debts",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
              narrationScript: "Assumption of State Debts was a crucial element in the lesson. This development demonstrates how hamilton proposed the federal government assume all wwi state debts. and directly resulted in intended to tie wealthy creditors directly to national survival.",
              points: [
                <><b>Key Point:</b> Hamilton proposed the federal government assume all WWI state debts.</>,
                <><b>Historical Detail:</b> Intended to tie wealthy creditors directly to national survival.</>,
                <><b>Analysis:</b> Opposed by the South, resolved by moving the capital to Washington D.C.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Assumption of State Debts. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Assumption of State Debts and the broader lessons."
            },
            {
              id: 3,
              title: "The Bank of the United States",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Continental_Currency_dollar_bill.jpg/1280px-Continental_Currency_dollar_bill.jpg",
              narrationScript: "The Bank of the United States was a crucial element in the lesson. This development demonstrates how hamilton proposed a national bank to manage federal funds and currency. and directly resulted in jefferson opposed it, arguing the constitution did not authorize a bank.",
              points: [
                <><b>Key Point:</b> Hamilton proposed a national bank to manage federal funds and currency.</>,
                <><b>Historical Detail:</b> Jefferson opposed it, arguing the Constitution did not authorize a bank.</>,
                <><b>Analysis:</b> Hamilton used the 'necessary and proper' clause to justify loose construction.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Bank of the United States. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Bank of the United States and the broader lessons."
            },
            {
              id: 4,
              title: "The Whiskey Rebellion (1794)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg",
              narrationScript: "The Whiskey Rebellion (1794) was a crucial element in the lesson. This development demonstrates how pennsylvania farmers rebelled against hamilton's excise tax on whiskey. and directly resulted in washington led 13,000 militiamen to suppress the rebellion.",
              points: [
                <><b>Key Point:</b> Pennsylvania farmers rebelled against Hamilton's excise tax on whiskey.</>,
                <><b>Historical Detail:</b> Washington led 13,000 militiamen to suppress the rebellion.</>,
                <><b>Analysis:</b> Proved the new federal government possessed the military power to enforce laws.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Whiskey Rebellion (1794). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Whiskey Rebellion (1794) and the broader lessons."
            },
            {
              id: 5,
              title: "The First Party System",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/King_George_III_in_Coronation_Robes.jpg/800px-King_George_III_in_Coronation_Robes.jpg",
              narrationScript: "The First Party System was a crucial element in the lesson. This development demonstrates how factions solidified into the federalist and democratic-republican parties. and directly resulted in federalists favored british trade, industry, and strong central power.",
              points: [
                <><b>Key Point:</b> Factions solidified into the Federalist and Democratic-Republican parties.</>,
                <><b>Historical Detail:</b> Federalists favored British trade, industry, and strong central power.</>,
                <><b>Analysis:</b> Republicans favored French alliance, agriculture, and states' rights.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The First Party System. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The First Party System and the broader lessons."
            },
            {
              id: 6,
              title: "Jay's Treaty of 1795",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/John_Jay_by_Gilbert_Stuart.jpg/1200px-John_Jay_by_Gilbert_Stuart.jpg",
              narrationScript: "Jay's Treaty of 1795 was a crucial element in the lesson. This development demonstrates how negotiated to avoid war with britain, but conceded trade advantages. and directly resulted in deeply unpopular in america, burned in effigy by republicans.",
              points: [
                <><b>Key Point:</b> Negotiated to avoid war with Britain, but conceded trade advantages.</>,
                <><b>Historical Detail:</b> Deeply unpopular in America, burned in effigy by Republicans.</>,
                <><b>Analysis:</b> Averted immediate conflict but fueled severe domestic political division.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Jay's Treaty of 1795. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Jay's Treaty of 1795 and the broader lessons."
            },
            {
              id: 7,
              title: "Washington's Farewell Address",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Map_of_the_United_States_1783.svg/1280px-Map_of_the_United_States_1783.svg.png",
              narrationScript: "Washington's Farewell Address was a crucial element in the lesson. This development demonstrates how washington stepped down after two terms, establishing a crucial precedent. and directly resulted in warned against the dangers of permanent political party factions.",
              points: [
                <><b>Key Point:</b> Washington stepped down after two terms, establishing a crucial precedent.</>,
                <><b>Historical Detail:</b> Warned against the dangers of permanent political party factions.</>,
                <><b>Analysis:</b> Advocated for neutrality, warning against entangling European alliances.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Washington's Farewell Address. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Washington's Farewell Address and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: Washington and Hamilton",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg/800px-Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L1: Washington and Hamilton</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 2,
          title: "L2: Jeffersonian Democracy & Expansion",
          duration: "45 min",
          objective: "Evaluate Jefferson's presidency and territorial ambition.",
          slides: [
            {
              id: 1,
              title: "Intro: Jeffersonian Democracy & Expansion",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Gilbert_Stuart_-_George_Washington_%28Lansdowne_portrait%29.jpg/800px-Gilbert_Stuart_-_George_Washington_%28Lansdowne_portrait%29.jpg",
              narrationScript: "Welcome to our core analysis of L2: Jeffersonian Democracy & Expansion. Today, our central objective is to evaluate jefferson's presidency and territorial ambition. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L2: Jeffersonian Democracy & Expansion</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "The Revolution of 1800",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
              narrationScript: "The Revolution of 1800 was a crucial element in the lesson. This development demonstrates how thomas jefferson defeated adams, marking a peaceful transition of power. and directly resulted in declared 'we are all republicans, we are all federalists'.",
              points: [
                <><b>Key Point:</b> Thomas Jefferson defeated Adams, marking a peaceful transition of power.</>,
                <><b>Historical Detail:</b> Declared 'We are all Republicans, we are all Federalists'.</>,
                <><b>Analysis:</b> Sought to scale back federal spending and excise taxes.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Revolution of 1800. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Revolution of 1800 and the broader lessons."
            },
            {
              id: 3,
              title: "The Louisiana Purchase (1803)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg/800px-Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg",
              narrationScript: "The Louisiana Purchase (1803) was a crucial element in the lesson. This development demonstrates how jefferson purchased the louisiana territory from napoleon for $15 million. and directly resulted in doubled the size of the united states, securing control of the mississippi.",
              points: [
                <><b>Key Point:</b> Jefferson purchased the Louisiana territory from Napoleon for $15 million.</>,
                <><b>Historical Detail:</b> Doubled the size of the United States, securing control of the Mississippi.</>,
                <><b>Analysis:</b> Jefferson abandoned strict construction to complete the purchase.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Louisiana Purchase (1803). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Louisiana Purchase (1803) and the broader lessons."
            },
            {
              id: 4,
              title: "Marbury v. Madison (1803)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg",
              narrationScript: "Marbury v. Madison (1803) was a crucial element in the lesson. This development demonstrates how supreme court chief justice john marshall established judicial review. and directly resulted in declared a section of the judiciary act of 1789 unconstitutional.",
              points: [
                <><b>Key Point:</b> Supreme Court Chief Justice John Marshall established Judicial Review.</>,
                <><b>Historical Detail:</b> Declared a section of the Judiciary Act of 1789 unconstitutional.</>,
                <><b>Analysis:</b> Elevated the Supreme Court to an equal branch of federal power.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Marbury v. Madison (1803). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Marbury v. Madison (1803) and the broader lessons."
            },
            {
              id: 5,
              title: "The Embargo Act of 1807",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/The_March_to_Valley_Forge_William_Trego.jpeg/1280px-The_March_to_Valley_Forge_William_Trego.jpeg",
              narrationScript: "The Embargo Act of 1807 was a crucial element in the lesson. This development demonstrates how banned all foreign trade to punish british and french violations of neutrality. and directly resulted in devastated the american merchant economy, causing widespread smuggling.",
              points: [
                <><b>Key Point:</b> Banned all foreign trade to punish British and French violations of neutrality.</>,
                <><b>Historical Detail:</b> Devastated the American merchant economy, causing widespread smuggling.</>,
                <><b>Analysis:</b> Heavily protested in New England, repealed at the end of Jefferson's term.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Embargo Act of 1807. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Embargo Act of 1807 and the broader lessons."
            },
            {
              id: 6,
              title: "The Yeoman Farmer Vision",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/King_George_III_in_Coronation_Robes.jpg/800px-King_George_III_in_Coronation_Robes.jpg",
              narrationScript: "The Yeoman Farmer Vision was a crucial element in the lesson. This development demonstrates how jefferson envisioned a republic of independent, self-sufficient farmers. and directly resulted in believed cities and industry bred corruption and social inequality.",
              points: [
                <><b>Key Point:</b> Jefferson envisioned a republic of independent, self-sufficient farmers.</>,
                <><b>Historical Detail:</b> Believed cities and industry bred corruption and social inequality.</>,
                <><b>Analysis:</b> Westward expansion was crucial to provide land for future generations.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Yeoman Farmer Vision. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Yeoman Farmer Vision and the broader lessons."
            },
            {
              id: 7,
              title: "The Barbary Wars",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/John_Hancock_signature.svg/800px-John_Hancock_signature.svg",
              narrationScript: "The Barbary Wars was a crucial element in the lesson. This development demonstrates how jefferson refused to pay tribute to barbary pirates in the mediterranean. and directly resulted in dispatched the navy to blockade tripoli, protecting trade by force.",
              points: [
                <><b>Key Point:</b> Jefferson refused to pay tribute to Barbary pirates in the Mediterranean.</>,
                <><b>Historical Detail:</b> Dispatched the navy to blockade Tripoli, protecting trade by force.</>,
                <><b>Analysis:</b> Proved the capability of the early US Navy in international waters.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Barbary Wars. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Barbary Wars and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: Jeffersonian Democracy & Expansion",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/United_States_Declaration_of_Independence.jpg/800px-United_States_Declaration_of_Independence.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L2: Jeffersonian Democracy & Expansion</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 3,
          title: "L3: The Era of Good Feelings (1815-1824)",
          duration: "45 min",
          objective: "Analyze the expansion of national infrastructure and trade post-1815.",
          slides: [
            {
              id: 1,
              title: "Intro: The Era of Good Feelings (1815-1824)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg/800px-Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg",
              narrationScript: "Welcome to our core analysis of L3: The Era of Good Feelings (1815-1824). Today, our central objective is to analyze the expansion of national infrastructure and trade post-1815. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L3: The Era of Good Feelings (1815-1824)</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "The War of 1812",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Signing_of_the_Declaration_of_Independence_by_Trumbull.jpg/800px-Signing_of_the_Declaration_of_Independence_by_Trumbull.jpg",
              narrationScript: "The War of 1812 was a crucial element in the lesson. This development demonstrates how declared against britain over impressment and western native support. and directly resulted in british burned the white house; us achieved stalemate at ghent.",
              points: [
                <><b>Key Point:</b> Declared against Britain over impressment and western native support.</>,
                <><b>Historical Detail:</b> British burned the White House; US achieved stalemate at Ghent.</>,
                <><b>Analysis:</b> Sparked a massive wave of national pride and unity after 1815.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The War of 1812. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The War of 1812 and the broader lessons."
            },
            {
              id: 3,
              title: "The American System",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg",
              narrationScript: "The American System was a crucial element in the lesson. This development demonstrates how henry clay proposed a national tariff, internal roads, and a new bank. and directly resulted in sought to unify the northern industrial and southern agricultural economies.",
              points: [
                <><b>Key Point:</b> Henry Clay proposed a national tariff, internal roads, and a new bank.</>,
                <><b>Historical Detail:</b> Sought to unify the northern industrial and southern agricultural economies.</>,
                <><b>Analysis:</b> Prompted major federal canal and road infrastructure construction.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The American System. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The American System and the broader lessons."
            },
            {
              id: 4,
              title: "The Monroe Doctrine (1823)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Articles_of_Confederation.jpg/1280px-Articles_of_Confederation.jpg",
              narrationScript: "The Monroe Doctrine (1823) was a crucial element in the lesson. This development demonstrates how president monroe declared the western hemisphere closed to european colonization. and directly resulted in pledged that the us would not interfere in european imperial affairs.",
              points: [
                <><b>Key Point:</b> President Monroe declared the Western Hemisphere closed to European colonization.</>,
                <><b>Historical Detail:</b> Pledged that the US would not interfere in European imperial affairs.</>,
                <><b>Analysis:</b> Established early American geopolitical dominance in the Americas.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Monroe Doctrine (1823). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Monroe Doctrine (1823) and the broader lessons."
            },
            {
              id: 5,
              title: "The Missouri Compromise (1820)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Northwest_Ordinance_map.png/1280px-Northwest_Ordinance_map.png",
              narrationScript: "The Missouri Compromise (1820) was a crucial element in the lesson. This development demonstrates how admitted missouri as a slave state and maine as a free state. and directly resulted in banned slavery in the louisiana territory north of the 36°30' line.",
              points: [
                <><b>Key Point:</b> Admitted Missouri as a slave state and Maine as a free state.</>,
                <><b>Historical Detail:</b> Banned slavery in the Louisiana territory north of the 36°30' line.</>,
                <><b>Analysis:</b> Temporarily defused sectional conflict over slave representation.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Missouri Compromise (1820). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Missouri Compromise (1820) and the broader lessons."
            },
            {
              id: 6,
              title: "The Panic of 1819",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/John_Hancock_signature.svg/800px-John_Hancock_signature.svg",
              narrationScript: "The Panic of 1819 was a crucial element in the lesson. This development demonstrates how first major financial crisis, driven by land speculation and bank contraction. and directly resulted in foreclosures devastated western farmers, creating deep resentment of the bank.",
              points: [
                <><b>Key Point:</b> First major financial crisis, driven by land speculation and bank contraction.</>,
                <><b>Historical Detail:</b> Foreclosures devastated Western farmers, creating deep resentment of the Bank.</>,
                <><b>Analysis:</b> Shattered the political illusion of the 'Era of Good Feelings'.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Panic of 1819. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Panic of 1819 and the broader lessons."
            },
            {
              id: 7,
              title: "The Erie Canal Boom",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Map_of_the_United_States_1783.svg/1280px-Map_of_the_United_States_1783.svg.png",
              narrationScript: "The Erie Canal Boom was a crucial element in the lesson. This development demonstrates how constructed to connect the great lakes directly to new york harbor. and directly resulted in slashed shipping costs, making new york the economic heart of america.",
              points: [
                <><b>Key Point:</b> Constructed to connect the Great Lakes directly to New York Harbor.</>,
                <><b>Historical Detail:</b> Slashed shipping costs, making New York the economic heart of America.</>,
                <><b>Analysis:</b> Triggered a massive transportation revolution of canals and early steam railroads.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Erie Canal Boom. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Erie Canal Boom and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: The Era of Good Feelings (1815-1824)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/United_States_Declaration_of_Independence.jpg/800px-United_States_Declaration_of_Independence.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L3: The Era of Good Feelings (1815-1824)</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 4,
          title: "L4: Jacksonian Democracy (1824-1832)",
          duration: "45 min",
          objective: "Analyze the rise of the Common Man, Spoils System, and political polarization.",
          slides: [
            {
              id: 1,
              title: "Intro: Jacksonian Democracy (1824-1832)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Continental_Currency_dollar_bill.jpg/1280px-Continental_Currency_dollar_bill.jpg",
              narrationScript: "Welcome to our core analysis of L4: Jacksonian Democracy (1824-1832). Today, our central objective is to analyze the rise of the common man, spoils system, and political polarization. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L4: Jacksonian Democracy (1824-1832)</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "The Election of 1828",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/John_Jay_by_Gilbert_Stuart.jpg/1200px-John_Jay_by_Gilbert_Stuart.jpg",
              narrationScript: "The Election of 1828 was a crucial element in the lesson. This development demonstrates how andrew jackson won in a bitter campaign, celebrating the 'common man'. and directly resulted in marked the rise of universal white male suffrage, bypassing property limits.",
              points: [
                <><b>Key Point:</b> Andrew Jackson won in a bitter campaign, celebrating the 'Common Man'.</>,
                <><b>Historical Detail:</b> Marked the rise of universal white male suffrage, bypassing property limits.</>,
                <><b>Analysis:</b> Solidified the modern Democratic Party and political campaigning.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Election of 1828. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Election of 1828 and the broader lessons."
            },
            {
              id: 3,
              title: "The Spoils System",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Articles_of_Confederation.jpg/1280px-Articles_of_Confederation.jpg",
              narrationScript: "The Spoils System was a crucial element in the lesson. This development demonstrates how jackson replaced federal officials with his own political loyalists. and directly resulted in argued that rotation in office prevented administrative corruption.",
              points: [
                <><b>Key Point:</b> Jackson replaced federal officials with his own political loyalists.</>,
                <><b>Historical Detail:</b> Argued that rotation in office prevented administrative corruption.</>,
                <><b>Analysis:</b> Established patronage as a core operational feature of party politics.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Spoils System. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Spoils System and the broader lessons."
            },
            {
              id: 4,
              title: "The Nullification Crisis",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Nullification_Crisis.jpg/800px-Nullification_Crisis.jpg",
              narrationScript: "The Nullification Crisis was a crucial element in the lesson. This development demonstrates how south carolina declared the 1828 'tariff of abominations' null and void. and directly resulted in jackson threatened military invasion and passed the force bill.",
              points: [
                <><b>Key Point:</b> South Carolina declared the 1828 'Tariff of Abominations' null and void.</>,
                <><b>Historical Detail:</b> Jackson threatened military invasion and passed the Force Bill.</>,
                <><b>Analysis:</b> Resolved by a compromise tariff, but exposed deep state sovereignty divides.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Nullification Crisis. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Nullification Crisis and the broader lessons."
            },
            {
              id: 5,
              title: "The Bank War",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Map_of_the_United_States_1783.svg/1280px-Map_of_the_United_States_1783.svg.png",
              narrationScript: "The Bank War was a crucial element in the lesson. This development demonstrates how jackson vetoed the recharter of the second bank of the united states. and directly resulted in withdrew federal funds, placing them in loyal 'pet banks'.",
              points: [
                <><b>Key Point:</b> Jackson vetoed the recharter of the Second Bank of the United States.</>,
                <><b>Historical Detail:</b> Withdrew federal funds, placing them in loyal 'Pet Banks'.</>,
                <><b>Analysis:</b> Triggered severe monetary instability and the formation of the Whig Party.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Bank War. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Bank War and the broader lessons."
            },
            {
              id: 6,
              title: "Whig Party Opposition",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
              narrationScript: "Whig Party Opposition was a crucial element in the lesson. This development demonstrates how whigs formed under henry clay, labeling jackson 'king andrew i'. and directly resulted in favored federal power, industrial tariffs, and internal improvements.",
              points: [
                <><b>Key Point:</b> Whigs formed under Henry Clay, labeling Jackson 'King Andrew I'.</>,
                <><b>Historical Detail:</b> Favored federal power, industrial tariffs, and internal improvements.</>,
                <><b>Analysis:</b> Re-established a competitive two-party system in the United States.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Whig Party Opposition. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Whig Party Opposition and the broader lessons."
            },
            {
              id: 7,
              title: "The Panic of 1837",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg/800px-Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg",
              narrationScript: "The Panic of 1837 was a crucial element in the lesson. This development demonstrates how jackson's specie circular required public lands be paid in gold or silver. and directly resulted in pet banks collapsed, triggering a prolonged, severe economic depression.",
              points: [
                <><b>Key Point:</b> Jackson's Specie Circular required public lands be paid in gold or silver.</>,
                <><b>Historical Detail:</b> Pet banks collapsed, triggering a prolonged, severe economic depression.</>,
                <><b>Analysis:</b> Ruined the presidency of Jackson's successor, Martin Van Buren.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Panic of 1837. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Panic of 1837 and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: Jacksonian Democracy (1824-1832)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg/800px-Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L4: Jacksonian Democracy (1824-1832)</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 5,
          title: "L5: Manifest Destiny & Native Dispossession",
          duration: "45 min",
          objective: "Evaluate the consequences of territorial ambition and the Indian Removal Act.",
          slides: [
            {
              id: 1,
              title: "Intro: Manifest Destiny & Native Dispossession",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Trail_of_Tears_1838.jpg/800px-Trail_of_Tears_1838.jpg",
              narrationScript: "Welcome to our core analysis of L5: Manifest Destiny & Native Dispossession. Today, our central objective is to evaluate the consequences of territorial ambition and the indian removal act. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L5: Manifest Destiny & Native Dispossession</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "The Indian Removal Act (1830)",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
              narrationScript: "The Indian Removal Act (1830) was a crucial element in the lesson. This development demonstrates how authorized the forced relocation of native american tribes west of mississippi. and directly resulted in cherokee challenged it in court, winning worcester v. georgia.",
              points: [
                <><b>Key Point:</b> Authorized the forced relocation of Native American tribes west of Mississippi.</>,
                <><b>Historical Detail:</b> Cherokee challenged it in court, winning Worcester v. Georgia.</>,
                <><b>Analysis:</b> Jackson ignored the ruling: 'John Marshall has made his decision; now let him enforce it'.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Indian Removal Act (1830). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Indian Removal Act (1830) and the broader lessons."
            },
            {
              id: 3,
              title: "The Trail of Tears",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Benjamin_Franklin_at_the_court_of_France.jpg/1280px-Benjamin_Franklin_at_the_court_of_France.jpg",
              narrationScript: "The Trail of Tears was a crucial element in the lesson. This development demonstrates how us army forcibly marched 16,000 cherokee to oklahoma in winter 1838. and directly resulted in over 4,000 cherokee died from cold, hunger, and disease.",
              points: [
                <><b>Key Point:</b> US Army forcibly marched 16,000 Cherokee to Oklahoma in winter 1838.</>,
                <><b>Historical Detail:</b> Over 4,000 Cherokee died from cold, hunger, and disease.</>,
                <><b>Analysis:</b> Resulted in the total expropriation of ancestral southeastern native lands.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Trail of Tears. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Trail of Tears and the broader lessons."
            },
            {
              id: 4,
              title: "The Oregon Trail",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
              narrationScript: "The Oregon Trail was a crucial element in the lesson. This development demonstrates how thousands of settlers migrated along a 2,000-mile trail to the northwest. and directly resulted in driven by oregon fever and the promise of cheap, fertile farmland.",
              points: [
                <><b>Key Point:</b> Thousands of settlers migrated along a 2,000-mile trail to the Northwest.</>,
                <><b>Historical Detail:</b> Driven by Oregon Fever and the promise of cheap, fertile farmland.</>,
                <><b>Analysis:</b> Established a permanent American population, forcing British border concessions.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Oregon Trail. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Oregon Trail and the broader lessons."
            },
            {
              id: 5,
              title: "The Texas Revolution (1835-36)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg/800px-Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg",
              narrationScript: "The Texas Revolution (1835-36) was a crucial element in the lesson. This development demonstrates how american settlers in texas rebelled against mexican rule. and directly resulted in following defeat at the alamo, sam houston won independence at san jacinto.",
              points: [
                <><b>Key Point:</b> American settlers in Texas rebelled against Mexican rule.</>,
                <><b>Historical Detail:</b> Following defeat at the Alamo, Sam Houston won independence at San Jacinto.</>,
                <><b>Analysis:</b> Established the Lone Star Republic, seeking immediate annexation to the US.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Texas Revolution (1835-36). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Texas Revolution (1835-36) and the broader lessons."
            },
            {
              id: 6,
              title: "Sectional Annexation Debates",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg",
              narrationScript: "Sectional Annexation Debates was a crucial element in the lesson. This development demonstrates how northern politicians blocked texas annexation, fearing the expansion of slavery. and directly resulted in southern expansionists demanded texas to maintain senate equilibrium.",
              points: [
                <><b>Key Point:</b> Northern politicians blocked Texas annexation, fearing the expansion of slavery.</>,
                <><b>Historical Detail:</b> Southern expansionists demanded Texas to maintain senate equilibrium.</>,
                <><b>Analysis:</b> The issue remained unresolved for nine years, fueling deep sectional distrust.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Sectional Annexation Debates. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Sectional Annexation Debates and the broader lessons."
            },
            {
              id: 7,
              title: "Manifest Destiny Ideology",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Articles_of_Confederation.jpg/1280px-Articles_of_Confederation.jpg",
              narrationScript: "Manifest Destiny Ideology was a crucial element in the lesson. This development demonstrates how term coined in 1845, claiming a divine mandate to expand across the continent. and directly resulted in argued that american democracy and protestantism were culturally superior.",
              points: [
                <><b>Key Point:</b> Term coined in 1845, claiming a divine mandate to expand across the continent.</>,
                <><b>Historical Detail:</b> Argued that American democracy and Protestantism were culturally superior.</>,
                <><b>Analysis:</b> Provided the popular rationale for aggressive territorial acquisition.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Manifest Destiny Ideology. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Manifest Destiny Ideology and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: Manifest Destiny & Native Dispossession",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg/800px-Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L5: Manifest Destiny & Native Dispossession</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        }
      ]
    },
    {
      weekId: 4,
      title: "4. Sectional Conflict & Civil War (1846–65)",
      assignments: [
        {
          id: 1,
          type: "basic",
          title: "Table: Compromises of Slavery",
          description: (
            <>
              Detail the compromises over slavery between 1820 and 1854.
            </>
          )
        }
      ],
      periods: [
        {
          id: 1,
          title: "L1: The Mexican-American War (1846-1848)",
          duration: "45 min",
          objective: "Trace the war with Mexico and its explosive territorial consequences.",
          slides: [
            {
              id: 1,
              title: "Intro: The Mexican-American War (1846-1848)",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Manifest_Destiny_1872.jpg/800px-Manifest_Destiny_1872.jpg",
              narrationScript: "Welcome to our core analysis of L1: The Mexican-American War (1846-1848). Today, our central objective is to trace the war with mexico and its explosive territorial consequences. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L1: The Mexican-American War (1846-1848)</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "The Annexation of Texas (1845)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg/800px-Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg",
              narrationScript: "The Annexation of Texas (1845) was a crucial element in the lesson. This development demonstrates how president polk annexed texas, prompting mexico to sever diplomatic ties. and directly resulted in polk ordered general taylor's army to the disputed rio grande border.",
              points: [
                <><b>Key Point:</b> President Polk annexed Texas, prompting Mexico to sever diplomatic ties.</>,
                <><b>Historical Detail:</b> Polk ordered General Taylor's army to the disputed Rio Grande border.</>,
                <><b>Analysis:</b> A skirmish erupted, prompting Polk to declare: 'American blood has been shed on American soil'.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Annexation of Texas (1845). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Annexation of Texas (1845) and the broader lessons."
            },
            {
              id: 3,
              title: "The Wilmot Proviso (1846)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg",
              narrationScript: "The Wilmot Proviso (1846) was a crucial element in the lesson. This development demonstrates how proposed banning slavery in any territory acquired from mexico. and directly resulted in passed the house repeatedly but blocked by the southern-dominated senate.",
              points: [
                <><b>Key Point:</b> Proposed banning slavery in any territory acquired from Mexico.</>,
                <><b>Historical Detail:</b> Passed the House repeatedly but blocked by the Southern-dominated Senate.</>,
                <><b>Analysis:</b> Fiercely divided Congress along strictly geographical sectional lines.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Wilmot Proviso (1846). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Wilmot Proviso (1846) and the broader lessons."
            },
            {
              id: 4,
              title: "The War with Mexico",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Articles_of_Confederation.jpg/1280px-Articles_of_Confederation.jpg",
              narrationScript: "The War with Mexico was a crucial element in the lesson. This development demonstrates how us forces launched a multi-front invasion of california, new mexico, and mexico city. and directly resulted in general winfield scott captured mexico city in september 1847.",
              points: [
                <><b>Key Point:</b> US forces launched a multi-front invasion of California, New Mexico, and Mexico City.</>,
                <><b>Historical Detail:</b> General Winfield Scott captured Mexico City in September 1847.</>,
                <><b>Analysis:</b> Showed the overwhelming military and logistical dominance of the US Army.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The War with Mexico. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The War with Mexico and the broader lessons."
            },
            {
              id: 5,
              title: "Treaty of Guadalupe Hidalgo",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Map_of_the_United_States_1783.svg/1280px-Map_of_the_United_States_1783.svg.png",
              narrationScript: "Treaty of Guadalupe Hidalgo was a crucial element in the lesson. This development demonstrates how mexico ceded 55% of its territory (the mexican cession) for $15 million. and directly resulted in acquired california, nevada, utah, arizona, and parts of colorado.",
              points: [
                <><b>Key Point:</b> Mexico ceded 55% of its territory (the Mexican Cession) for $15 million.</>,
                <><b>Historical Detail:</b> Acquired California, Nevada, Utah, Arizona, and parts of Colorado.</>,
                <><b>Analysis:</b> Completed the geographic shape of the contiguous United States.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Treaty of Guadalupe Hidalgo. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Treaty of Guadalupe Hidalgo and the broader lessons."
            },
            {
              id: 6,
              title: "The California Gold Rush",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/John_Hancock_signature.svg/800px-John_Hancock_signature.svg",
              narrationScript: "The California Gold Rush was a crucial element in the lesson. This development demonstrates how gold discovered at sutter's mill in 1848, sparking a mass migration of 80,000. and directly resulted in california populated rapidly, applying for statehood as a free state in 1849.",
              points: [
                <><b>Key Point:</b> Gold discovered at Sutter's Mill in 1848, sparking a mass migration of 80,000.</>,
                <><b>Historical Detail:</b> California populated rapidly, applying for statehood as a free state in 1849.</>,
                <><b>Analysis:</b> Reignited the explosive debate over the expansion of slavery in territories.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The California Gold Rush. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The California Gold Rush and the broader lessons."
            },
            {
              id: 7,
              title: "Sectional Disruption",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/King_George_III_in_Coronation_Robes.jpg/800px-King_George_III_in_Coronation_Robes.jpg",
              narrationScript: "Sectional Disruption was a crucial element in the lesson. This development demonstrates how the massive new land destroyed the missouri compromise boundary logic. and directly resulted in southern congressmen threatened secession if excluded from california.",
              points: [
                <><b>Key Point:</b> The massive new land destroyed the Missouri Compromise boundary logic.</>,
                <><b>Historical Detail:</b> Southern congressmen threatened secession if excluded from California.</>,
                <><b>Analysis:</b> The nation faced a severe constitutional deadlock by 1850.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Sectional Disruption. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Sectional Disruption and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: The Mexican-American War (1846-1848)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg/800px-Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L1: The Mexican-American War (1846-1848)</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 2,
          title: "L2: The Compromise of 1850 & Kansas-Nebraska",
          duration: "45 min",
          objective: "Analyze how legislative compromises fueled rather than solved slavery debates.",
          slides: [
            {
              id: 1,
              title: "Intro: The Compromise of 1850 & Kansas-Nebraska",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg",
              narrationScript: "Welcome to our core analysis of L2: The Compromise of 1850 & Kansas-Nebraska. Today, our central objective is to analyze how legislative compromises fueled rather than solved slavery debates. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L2: The Compromise of 1850 & Kansas-Nebraska</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "The Fugitive Slave Act of 1850",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Benjamin_Franklin_at_the_court_of_France.jpg/1280px-Benjamin_Franklin_at_the_court_of_France.jpg",
              narrationScript: "The Fugitive Slave Act of 1850 was a crucial element in the lesson. This development demonstrates how required northern citizens and marshals to assist in capturing runaway slaves. and directly resulted in denied accused runaways a jury trial or the right to testify.",
              points: [
                <><b>Key Point:</b> Required northern citizens and marshals to assist in capturing runaway slaves.</>,
                <><b>Historical Detail:</b> Denied accused runaways a jury trial or the right to testify.</>,
                <><b>Analysis:</b> Outraged Northerners, who viewed it as a direct invasion of their sovereign rights.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Fugitive Slave Act of 1850. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Fugitive Slave Act of 1850 and the broader lessons."
            },
            {
              id: 3,
              title: "Uncle Tom's Cabin (1852)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Declaration_independence.jpg/800px-Declaration_independence.jpg",
              narrationScript: "Uncle Tom's Cabin (1852) was a crucial element in the lesson. This development demonstrates how harriet beecher stowe published a sensational anti-slavery novel. and directly resulted in depicted the brutal human realities of slavery and the fugitive slave act.",
              points: [
                <><b>Key Point:</b> Harriet Beecher Stowe published a sensational anti-slavery novel.</>,
                <><b>Historical Detail:</b> Depicted the brutal human realities of slavery and the Fugitive Slave Act.</>,
                <><b>Analysis:</b> Sold millions of copies, transforming northern public opinion into active hostility.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Uncle Tom's Cabin (1852). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Uncle Tom's Cabin (1852) and the broader lessons."
            },
            {
              id: 4,
              title: "The Kansas-Nebraska Act (1854)",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/John_Brown_raid_1859.jpg/800px-John_Brown_raid_1859.jpg",
              narrationScript: "The Kansas-Nebraska Act (1854) was a crucial element in the lesson. This development demonstrates how stephen douglas proposed organizing territories using 'popular sovereignty'. and directly resulted in repealed the missouri compromise 36°30' boundary, opening northern lands to slavery.",
              points: [
                <><b>Key Point:</b> Stephen Douglas proposed organizing territories using 'Popular Sovereignty'.</>,
                <><b>Historical Detail:</b> Repealed the Missouri Compromise 36°30' boundary, opening northern lands to slavery.</>,
                <><b>Analysis:</b> Outraged Northerners, triggering the collapse of the Whig Party.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Kansas-Nebraska Act (1854). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Kansas-Nebraska Act (1854) and the broader lessons."
            },
            {
              id: 5,
              title: "Bleeding Kansas",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Continental_Currency_dollar_bill.jpg/1280px-Continental_Currency_dollar_bill.jpg",
              narrationScript: "Bleeding Kansas was a crucial element in the lesson. This development demonstrates how pro-slavery and anti-slavery settlers rushed to kansas to vote on statehood. and directly resulted in erupted into a brutal guerrilla war, including john brown's pottawatomie massacre.",
              points: [
                <><b>Key Point:</b> Pro-slavery and anti-slavery settlers rushed to Kansas to vote on statehood.</>,
                <><b>Historical Detail:</b> Erupted into a brutal guerrilla war, including John Brown's Pottawatomie Massacre.</>,
                <><b>Analysis:</b> Proved that 'popular sovereignty' led to armed territorial warfare.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Bleeding Kansas. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Bleeding Kansas and the broader lessons."
            },
            {
              id: 6,
              title: "The Caning of Charles Sumner",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Articles_of_Confederation.jpg/1280px-Articles_of_Confederation.jpg",
              narrationScript: "The Caning of Charles Sumner was a crucial element in the lesson. This development demonstrates how southern representative brooks beat northern senator sumner unconscious with a cane. and directly resulted in sumner was attacked on the senate floor for criticizing pro-slavery forces.",
              points: [
                <><b>Key Point:</b> Southern Representative Brooks beat Northern Senator Sumner unconscious with a cane.</>,
                <><b>Historical Detail:</b> Sumner was attacked on the Senate floor for criticizing pro-slavery forces.</>,
                <><b>Analysis:</b> Revealed that rational political debate had completely dissolved in Washington.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Caning of Charles Sumner. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Caning of Charles Sumner and the broader lessons."
            },
            {
              id: 7,
              title: "The Republican Party",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/John_Jay_by_Gilbert_Stuart.jpg/1200px-John_Jay_by_Gilbert_Stuart.jpg",
              narrationScript: "The Republican Party was a crucial element in the lesson. This development demonstrates how formed in 1854 as a coalition of free-soilers, whigs, and anti-slavery democrats. and directly resulted in adopted a platform dedicated strictly to preventing the expansion of slavery.",
              points: [
                <><b>Key Point:</b> Formed in 1854 as a coalition of Free-Soilers, Whigs, and anti-slavery Democrats.</>,
                <><b>Historical Detail:</b> Adopted a platform dedicated strictly to preventing the expansion of slavery.</>,
                <><b>Analysis:</b> Grew rapidly, becoming the dominant political force in the North.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Republican Party. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Republican Party and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: The Compromise of 1850 & Kansas-Nebraska",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/United_States_Declaration_of_Independence.jpg/800px-United_States_Declaration_of_Independence.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L2: The Compromise of 1850 & Kansas-Nebraska</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 3,
          title: "L3: Dred Scott & John Brown (1857-1859)",
          duration: "45 min",
          objective: "Understand how judicial decisions and armed abolitionism radicalized opinions.",
          slides: [
            {
              id: 1,
              title: "Intro: Dred Scott & John Brown (1857-1859)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg",
              narrationScript: "Welcome to our core analysis of L3: Dred Scott & John Brown (1857-1859). Today, our central objective is to understand how judicial decisions and armed abolitionism radicalized opinions. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L3: Dred Scott & John Brown (1857-1859)</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "The Dred Scott Decision (1857)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/John_Hancock_signature.svg/800px-John_Hancock_signature.svg",
              narrationScript: "The Dred Scott Decision (1857) was a crucial element in the lesson. This development demonstrates how chief justice roger taney ruled that black people could not be us citizens. and directly resulted in declared that congress had no power to ban slavery in federal territories.",
              points: [
                <><b>Key Point:</b> Chief Justice Roger Taney ruled that Black people could not be US citizens.</>,
                <><b>Historical Detail:</b> Declared that Congress had no power to ban slavery in federal territories.</>,
                <><b>Analysis:</b> Rendered the Republican platform and popular sovereignty unconstitutional.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Dred Scott Decision (1857). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Dred Scott Decision (1857) and the broader lessons."
            },
            {
              id: 3,
              title: "Northern Fury & Backlash",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
              narrationScript: "Northern Fury & Backlash was a crucial element in the lesson. This development demonstrates how republicans accused the supreme court of a slave-power conspiracy. and directly resulted in northerners vowed to ignore the ruling, escalating judicial distrust.",
              points: [
                <><b>Key Point:</b> Republicans accused the Supreme Court of a slave-power conspiracy.</>,
                <><b>Historical Detail:</b> Northerners vowed to ignore the ruling, escalating judicial distrust.</>,
                <><b>Analysis:</b> Deepened the sectional divide, making political compromise unviable.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Northern Fury & Backlash. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Northern Fury & Backlash and the broader lessons."
            },
            {
              id: 4,
              title: "The Lincoln-Douglas Debates",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Continental_Currency_dollar_bill.jpg/1280px-Continental_Currency_dollar_bill.jpg",
              narrationScript: "The Lincoln-Douglas Debates was a crucial element in the lesson. This development demonstrates how abraham lincoln challenged stephen douglas for the illinois senate seat. and directly resulted in lincoln delivered his famous 'house divided' address: 'a house divided against itself cannot stand'.",
              points: [
                <><b>Key Point:</b> Abraham Lincoln challenged Stephen Douglas for the Illinois Senate seat.</>,
                <><b>Historical Detail:</b> Lincoln delivered his famous 'House Divided' address: 'A house divided against itself cannot stand'.</>,
                <><b>Analysis:</b> Douglas defended popular sovereignty in the Freeport Doctrine, alienating the South.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Lincoln-Douglas Debates. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Lincoln-Douglas Debates and the broader lessons."
            },
            {
              id: 5,
              title: "John Brown's Raid (1859)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg/800px-Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg",
              narrationScript: "John Brown's Raid (1859) was a crucial element in the lesson. This development demonstrates how radical abolitionist john brown raided the federal arsenal at harpers ferry. and directly resulted in sought to arm an army of runaway slaves to launch an insurrection.",
              points: [
                <><b>Key Point:</b> Radical abolitionist John Brown raided the federal arsenal at Harpers Ferry.</>,
                <><b>Historical Detail:</b> Sought to arm an army of runaway slaves to launch an insurrection.</>,
                <><b>Analysis:</b> The raid failed; Brown was captured by Robert E. Lee and executed.</>
              ],
              visualPrompt: "Detailed historical setting focusing on John Brown's Raid (1859). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between John Brown's Raid (1859) and the broader lessons."
            },
            {
              id: 6,
              title: "The Martyrdom of John Brown",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/King_George_III_in_Coronation_Robes.jpg/800px-King_George_III_in_Coronation_Robes.jpg",
              narrationScript: "The Martyrdom of John Brown was a crucial element in the lesson. This development demonstrates how northerners rang church bells on the day of brown's execution, viewing him as a martyr. and directly resulted in southern states were terrified, viewing brown as proof of northern terrorist plots.",
              points: [
                <><b>Key Point:</b> Northerners rang church bells on the day of Brown's execution, viewing him as a martyr.</>,
                <><b>Historical Detail:</b> Southern states were terrified, viewing Brown as proof of northern terrorist plots.</>,
                <><b>Analysis:</b> Prompted Southern states to organize and arm their state militias.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Martyrdom of John Brown. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Martyrdom of John Brown and the broader lessons."
            },
            {
              id: 7,
              title: "Sectional Polarization",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/John_Jay_by_Gilbert_Stuart.jpg/1200px-John_Jay_by_Gilbert_Stuart.jpg",
              narrationScript: "Sectional Polarization was a crucial element in the lesson. This development demonstrates how the events of the late 1850s created an environment of acute fear. and directly resulted in southerners concluded that their social and economic safety required separation.",
              points: [
                <><b>Key Point:</b> The events of the late 1850s created an environment of acute fear.</>,
                <><b>Historical Detail:</b> Southerners concluded that their social and economic safety required separation.</>,
                <><b>Analysis:</b> Laying the direct psychological groundwork for secession in 1860.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Sectional Polarization. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Sectional Polarization and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: Dred Scott & John Brown (1857-1859)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg/800px-Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L3: Dred Scott & John Brown (1857-1859)</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 4,
          title: "L4: The Election of 1860 & Secession",
          duration: "45 min",
          objective: "Evaluate the collapse of national political parties and Lincoln's victory.",
          slides: [
            {
              id: 1,
              title: "Intro: The Election of 1860 & Secession",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/John_Singleton_Copley_-_Paul_Revere.jpg/800px-John_Singleton_Copley_-_Paul_Revere.jpg",
              narrationScript: "Welcome to our core analysis of L4: The Election of 1860 & Secession. Today, our central objective is to evaluate the collapse of national political parties and lincoln's victory. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L4: The Election of 1860 & Secession</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "The Democratic Party Split",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
              narrationScript: "The Democratic Party Split was a crucial element in the lesson. This development demonstrates how the democratic party split into northern and southern factions in 1860. and directly resulted in northern democrats nominated douglas; southern democrats nominated breckinridge.",
              points: [
                <><b>Key Point:</b> The Democratic Party split into Northern and Southern factions in 1860.</>,
                <><b>Historical Detail:</b> Northern Democrats nominated Douglas; Southern Democrats nominated Breckinridge.</>,
                <><b>Analysis:</b> This split guaranteed a Republican victory in the electoral college.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Democratic Party Split. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Democratic Party Split and the broader lessons."
            },
            {
              id: 3,
              title: "Lincoln's Victory",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg/800px-Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg",
              narrationScript: "Lincoln's Victory was a crucial element in the lesson. This development demonstrates how abraham lincoln won the presidency without winning a single southern state. and directly resulted in his name was not even on the ballot in ten slave states.",
              points: [
                <><b>Key Point:</b> Abraham Lincoln won the presidency without winning a single southern state.</>,
                <><b>Historical Detail:</b> His name was not even on the ballot in ten slave states.</>,
                <><b>Analysis:</b> Southerners viewed his election as a direct existential threat to slavery.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Lincoln's Victory. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Lincoln's Victory and the broader lessons."
            },
            {
              id: 4,
              title: "South Carolina Secedes",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg",
              narrationScript: "South Carolina Secedes was a crucial element in the lesson. This development demonstrates how in december 1860, south carolina unanimously voted to secede from the union. and directly resulted in six other deep south states seceded prior to lincoln's inauguration.",
              points: [
                <><b>Key Point:</b> In December 1860, South Carolina unanimously voted to secede from the Union.</>,
                <><b>Historical Detail:</b> Six other Deep South states seceded prior to Lincoln's inauguration.</>,
                <><b>Analysis:</b> Formed the Confederate States of America, electing Jefferson Davis.</>
              ],
              visualPrompt: "Detailed historical setting focusing on South Carolina Secedes. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between South Carolina Secedes and the broader lessons."
            },
            {
              id: 5,
              title: "The Crittenden Compromise Failure",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Surrender_of_General_Burgoyne.jpg/1280px-Surrender_of_General_Burgoyne.jpg",
              narrationScript: "The Crittenden Compromise Failure was a crucial element in the lesson. This development demonstrates how proposed extending the missouri line to california as a final deal. and directly resulted in lincoln flatly rejected it, refusing to compromise on slavery expansion.",
              points: [
                <><b>Key Point:</b> Proposed extending the Missouri line to California as a final deal.</>,
                <><b>Historical Detail:</b> Lincoln flatly rejected it, refusing to compromise on slavery expansion.</>,
                <><b>Analysis:</b> The failure proved that political reconciliation was completely exhausted.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Crittenden Compromise Failure. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Crittenden Compromise Failure and the broader lessons."
            },
            {
              id: 6,
              title: "The Fort Sumter Standoff",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Benjamin_Franklin_at_the_court_of_France.jpg/1280px-Benjamin_Franklin_at_the_court_of_France.jpg",
              narrationScript: "The Fort Sumter Standoff was a crucial element in the lesson. This development demonstrates how lincoln refused to surrender federal property in seceded lands. and directly resulted in fort sumter in charleston harbor faced a critical shortage of food and supplies.",
              points: [
                <><b>Key Point:</b> Lincoln refused to surrender federal property in seceded lands.</>,
                <><b>Historical Detail:</b> Fort Sumter in Charleston harbor faced a critical shortage of food and supplies.</>,
                <><b>Analysis:</b> Lincoln dispatched a supply ship, putting the decision of war on the South.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Fort Sumter Standoff. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Fort Sumter Standoff and the broader lessons."
            },
            {
              id: 7,
              title: "The Outbreak of Civil War",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/John_Jay_by_Gilbert_Stuart.jpg/1200px-John_Jay_by_Gilbert_Stuart.jpg",
              narrationScript: "The Outbreak of Civil War was a crucial element in the lesson. This development demonstrates how confederate forces opened fire on fort sumter on april 12, 1861. and directly resulted in the fort surrendered after 34 hours of heavy artillery bombardment.",
              points: [
                <><b>Key Point:</b> Confederate forces opened fire on Fort Sumter on April 12, 1861.</>,
                <><b>Historical Detail:</b> The fort surrendered after 34 hours of heavy artillery bombardment.</>,
                <><b>Analysis:</b> Lincoln immediately called for 75,000 volunteers to suppress the rebellion.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Outbreak of Civil War. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Outbreak of Civil War and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: The Election of 1860 & Secession",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg/800px-Writing_the_Declaration_of_Independence_1776_cph.3g09904.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L4: The Election of 1860 & Secession</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        },
        {
          id: 5,
          title: "L5: The Civil War (1861-1865)",
          duration: "45 min",
          objective: "Trace the turning points, total war strategies, and political consequences.",
          slides: [
            {
              id: 1,
              title: "Intro: The Civil War (1861-1865)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg/800px-Washington_Crossing_the_Delaware_by_Emanuel_Leutze%2C_MMA-NYC%2C_1851.jpg",
              narrationScript: "Welcome to our core analysis of L5: The Civil War (1861-1865). Today, our central objective is to trace the turning points, total war strategies, and political consequences. We will analyze the immediate structural context and the primary agents of change in this phase.",
              points: [
                <><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">L5: The Civil War (1861-1865)</span>.</>,
                <>Evaluate how different economic and political pressures combined to establish the status quo.</>,
                <>Introduce the core historical debates regarding the primary catalyst in this development.</>
              ],
              visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
              teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
            },
            {
              id: 2,
              title: "The Battle of Antietam (1862)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg",
              narrationScript: "The Battle of Antietam (1862) was a crucial element in the lesson. This development demonstrates how bloodiest single day in us history, with over 22,000 casualties. and directly resulted in stalemated lee's invasion of maryland, forcing a confederate retreat.",
              points: [
                <><b>Key Point:</b> Bloodiest single day in US history, with over 22,000 casualties.</>,
                <><b>Historical Detail:</b> Stalemated Lee's invasion of Maryland, forcing a Confederate retreat.</>,
                <><b>Analysis:</b> Gave Lincoln the political opportunity to issue the Emancipation Proclamation.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Battle of Antietam (1862). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Battle of Antietam (1862) and the broader lessons."
            },
            {
              id: 3,
              title: "The Emancipation Proclamation",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Sherman_March_to_the_Sea.jpg/800px-Sherman_March_to_the_Sea.jpg",
              narrationScript: "The Emancipation Proclamation was a crucial element in the lesson. This development demonstrates how declared all enslaved people in seceded territories free on jan 1, 1863. and directly resulted in transformed the war's purpose into a moral crusade against slavery.",
              points: [
                <><b>Key Point:</b> Declared all enslaved people in seceded territories free on Jan 1, 1863.</>,
                <><b>Historical Detail:</b> Transformed the war's purpose into a moral crusade against slavery.</>,
                <><b>Analysis:</b> Blocked European powers from diplomatically recognizing the Confederacy.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Emancipation Proclamation. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Emancipation Proclamation and the broader lessons."
            },
            {
              id: 4,
              title: "Gettysburg & Vicksburg (July 1863)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/The_March_to_Valley_Forge_William_Trego.jpeg/1280px-The_March_to_Valley_Forge_William_Trego.jpeg",
              narrationScript: "Gettysburg & Vicksburg (July 1863) was a crucial element in the lesson. This development demonstrates how gettysburg stalemated lee's final invasion of the north in a massive battle. and directly resulted in vicksburg's surrender gave the union absolute control of the mississippi.",
              points: [
                <><b>Key Point:</b> Gettysburg stalemated Lee's final invasion of the North in a massive battle.</>,
                <><b>Historical Detail:</b> Vicksburg's surrender gave the Union absolute control of the Mississippi.</>,
                <><b>Analysis:</b> These twin victories marked the turning point, breaking the Confederacy's back.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Gettysburg & Vicksburg (July 1863). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Gettysburg & Vicksburg (July 1863) and the broader lessons."
            },
            {
              id: 5,
              title: "Sherman's March to the Sea",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Benjamin_Franklin_at_the_court_of_France.jpg/1280px-Benjamin_Franklin_at_the_court_of_France.jpg",
              narrationScript: "Sherman's March to the Sea was a crucial element in the lesson. This development demonstrates how general sherman executed a total-war campaign across georgia in 1864. and directly resulted in destroyed railroads, crops, and industries to break the southern will.",
              points: [
                <><b>Key Point:</b> General Sherman executed a total-war campaign across Georgia in 1864.</>,
                <><b>Historical Detail:</b> Destroyed railroads, crops, and industries to break the Southern will.</>,
                <><b>Analysis:</b> Demonstrated the overwhelming industrial and logistical power of the Union.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Sherman's March to the Sea. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Sherman's March to the Sea and the broader lessons."
            },
            {
              id: 6,
              title: "Appomattox Surrender (April 1865)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/John_Jay_by_Gilbert_Stuart.jpg/1200px-John_Jay_by_Gilbert_Stuart.jpg",
              narrationScript: "Appomattox Surrender (April 1865) was a crucial element in the lesson. This development demonstrates how general robert e. lee surrendered his army to ulysses s. grant. and directly resulted in grant offered generous terms: confederate officers could keep sidearms.",
              points: [
                <><b>Key Point:</b> General Robert E. Lee surrendered his army to Ulysses S. Grant.</>,
                <><b>Historical Detail:</b> Grant offered generous terms: Confederate officers could keep sidearms.</>,
                <><b>Analysis:</b> Marked the official end of the military conflict and the survival of the Union.</>
              ],
              visualPrompt: "Detailed historical setting focusing on Appomattox Surrender (April 1865). Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between Appomattox Surrender (April 1865) and the broader lessons."
            },
            {
              id: 7,
              title: "The Lincoln Assassination",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/John_Hancock_signature.svg/800px-John_Hancock_signature.svg",
              narrationScript: "The Lincoln Assassination was a crucial element in the lesson. This development demonstrates how john wilkes booth shot lincoln at ford's theatre on april 14, 1865. and directly resulted in lincoln died the next morning, plunging the nation into sudden grief.",
              points: [
                <><b>Key Point:</b> John Wilkes Booth shot Lincoln at Ford's Theatre on April 14, 1865.</>,
                <><b>Historical Detail:</b> Lincoln died the next morning, plunging the nation into sudden grief.</>,
                <><b>Analysis:</b> Left the complex challenge of Reconstruction to his successor, Andrew Johnson.</>
              ],
              visualPrompt: "Detailed historical setting focusing on The Lincoln Assassination. Clear visual narration, dramatic shadows.",
              teacherNote: "Prompt students to analyze the direct causal links between The Lincoln Assassination and the broader lessons."
            },
            {
              id: 8,
              title: "Exam Focus: The Civil War (1861-1865)",
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/United_States_Declaration_of_Independence.jpg/800px-United_States_Declaration_of_Independence.jpg",
              narrationScript: "To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.",
              points: [
                <><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">L5: The Civil War (1861-1865)</span>.</>,
                <><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>,
                <><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>
              ],
              visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
              teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
          ]
        }
      ]
    }
  ]
};
