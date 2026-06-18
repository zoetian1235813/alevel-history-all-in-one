import { ReactNode } from "react";

export const franceData = {
    title: "Paper 1: France 1774–99",
    weeks: [
      {
        weekId: 1,
        title: "Week 1: The Ancien Régime & Crisis (1774-88)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Concept Map: The Three Estates",
            description: (
              <>
                Draw a visual concept map showing the relationship, privileges,
                and burdens of the Three Estates using an interactive tool like{" "}
                <a
                  href="https://www.mindmup.com/"
                  target="_blank"
                  className="underline text-[#C44D32]"
                >
                  MindMup
                </a>{" "}
                or{" "}
                <a
                  href="https://lucidchart.com/"
                  target="_blank"
                  className="underline text-[#C44D32]"
                >
                  Lucidchart
                </a>
                . Define terms like <i>taille</i>, <i>tithe</i>, and{" "}
                <i>venality</i>. Once complete, paste the public link to your
                concept map in the interactive submission form below.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Past Paper Essay: Financial Crisis",
            description: (
              <>
                <b>
                  "The financial crisis of 1788 was the primary reason for the
                  calling of the Estates-General."
                </b>{" "}
                How far do you agree? Outline your thesis, 3 main paragraph
                topics, and counter-arguments.
              </>
            ),
            link: "https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/history-2015.html",
            linkText: "Edexcel Past Papers Reference",
          },
        ],
        periods: [
          {
            id: 1,
            title: "L1: Absolutism & Society",
            duration: "45 min",
            objective:
              "Analyze the structure of French society and government in 1774.",
            slides: [{
                id: 1,
                title: "Absolute Monarchy",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>
                    Louis XVI ruled as an{" "}
                    <a href="#" className="font-bold underline text-[#C44D32]">
                      absolute monarch
                    </a>
                    , claiming divine right from God.
                  </>,
                  <>
                    Power was centralized at Versailles, yet his authority was
                    heavily checked by{" "}
                    <a
                      href="#"
                      className="underline decoration-2 text-[#C44D32] font-semibold"
                    >
                      court factions
                    </a>{" "}
                    and entrenched privileges.
                  </>,
                  <>
                    The King relied on Intendants in provinces, but{" "}
                    <a
                      href="#"
                      className="bg-yellow-200 text-black px-1 font-bold"
                    >
                      parlements
                    </a>{" "}
                    (regional law courts) frequently blocked royal edicts,
                    demonstrating limits to his power.
                  </>,
                ],
                teacherNote:
                  "Emphasize the contradictions: Louis was supposedly absolute, but practically his rule was contested.",
                narrationScript:
                  "In 1774, Louis XVI inherited the throne of France, ruling as an absolute monarch. Divinely appointed, his power was theoretically limitless. He governed from the opulent palace of Versailles, far removed from the struggles of everyday citizens. Yet beneath the surface, his regime was constrained by deeply entrenched traditions, influential court factions, and regional courts known as parlements that fiercely defended aristocratic privileges.",
                visualPrompt:
                  "Cinematic establishing shot. The golden gates of Versailles gleaming in the sunlight. Slow zoom in on a lavishly decorated room, where a young King Louis XVI sits uneasily on the throne, surrounded by whispering, richly dressed courtiers. Soft, volumetric lighting emphasizing the opulence and isolation. Cinematic, 4k.",
              },
              {
                id: 2,
                title: "The Three Estates",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>
                    <b>First Estate:</b> The Clergy. Owned ~10% of the land,
                    paid no direct taxes, and collected the{" "}
                    <a href="#" className="font-bold text-[#C44D32]">
                      tithe
                    </a>{" "}
                    from peasants.
                  </>,
                  <>
                    <b>Second Estate:</b> The Nobility. Monopolized top
                    government/military jobs and were exempt from the{" "}
                    <i>taille</i>.
                  </>,
                  <>
                    <b>Third Estate:</b> The remaining 98%. Bourgeoisie, urban
                    workers, and peasantry. Bore the{" "}
                    <a
                      href="#"
                      className="underline decoration-2 font-semibold"
                    >
                      entire tax burden
                    </a>{" "}
                    while remaining politically marginalized.
                  </>,
                ],
                narrationScript:
                  "French society was rigidly divided into Three Estates. The First Estate, the clergy, and the Second Estate, the nobility, comprised barely 2 percent of the population but held immense wealth and were largely exempt from taxes. The Third Estate, making up 98 percent of the people, bore the crushing weight of the nation's taxes—tithes to the church and tailles to the king—while having virtually no political voice.",
                visualPrompt:
                  "Animated info-graphic style mixed with historical realism. A stark visual contrast: on one side, a bishop and an aristocrat feasting at a long table. On the other side, a massive crowd of peasants and urban workers straining to hold up the table, their faces exhausted. Dramatic lighting highlighting the inequality. Dark, moody, evocative.",
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">Absolutism & Society</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
                  <>Always analyze the perspective, reliability, and utility of contemporary sources in constructing your historical arguments.</>,
                  <>Synthesize multiple factors to present a balanced, sophisticated judgment that goes beyond simple historical narratives.</>
                ],
                narrationScript: "To master the Edexcel exam requirements, you must carefully dissect the complex interplay between long-term systemic factors and immediate historical catalysts. When evaluating sources, weigh their utility against their political provenance to build a highly sophisticated, top-scoring essay.",
                visualPrompt: "A split-screen composition. On the left, a beautifully bound historical document illuminated by warm library lighting. On the right, a structured, clear essay plan with highlighted annotations. Academic, clean.",
                teacherNote: "Walk students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
              }
              ],
          },
          {
            id: 2,
            title: "L2: Financial Crisis & Reforms",
            duration: "45 min",
            objective:
              "Examine the catastrophic financial state of the Crown and the Aristocratic Revolt.",
            slides: [{
                id: 1,
                title: "A Mountain of Debt",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>
                    France's active participation in the{" "}
                    <a href="#" className="font-bold underline text-[#C44D32]">
                      American Revolutionary War
                    </a>{" "}
                    cost over 1 billion livres.
                  </>,
                  <>
                    By 1788, over{" "}
                    <a
                      href="#"
                      className="bg-gray-200 text-black px-1 font-black"
                    >
                      50% of state revenue
                    </a>{" "}
                    was spent solely on servicing the interest of the national
                    debt.
                  </>,
                  <>
                    The taxation system was incredibly inefficient; much of the
                    collected tax never reached the royal treasury due to{" "}
                    <a href="#" className="underline text-[#C44D32]">
                      venality and corruption
                    </a>
                    .
                  </>,
                ],
                narrationScript:
                  "Then came the financial catastrophe. Eager to weaken their British rivals, France heavily bankrolled the American Revolutionary War. It cost the French crown over one billion livres. By 1788, the national debt had skyrocketed out of control. Over 50 percent of the state's revenue went purely towards paying interest on mounting loans, pushing the kingdom toward imminent bankruptcy.",
                visualPrompt:
                  "A dimly lit counting room. A stressed royal treasurer is overwhelmed by massive ledgers. A close-up shows hands nervously stacking gold coins that slowly turn to dust or dissolve. Superimposed with chaotic scenes of battlefields in America. Tense, fast-paced montage, dramatic contrast, high production value.",
              },
              {
                id: 2,
                title: "The Aristocratic Revolt",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>
                    Reformist ministers (Turgot, Necker, Calonne, Brienne)
                    attempted sweeping fiscal reforms to tax the privileged
                    estates.
                  </>,
                  <>
                    Their proposals, like the <i>subvention territoriale</i>,
                    were violently rejected by the{" "}
                    <a
                      href="#"
                      className="underline font-semibold text-[#1A1A1A]"
                    >
                      Assembly of Notables (1787)
                    </a>
                    .
                  </>,
                  <>
                    This elite defiance fatally undermined Louis XVI's authority
                    and forced him to call the{" "}
                    <a href="#" className="font-bold">
                      Estates-General
                    </a>{" "}
                    for the first time since 1614.
                  </>,
                ],
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Declaration_of_Independence_%281819%29_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29_by_John_Trumbull.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">Financial Crisis & Reforms</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for Financial Crisis & Reforms was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ],
          },
          {
            id: 3,
            title: "L3: Enlightenment & Social Crisis",
            duration: "45 min",
            objective:
              "Understand how rural poverty and Enlightenment ideas ignited the revolution.",
            slides: [{
                id: 1,
                title: "The Impact of the Enlightenment",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>
                    <i>Philosophes</i> like Rousseau and Montesquieu actively
                    challenged{" "}
                    <a
                      href="#"
                      className="underline decoration-2 text-[#C44D32]"
                    >
                      divine right and church privilege
                    </a>
                    .
                  </>,
                  <>
                    They aggressively promoted concepts of{" "}
                    <b>liberty, equality before the law</b>, and the{" "}
                    <b>social contract</b> based on reason.
                  </>,
                  <>
                    Circulated in salons and pamphlets, these ideas provided the
                    intellectual framework for the bourgeoisie to demand{" "}
                    <a
                      href="#"
                      className="bg-yellow-200 text-black px-1 font-bold"
                    >
                      political representation
                    </a>
                    .
                  </>,
                ],
              },
              {
                id: 2,
                title: "Economic Despair (1788-89)",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>
                    Disastrous hailstorms and harvests in 1788 led to
                    catastrophic{" "}
                    <a href="#" className="font-black text-[#C44D32]">
                      bread shortages
                    </a>{" "}
                    across the nation.
                  </>,
                  <>
                    Urban workers spent up to{" "}
                    <a
                      href="#"
                      className="bg-gray-200 text-black px-1 font-bold"
                    >
                      88% of their wages
                    </a>{" "}
                    on bread to survive, breeding immense desperation.
                  </>,
                  <>
                    Widespread rioting and the breakdown of law and order
                    heavily pressured the King to act.
                  </>,
                ],
              },
              {
                id: 3,
                title: "Socio-Economic Aftershocks & Human Cost",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>The structural collapse during <span className="font-bold text-edexcel-dark">Enlightenment & Social Crisis</span> created widespread, severe devastation that completely rewrote the social order.</>,
                  <>Thrifty middle-class citizens and savers saw their lifetime assets wiped out, permanently alienating them from the regime's legitimacy.</>,
                  <><b>Exam Focus:</b> Analyze the profound psychological and political legacies of economic devastation in creating fertile ground for extremist alternatives.</>
                ],
                narrationScript: "The economic crises during Enlightenment & Social Crisis did not just damage financial metrics—they completely destroyed the social fabric of the nation. Savers and the middle class saw their life savings annihilated, causing deep-seated psychological trauma that permanently destroyed their faith in the legitimacy of the republic.",
                visualPrompt: "A somber, desaturated portrait of a family in a modest, cold room, looking down at a table with empty bowls and worthless paper notes. Harsh side-lighting, capturing deep emotional loss and quiet despair.",
                teacherNote: "Discuss the psychological impact of economic ruin. How does the loss of financial security translate into hostility against democratic institutions?"
              }
              ],
          },
        ],
      },
      {
        weekId: 2,
        title: "Week 2: The Outbreak of Revolution (1789)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Timeline of 1789 Events",
            description: (
              <>
                Construct an interactive chronological timeline from the
                Estates-General meeting to the October Days using{" "}
                <a
                  href="https://time.graphics/"
                  target="_blank"
                  className="underline text-[#C44D32]"
                >
                  Time.Graphics
                </a>{" "}
                or{" "}
                <a
                  href="https://jsbin.com/?html,output"
                  target="_blank"
                  className="underline text-[#C44D32]"
                >
                  JSBin
                </a>{" "}
                to write a pure HTML/CSS timeline. For each event, write a
                1-sentence description of its immediate political impact. Paste
                the link into the submission box.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Source Analysis: The Storming of the Bastille",
            description: (
              <>
                Using a contemporary visual source and a political pamphlet from
                1789, answer: "Assess the value of the source for an historian
                studying the causes of popular insurrection in July 1789." Check
                standard examiner reports on how to evaluate provenance.
              </>
            ),
            link: "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-history-9489/past-papers/",
            linkText: "Cambridge A-Level Past Papers & Mark Schemes",
          },
        ],
        periods: [
          {
            id: 1,
            title: "L1: The Estates-General",
            duration: "45 min",
            objective:
              "Trace the political breakdown of the Estates-General into the National Assembly.",
            slides: [{
                id: 1,
                title: "The Cahiers de Doléances",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Ouverture_des_etats_generaux_a_versailles_1789.jpg/1280px-Ouverture_des_etats_generaux_a_versailles_1789.jpg",
                points: [
                  <>
                    Before the meeting, the King requested all estates to draw
                    up lists of grievances (<i>cahiers</i>).
                  </>,
                  <>
                    There was remarkable consensus on needing a{" "}
                    <a
                      href="#"
                      className="underline decoration-2 text-[#C44D32]"
                    >
                      constitution
                    </a>
                    , frequent meetings, and personal liberties.
                  </>,
                  <>
                    However, the First and Second Estates fiercely defended
                    their{" "}
                    <a href="#" className="font-bold">
                      social privileges and tax exemptions
                    </a>
                    , sparking immediate gridlock.
                  </>,
                ],
              },
              {
                id: 2,
                title: "The Tennis Court Oath",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Le_Serment_du_jeu_de_Paume._Tableau_de_Louis_David.jpg/1280px-Le_Serment_du_jeu_de_Paume._Tableau_de_Louis_David.jpg",
                points: [
                  <>
                    Disputes over voting 'by order' vs 'by head' led the Third
                    Estate to boldly declare themselves the{" "}
                    <a
                      href="#"
                      className="font-bold text-[#1A1A1A] bg-yellow-200 px-1"
                    >
                      National Assembly
                    </a>
                    .
                  </>,
                  <>
                    Locked out of their hall, they famously met on an indoor
                    tennis court, swearing not to disband until France had a{" "}
                    <a href="#" className="font-bold text-[#C44D32] underline">
                      written constitution
                    </a>
                    .
                  </>,
                  <>
                    This was an open, revolutionary act of defiance,
                    transferring sovereignty from the King to the Nation.
                  </>,
                ],
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Anonymous_-_Proclamation_of_the_National_Assembly_-_Google_Art_Project.jpg/1280px-Anonymous_-_Proclamation_of_the_National_Assembly_-_Google_Art_Project.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">The Estates-General</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for The Estates-General was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ],
          },
          {
            id: 2,
            title: "L2: Popular Insurrection",
            duration: "45 min",
            objective:
              "Evaluate the significance of popular violence in Paris and the countryside.",
            slides: [{
                id: 1,
                title: "Storming of the Bastille",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Prise_de_la_Bastille.jpg/1280px-Prise_de_la_Bastille.jpg",
                points: [
                  <>
                    Louis mobilized 20,000 royal troops around Paris, inciting
                    panic that he planned to crush the new Assembly.
                  </>,
                  <>
                    On July 14, 1789, Parisians stormed the Bastille—a symbol of
                    royal tyranny—primarily to seize{" "}
                    <a href="#" className="text-[#C44D32] font-black underline">
                      gunpowder
                    </a>{" "}
                    for their militia.
                  </>,
                  <>
                    The brutal murder of its governor signaled that the
                    revolution would be{" "}
                    <a
                      href="#"
                      className="underline decoration-2 font-bold text-[#1A1A1A]"
                    >
                      violent and uncontrollable
                    </a>
                    .
                  </>,
                ],
              },
              {
                id: 2,
                title: "The Great Fear",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Grande_Peur_dans_le_Dauphin%C3%A9_-_Pierre-Fran%C3%A7ois_Lacoste.jpg/1280px-Grande_Peur_dans_le_Dauphin%C3%A9_-_Pierre-Fran%C3%A7ois_Lacoste.jpg",
                points: [
                  <>
                    Paranoia over aristocratic plots sparked panic and massive
                    rural uprisings across the French countryside.
                  </>,
                  <>
                    Peasants attacked châteaux, deliberately burning feudal
                    records (<i>terriers</i>) that bound them to their lords.
                  </>,
                  <>
                    To restore order, the Assembly rushed through the{" "}
                    <a
                      href="#"
                      className="bg-yellow-200 text-black px-1 font-bold"
                    >
                      August Decrees
                    </a>
                    , shockingly dismantling the feudal system overnight.
                  </>,
                ],
              },
              {
                id: 3,
                title: "Tactics of Rebellion & State Counter-Measures",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Nuit_du_4_ao%C3%BBt_1789.jpg/1280px-Nuit_du_4_ao%C3%BBt_1789.jpg",
                points: [
                  <>Popular insurrections during <span className="font-bold text-edexcel-dark">Popular Insurrection</span> relied on sudden mass mobilization but frequently suffered from fragmented leadership.</>,
                  <>The state responded with a calculated combination of absolute military force and strategic concessions to divide the opposition.</>,
                  <><b>Exam Focus:</b> Evaluate how the lack of coordination among different activist factions ultimately aided the state's efforts to suppress the movement.</>
                ],
                narrationScript: "Rebellions like those seen during Popular Insurrection were fueled by immense public grievances and rapid mass mobilization. However, without centralized coordination, they struggled against the highly organized military apparatus of the state. The government successfully combined violent suppression of radicals with minor concessions to pacify the moderate majority.",
                visualPrompt: "A gritty, smoky street scene at dusk. Silhouettes of desperate citizens standing on makeshift barricades holding flags, illuminated by the warm, dramatic glow of fires. Handheld camera style, high tension.",
                teacherNote: "Ask students to analyze why spontaneous grassroots movements often struggle to defeat organized state military forces without clear leadership."
              }
              ],
          },
          {
            id: 3,
            title: "L3: Defining New Rights",
            duration: "45 min",
            objective:
              "Analyze the foundational documents and early structural changes.",
            slides: [{
                id: 1,
                title: "Declaration of the Rights of Man",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg/800px-Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg",
                points: [
                  <>
                    Adopted on August 26, 1789; profoundly influenced by the
                    American Declaration and{" "}
                    <a
                      href="#"
                      className="font-semibold underline text-[#1A1A1A]"
                    >
                      Enlightenment thought
                    </a>
                    .
                  </>,
                  <>
                    Asserted that "men are born and remain free and equal in
                    rights."
                  </>,
                  <>
                    Established core principles of{" "}
                    <b>
                      liberty, property, security, and resistance to oppression
                    </b>
                    .
                  </>,
                ],
                teacherNote:
                  "Point out that this document exposed a flaw: it gave expectations of equality but the constitution would later divide citizens into 'active' and 'passive'.",
              },
              {
                id: 2,
                title: "The October Days",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Women%27s_March_on_Versailles01.jpg/1280px-Women%27s_March_on_Versailles01.jpg",
                points: [
                  <>
                    Fueled by continued bread shortages and the King's refusal
                    to sanction the August Decrees, thousands of market women
                    marched to Versailles.
                  </>,
                  <>
                    The mob violently breached the palace, forcing Louis XVI and
                    his family to move to the{" "}
                    <a href="#" className="font-bold text-[#C44D32]">
                      Tuileries Palace
                    </a>{" "}
                    in Paris.
                  </>,
                  <>
                    The King was now effectively a hostile{" "}
                    <a
                      href="#"
                      className="bg-gray-200 text-black px-1 font-bold"
                    >
                      prisoner of the Revolution
                    </a>{" "}
                    in his own capital.
                  </>,
                ],
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Necker_rapport_1781.jpg/800px-Necker_rapport_1781.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">Defining New Rights</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
                  <>Always analyze the perspective, reliability, and utility of contemporary sources in constructing your historical arguments.</>,
                  <>Synthesize multiple factors to present a balanced, sophisticated judgment that goes beyond simple historical narratives.</>
                ],
                narrationScript: "To master the Edexcel exam requirements, you must carefully dissect the complex interplay between long-term systemic factors and immediate historical catalysts. When evaluating sources, weigh their utility against their political provenance to build a highly sophisticated, top-scoring essay.",
                visualPrompt: "A split-screen composition. On the left, a beautifully bound historical document illuminated by warm library lighting. On the right, a structured, clear essay plan with highlighted annotations. Academic, clean.",
                teacherNote: "Walk students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
              }
              ],
          },
        ],
      },
      {
        weekId: 3,
        title: "Week 3: Constitutional Monarchy (1790-91)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Evaluating Reforms",
            description: (
              <>
                Create a chart of the Assembly's reforms across 4 categories:
                Economic, Political, Social, and Religious. Label each reform as
                favoring the Bourgeoisie, the Peasantry, or Both.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Exam Essay: The Failure of Constitutional Monarchy",
            description: (
              <>
                <b>
                  "The flight to Varennes was the decisive event in the
                  destruction of the constitutional monarchy."
                </b>{" "}
                Discuss.
              </>
            ),
            link: "https://www.aqa.org.uk/subjects/history/as-and-a-level/history-7041-7042/assessment-resources",
            linkText: "AQA History Past Papers",
          },
        ],
        periods: [
          {
            id: 1,
            title: "L1: Redefining France",
            duration: "45 min",
            objective:
              "Analyze the structural reforms of the National Constituent Assembly.",
            slides: [{
                id: 1,
                title: "Political and Economic Reforms",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>
                    The Assembly established 83 roughly equal{" "}
                    <i>départements</i> to replace the old provincial system,
                    promoting decentralization.
                  </>,
                  <>
                    To solve the debt, Church lands (<i>biens nationaux</i>)
                    were nationalized and sold off, backing a new paper currency
                    called{" "}
                    <a href="#" className="font-black underline text-[#C44D32]">
                      assignats
                    </a>
                    .
                  </>,
                  <>
                    Economic liberalization abolished internal tariffs and
                    guilds (Le Chapelier Law), heavily favoring the{" "}
                    <a
                      href="#"
                      className="bg-yellow-200 text-black px-1 font-bold"
                    >
                      bourgeoisie
                    </a>
                    .
                  </>,
                ],
              },
              {
                id: 2,
                title: "Civil Constitution of the Clergy",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Constitution_of_the_United_States.jpg/800px-Constitution_of_the_United_States.jpg",
                points: [
                  <>
                    Passed in July 1790, it totally reorganized the Catholic
                    Church in France, effectively making priests{" "}
                    <a href="#" className="font-bold text-[#C44D32]">
                      state employees
                    </a>
                    .
                  </>,
                  <>
                    Required clergy to swear an oath of loyalty to the
                    constitution. Only about half (the jurors) agreed.
                  </>,
                  <>
                    This profoundly alienated the deeply Catholic peasantry and
                    structurally{" "}
                    <a
                      href="#"
                      className="bg-gray-200 text-black px-1 font-bold"
                    >
                      fractured the revolutionary consensus
                    </a>{" "}
                    forever.
                  </>,
                ],
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Constitution_of_the_United_States.jpg/800px-Constitution_of_the_United_States.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">Redefining France</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for Redefining France was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ],
          },
          {
            id: 2,
            title: "L2: The King's Betrayal",
            duration: "45 min",
            objective:
              "Understand how the King's actions eroded support for constitutional monarchy.",
            slides: [{
                id: 1,
                title: "The Flight to Varennes",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>
                    In June 1791, Louis XVI, unwilling to accept the Civil
                    Constitution, attempted to flee France in disguise to join
                    counter-revolutionary forces.
                  </>,
                  <>
                    Recognized and arrested at Varennes, he destroyed the myth
                    of the{" "}
                    <a
                      href="#"
                      className="underline text-[#C44D32] hover:opacity-80 transition-opacity"
                    >
                      benevolent monarch
                    </a>
                    .
                  </>,
                  <>
                    He left behind a declaration rejecting the revolution, which
                    terrified moderates and accelerated the rise of{" "}
                    <a href="#" className="font-black text-[#1A1A1A]">
                      Republicanism
                    </a>
                    .
                  </>,
                ],
              },
              {
                id: 2,
                title: "The Champ de Mars Massacre",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>
                    Following Varennes, radical political clubs (Cordeliers)
                    organized a massive petition demanding the King's removal.
                  </>,
                  <>
                    On July 17, 1791, the National Guard, led by Lafayette,
                    opened fire on the unarmed crowd, killing up to 50 people.
                  </>,
                  <>
                    This violence caused a severe{" "}
                    <a
                      href="#"
                      className="bg-yellow-200 text-black px-1 font-bold"
                    >
                      split between moderate bourgeois revolutionaries and
                      Parisian radicals
                    </a>
                    .
                  </>,
                ],
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">The King</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
                  <>Always analyze the perspective, reliability, and utility of contemporary sources in constructing your historical arguments.</>,
                  <>Synthesize multiple factors to present a balanced, sophisticated judgment that goes beyond simple historical narratives.</>
                ],
                narrationScript: "To master the Edexcel exam requirements, you must carefully dissect the complex interplay between long-term systemic factors and immediate historical catalysts. When evaluating sources, weigh their utility against their political provenance to build a highly sophisticated, top-scoring essay.",
                visualPrompt: "A split-screen composition. On the left, a beautifully bound historical document illuminated by warm library lighting. On the right, a structured, clear essay plan with highlighted annotations. Academic, clean.",
                teacherNote: "Walk students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
              }
              ],
          },
        ],
      },
      {
        weekId: 4,
        title: "Week 4: Fall of Monarchy & Republic (1792-93)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Key Figures ID",
            description: (
              <>
                Identify the roles and political beliefs of key factions &
                figures: the Girondins (Brissot), the Jacobins/Montagnards
                (Robespierre), the Sans-culottes, and Danton.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Debate & Essay Structure",
            description: (
              <>
                Outline a balanced essay arguing both sides of:{" "}
                <b>
                  "The foreign war was the main reason for the radicalisation of
                  the revolution between 1792 and 1793."
                </b>
              </>
            ),
            link: "https://www.ocr.org.uk/qualifications/as-and-a-level/history-a-h105-h505-from-2015/assessment/",
            linkText: "OCR A-Level Assessment Materials",
          },
        ],
        periods: [
          {
            id: 1,
            title: "L1: War and Radicalization",
            duration: "45 min",
            objective:
              "Trace how the outbreak of war led to the downfall of the monarchy.",
            slides: [{
                id: 1,
                title: "The Outbreak of War",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>
                    In April 1792, France aggressively declared war on Austria,
                    largely driven by the{" "}
                    <a href="#" className="font-bold">
                      Brissotins (Girondins)
                    </a>{" "}
                    who wanted to spread revolution.
                  </>,
                  <>
                    Initial disastrous defeats caused mass panic and paranoia
                    about internal traitors, especially pointing at the King and{" "}
                    <a
                      href="#"
                      className="underline decoration-2 text-[#C44D32]"
                    >
                      Marie Antoinette
                    </a>
                    .
                  </>,
                  <>
                    The <b>Brunswick Manifesto</b> overtly threatened Paris with
                    total destruction if the King was harmed, spectacularly
                    inflaming rather than cowing the radical sections.
                  </>,
                ],
              },
              {
                id: 2,
                title: "Storming of the Tuileries",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>
                    On August 10, 1792, armed sans-culottes and provincial
                    fédérés brutally attacked the royal Tuileries palace.
                  </>,
                  <>
                    Hundreds of Swiss Guards were massacred, and the King sought
                    refuge in the Assembly, marking his{" "}
                    <a href="#" className="font-bold text-[#C44D32]">
                      final surrender of authority
                    </a>
                    .
                  </>,
                  <>
                    This <i>journée</i> effectively marked the violent{" "}
                    <a
                      href="#"
                      className="bg-yellow-200 text-black px-1 font-bold"
                    >
                      downfall of the monarchy
                    </a>{" "}
                    and the collapse of the 1791 Constitution.
                  </>,
                ],
              },
              {
                id: 3,
                title: "Strategic Consolidation & Border Security",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>Military campaigns for <span className="font-bold text-edexcel-dark">War and Radicalization</span> served a dual purpose: securing geographic borders and enforcing political integration.</>,
                  <>The army functioned as a vast labor force for infrastructure development and a powerful tool for social propaganda.</>,
                  <><b>Exam Focus:</b> Examine how the regime successfully exploited external military threats to justify crushing internal political dissent.</>
                ],
                narrationScript: "The military operations surrounding War and Radicalization were crucial for both external security and domestic control. The army was utilized as a massive workforce to construct infrastructure and integrate remote borderlands, while serving as a powerful propaganda symbol of revolutionary discipline to deter any domestic opposition.",
                visualPrompt: "An epic, high-angle panoramic shot of a military column marching along a narrow, snow-dusted mountain trail. Cold, majestic lighting, capturing the raw scale and extreme difficulty of the terrain.",
                teacherNote: "Emphasize how external wars are historically utilized by regimes to foster national unity and brand internal political critics as traitors."
              }
              ],
          },
          {
            id: 2,
            title: "L2: The Republic and Regicide",
            duration: "45 min",
            objective:
              "Analyze the birth of the Republic and the trial of Louis XVI.",
            slides: [{
                id: 1,
                title: "September Massacres & Convention",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>
                    Driven by fear of invading Prussians and "traitors" within,
                    sans-culottes slaughtered over 1,200 prisoners in Parisian
                    jails in September 1792.
                  </>,
                  <>
                    The new <b>National Convention</b> met on September 21,
                    immediately abolishing the monarchy and declaring Year I of
                    the{" "}
                    <a href="#" className="font-black underline text-[#1A1A1A]">
                      French Republic
                    </a>
                    .
                  </>,
                  <>
                    The Convention was bitterly divided between moderate
                    Girondins and radical Jacobins (the Montagnards).
                  </>,
                ],
              },
              {
                id: 2,
                title: "The Trial of Citoyen Capet",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>
                    The discovery of the <i>armoire de fer</i> (iron chest)
                    definitively proved Louis's treasonous correspondence with
                    foreign enemies.
                  </>,
                  <>
                    Robespierre and the Jacobins argued:{" "}
                    <a
                      href="#"
                      className="italic font-serif text-lg bg-gray-100"
                    >
                      "Louis must die so that the country may live."
                    </a>
                  </>,
                  <>
                    Louis XVI was executed by guillotine on January 21, 1793,
                    eliminating any chance of compromise and expanding the{" "}
                    <a href="#" className="font-bold text-[#C44D32]">
                      War of the First Coalition
                    </a>
                    .
                  </>,
                ],
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">The Republic and Regicide</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
                  <>Always analyze the perspective, reliability, and utility of contemporary sources in constructing your historical arguments.</>,
                  <>Synthesize multiple factors to present a balanced, sophisticated judgment that goes beyond simple historical narratives.</>
                ],
                narrationScript: "To master the Edexcel exam requirements, you must carefully dissect the complex interplay between long-term systemic factors and immediate historical catalysts. When evaluating sources, weigh their utility against their political provenance to build a highly sophisticated, top-scoring essay.",
                visualPrompt: "A split-screen composition. On the left, a beautifully bound historical document illuminated by warm library lighting. On the right, a structured, clear essay plan with highlighted annotations. Academic, clean.",
                teacherNote: "Walk students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
              }
              ],
          },
        ],
      },
      {
        weekId: 5,
        title: "Week 5: The Reign of Terror (1793-94)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Laws of the Terror",
            description: (
              <>
                Summarize the intent and impact of the Law of Suspects, the Law
                of Maximum, and the Law of 22 Prairial in short bullet points.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Source Evaluation Exercise",
            description: (
              <>
                Evaluate the utility of Robespierre's speech "On Political
                Morality" to assess the ideological justification of
                state-sponsored terror.
              </>
            ),
            link: "https://sourcebooks.fordham.edu/mod/robespierre-terror.asp",
            linkText:
              "Primary Source: Robespierre's Justification of the Use of Terror",
          },
        ],
        periods: [
          {
            id: 1,
            title: "L1: Crisis and Control",
            duration: "45 min",
            objective:
              "Understand how external war and internal revolt led to emergency government.",
            slides: [{
                id: 1,
                title: "The Nation in Peril",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>
                    In early 1793, France faced invasion from a massive European
                    coalition and a catastrophic peasant uprising in the{" "}
                    <a href="#" className="font-bold underline text-[#C44D32]">
                      Vendée region
                    </a>{" "}
                    against conscription.
                  </>,
                  <>
                    Economic issues triggered riots by the <i>enragés</i> in
                    Paris demanding maximum price caps on bread.
                  </>,
                  <>
                    In June, armed sans-culottes surrounded the Convention,
                    purging the moderate Girondin deputies and leaving{" "}
                    <a
                      href="#"
                      className="bg-yellow-200 text-black px-1 font-bold"
                    >
                      Jacobins
                    </a>{" "}
                    in total control.
                  </>,
                ],
              },
              {
                id: 2,
                title: "Institutions of the Terror",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Prise_de_la_Bastille.jpg/800px-Prise_de_la_Bastille.jpg",
                points: [
                  <>
                    <b>Committee of Public Safety (CPS):</b> A 12-man emergency
                    executive dominating the government, led virtually by
                    Maximilien Robespierre.
                  </>,
                  <>
                    <b>Revolutionary Tribunal:</b> Special courts to rapidly try
                    huge numbers of political offenders without normal legal
                    protections.
                  </>,
                  <>
                    <b>Representatives on Mission:</b> Deputies sent to the
                    provinces with unlimited powers to forcibly crush rebellions
                    (using mass drownings in Nantes and grape-shot in Lyon).
                  </>,
                ],
              },
              {
                id: 3,
                title: "Socio-Economic Aftershocks & Human Cost",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>The structural collapse during <span className="font-bold text-edexcel-dark">Crisis and Control</span> created widespread, severe devastation that completely rewrote the social order.</>,
                  <>Thrifty middle-class citizens and savers saw their lifetime assets wiped out, permanently alienating them from the regime's legitimacy.</>,
                  <><b>Exam Focus:</b> Analyze the profound psychological and political legacies of economic devastation in creating fertile ground for extremist alternatives.</>
                ],
                narrationScript: "The economic crises during Crisis and Control did not just damage financial metrics—they completely destroyed the social fabric of the nation. Savers and the middle class saw their life savings annihilated, causing deep-seated psychological trauma that permanently destroyed their faith in the legitimacy of the republic.",
                visualPrompt: "A somber, desaturated portrait of a family in a modest, cold room, looking down at a table with empty bowls and worthless paper notes. Harsh side-lighting, capturing deep emotional loss and quiet despair.",
                teacherNote: "Discuss the psychological impact of economic ruin. How does the loss of financial security translate into hostility against democratic institutions?"
              }
              ],
          },
          {
            id: 2,
            title: "L2: The Machinery of Terror & Fall",
            duration: "45 min",
            objective:
              "Analyze the ideological justification of terror and its eventual collapse.",
            slides: [{
                id: 1,
                title: "The Great Terror",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/French_Revolution_1789_Declaration.jpg/800px-French_Revolution_1789_Declaration.jpg",
                points: [
                  <>
                    The brutal <i>Law of Suspects</i> (Sept 1793) allowed arrest
                    based on mere suspicion of being an "enemy of liberty."
                  </>,
                  <>
                    The extremity peaked with the <i>Law of 22 Prairial</i>{" "}
                    (June 1794), eliminating defense lawyers and mandating only
                    two verdicts: acquittal or{" "}
                    <a
                      href="#"
                      className="bg-black text-white px-2 py-0.5 font-black uppercase text-sm"
                    >
                      Death
                    </a>
                    .
                  </>,
                  <>
                    Around 16,000 were officially guillotined, though total
                    deaths from the Terror far exceeded 40,000 across France.
                  </>,
                ],
              },
              {
                id: 2,
                title: "Thermidorian Reaction",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Committee_of_Public_Safety.jpg/800px-Committee_of_Public_Safety.jpg",
                points: [
                  <>
                    Robespierre eliminated rivals on both the left (Hébertists)
                    and the right (Dantonists), terrifying the remaining
                    deputies.
                  </>,
                  <>
                    Fearing for their own lives, the Convention violently
                    overthrew and executed Robespierre on 9 Thermidor (July
                    1794).
                  </>,
                  <>
                    This{" "}
                    <a href="#" className="font-bold text-[#C44D32]">
                      Thermidorian Reaction
                    </a>{" "}
                    aggressively dismantled the apparatus of the Terror and
                    crushed the political power of the sans-culottes.
                  </>,
                ],
              },
              {
                id: 3,
                title: "Socio-Economic Aftershocks & Human Cost",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>The structural collapse during <span className="font-bold text-edexcel-dark">The Machinery of Terror & Fall</span> created widespread, severe devastation that completely rewrote the social order.</>,
                  <>Thrifty middle-class citizens and savers saw their lifetime assets wiped out, permanently alienating them from the regime's legitimacy.</>,
                  <><b>Exam Focus:</b> Analyze the profound psychological and political legacies of economic devastation in creating fertile ground for extremist alternatives.</>
                ],
                narrationScript: "The economic crises during The Machinery of Terror & Fall did not just damage financial metrics—they completely destroyed the social fabric of the nation. Savers and the middle class saw their life savings annihilated, causing deep-seated psychological trauma that permanently destroyed their faith in the legitimacy of the republic.",
                visualPrompt: "A somber, desaturated portrait of a family in a modest, cold room, looking down at a table with empty bowls and worthless paper notes. Harsh side-lighting, capturing deep emotional loss and quiet despair.",
                teacherNote: "Discuss the psychological impact of economic ruin. How does the loss of financial security translate into hostility against democratic institutions?"
              }
              ],
          },
        ],
      },
      {
        weekId: 6,
        title: "Week 6: Directory & Rise of Napoleon",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Flowchart: Constitution of Year III",
            description: (
              <>
                Draw a diagram illustrating the structure of the Directory
                (Council of 500, Council of Ancients, the 5 Directors). Annotate
                its inherent weaknesses that caused political instability.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Past Paper History Essay",
            description: (
              <>
                <b>
                  "The rise of Napoleon Bonaparte was due more to the weaknesses
                  of the Directory than to his own military abilities."
                </b>{" "}
                How far do you agree with this statement?
              </>
            ),
            link: "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-history-9489/past-papers/",
            linkText: "Cambridge Exams Portal",
          },
        ],
        periods: [
          {
            id: 1,
            title: "L1: The Directory Regime",
            duration: "45 min",
            objective:
              "Evaluate the conservative attempt to stabilize France after the Terror.",
            slides: [{
                id: 1,
                title: "Constitution of Year III",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Constitution_of_the_United_States.jpg/800px-Constitution_of_the_United_States.jpg",
                points: [
                  <>
                    Established a two-house legislature to strictly prevent
                    dictatorship: Council of 500 and Council of Ancients.
                  </>,
                  <>
                    Executive power was deliberately weakened and vested in a
                    five-man <b>Directory</b>.
                  </>,
                  <>
                    The franchise was heavily restricted exclusively to
                    propertied men, deeply alienating the poorer classes and
                    reversing democratic gains.
                  </>,
                ],
              },
              {
                id: 2,
                title: "Internal Threats",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>
                    Threatened from the Left:{" "}
                    <a href="#" className="underline">
                      Babeuf's Conspiracy of Equals (1796)
                    </a>{" "}
                    sought extreme communistic equality via a secret coup.
                  </>,
                  <>
                    Threatened from the Right: Vendean and Royalist uprisings
                    actively sought to restore the Bourbon monarchy (Vendémiaire
                    uprising).
                  </>,
                  <>
                    The Directory lacked public confidence and consistently
                    relied on electoral fraud and{" "}
                    <a
                      href="#"
                      className="bg-yellow-200 text-black px-1 font-bold"
                    >
                      military force
                    </a>{" "}
                    to illegally maintain power.
                  </>,
                ],
              },
              {
                id: 3,
                title: "Ideological Cleansing & Social Coercion",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>Mass campaigns during <span className="font-bold text-edexcel-dark">The Directory Regime</span> were carefully designed to systematically identify, terrorize, and eliminate political opponents.</>,
                  <>The state established absolute compliance through a shadow network of cadres and secret dossiers tracking every citizen's loyalty.</>,
                  <><b>Exam Focus:</b> Evaluate how the state successfully utilized public participation and shaming to make ordinary citizens complicit in terror.</>
                ],
                narrationScript: "To maintain absolute compliance, the state engineered massive, highly public campaigns of terror and shaming. By forcing ordinary citizens to participate in public accusations and struggle meetings, the regime successfully destroyed the social trust required to form any collective political resistance.",
                visualPrompt: "A dark, wood-paneled archive room filled with floor-to-ceiling rows of old brown paper dossiers. A single, harsh bare bulb hangs from the ceiling, casting long, sharp shadows. Claustrophobic, high tension.",
                teacherNote: "Analyze the psychology of public denunciation. How does forcing citizens to accuse their neighbors or colleagues prevent the formation of opposition groups?"
              }
              ],
          },
          {
            id: 2,
            title: "L2: The Coup of 18 Brumaire",
            duration: "45 min",
            objective:
              "Examine how military success paved the way for Napoleon's dictatorship.",
            slides: [{
                id: 1,
                title: "The Savior of the Republic",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Flag_of_the_United_States_%281776-1777%29.svg/800px-Flag_of_the_United_States_%281776-1777%29.svg.png",
                points: [
                  <>
                    Napoleon built a meteoric reputation via brilliant,
                    aggressive victories in the{" "}
                    <a href="#" className="font-bold text-[#C44D32]">
                      Italian Campaign (1796-97)
                    </a>{" "}
                    against Austria.
                  </>,
                  <>
                    The Egyptian Campaign, while ultimately a naval and military
                    disaster, was brilliantly spun via propaganda into a
                    romantic, exotic triumph.
                  </>,
                  <>
                    As the Directory's legitimacy evaporated totally, moderate
                    politicians like Sieyès desperately sought a popular 'sword'
                    to{" "}
                    <a
                      href="#"
                      className="underline decoration-2 font-semibold"
                    >
                      force structural change
                    </a>{" "}
                    and provide order.
                  </>,
                ],
              },
              {
                id: 2,
                title: "The End of the Revolution",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>
                    On November 9-10, 1799 (18-19 Brumaire), Napoleon violently
                    intimidated the opposing deputies using his grenadiers.
                  </>,
                  <>
                    The Directory was dissolved, replaced by a three-man{" "}
                    <a href="#" className="font-black text-[#1A1A1A]">
                      Consulate
                    </a>{" "}
                    with Napoleon holding supreme power as First Consul.
                  </>,
                  <>
                    He famously declared:{" "}
                    <a href="#" className="italic font-serif bg-gray-100 px-1">
                      "Citizens, the revolution is established upon the
                      principles which began it: it is ended."
                    </a>
                  </>,
                ],
                teacherNote:
                  "Debate topic: Did Napoleon save the revolution's principles (equality/property), or officially kill the democratic revolution itself?",
              },
              {
                id: 3,
                title: "Strategic Consolidation & Border Security",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>Military campaigns for <span className="font-bold text-edexcel-dark">The Coup of 18 Brumaire</span> served a dual purpose: securing geographic borders and enforcing political integration.</>,
                  <>The army functioned as a vast labor force for infrastructure development and a powerful tool for social propaganda.</>,
                  <><b>Exam Focus:</b> Examine how the regime successfully exploited external military threats to justify crushing internal political dissent.</>
                ],
                narrationScript: "The military operations surrounding The Coup of 18 Brumaire were crucial for both external security and domestic control. The army was utilized as a massive workforce to construct infrastructure and integrate remote borderlands, while serving as a powerful propaganda symbol of revolutionary discipline to deter any domestic opposition.",
                visualPrompt: "An epic, high-angle panoramic shot of a military column marching along a narrow, snow-dusted mountain trail. Cold, majestic lighting, capturing the raw scale and extreme difficulty of the terrain.",
                teacherNote: "Emphasize how external wars are historically utilized by regimes to foster national unity and brand internal political critics as traitors."
              }
              ],
          },
                ],
      },
      {
        weekId: 2,
        title: "Week 2: The Outbreak of Revolution (1789)",
        periods: [
          {
            id: 1,
            title: "L1: Popular Insurrection",
            duration: "45 min",
            objective: "Understand how the masses of Paris and the countryside forcibly intervened in high politics.",
            slides: [{
                id: 1,
                title: "The Fall of the Bastille",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Robespierre.jpeg/800px-Robespierre.jpeg",
                points: [
                  <>On July 14, 1789, Parisian mobs stormed the Bastille to seize gunpowder.</>,
                  <>The commander, Marquis de Launay, surrendered but was subsequently murdered and decapitated.</>,
                  <>It symbolized the physical destruction of royal despotism and terrified the King into submission.</>
                ],
                narrationScript: "On July fourteenth, the starving, terrified mobs of Paris attacked the Bastille, a towering medieval fortress and prison. They needed gunpowder to defend their city from royal troops. The violent, gruesome fall of this massive symbol of absolute tyranny sent an undeniable shockwave across Europe. The King had definitively lost physical control of his capital.",
                visualPrompt: "Massive scale cinematic shot of a furious, heavily armed Parisian mob laying siege to a towering, grim stone fortress. Gunsmoke heavily fills the air. Epic, historical violence."
              },
              {
                id: 2,
                title: "The Great Fear",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Prise_de_la_Bastille.jpg/800px-Prise_de_la_Bastille.jpg",
                points: [
                  <>Paranoia swept the French countryside in the summer of 1789.</>,
                  <>Rumors spread that nobles were hiring brigands to destroy peasant crops.</>,
                  <>Peasants preemptively armed themselves, violently attacking chateaux to burn feudal registers (terriers).</>
                ],
                narrationScript: "Paranoia is a potent fuel. That summer, a terrifying rumor swept the countryside: the nobles were hiring heavily armed bandits to burn peasant crops. In a preemptive panic known as the Great Fear, millions of peasants armed themselves. They attacked their lords' castles, deliberately hunting down and burning the ancient feudal ledgers that bound them to the land.",
                visualPrompt: "A chaotic night scene. Hundreds of desperate, angry peasants holding pitchforks and flaming torches surrounding a grand rural chateau. Massive bonfires of old parchment ledgers burn brightly. Hellish orange lighting."
              },
              {
                id: 3,
                title: "Tactics of Rebellion & State Counter-Measures",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>Popular insurrections during <span className="font-bold text-edexcel-dark">Popular Insurrection</span> relied on sudden mass mobilization but frequently suffered from fragmented leadership.</>,
                  <>The state responded with a calculated combination of absolute military force and strategic concessions to divide the opposition.</>,
                  <><b>Exam Focus:</b> Evaluate how the lack of coordination among different activist factions ultimately aided the state's efforts to suppress the movement.</>
                ],
                narrationScript: "Rebellions like those seen during Popular Insurrection were fueled by immense public grievances and rapid mass mobilization. However, without centralized coordination, they struggled against the highly organized military apparatus of the state. The government successfully combined violent suppression of radicals with minor concessions to pacify the moderate majority.",
                visualPrompt: "A gritty, smoky street scene at dusk. Silhouettes of desperate citizens standing on makeshift barricades holding flags, illuminated by the warm, dramatic glow of fires. Handheld camera style, high tension.",
                teacherNote: "Ask students to analyze why spontaneous grassroots movements often struggle to defeat organized state military forces without clear leadership."
              }
              ]
          },
          {
            id: 2,
            title: "L2: Dismantling the Old Order",
            duration: "45 min",
            objective: "Analyze the legal abolishment of feudalism and the scripting of human rights.",
            slides: [{
                id: 1,
                title: "The August Decrees",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>In an anxious late-night session on August 4th, liberal nobles proposed surrendering their privileges.</>,
                  <>In a wave of patriotic fervor, the Assembly legally abolished the entire feudal system.</>,
                  <>Venal offices, noble tax exemptions, and church tithes were systematically dismantled.</>
                ],
                narrationScript: "Faced with the terrifying anarchic violence of the Great Fear, the Assembly made a massive, desperate gamble. On the night of August fourth, in a bizarre atmosphere of patriotic weeping and hysteria, noble after noble stood up and surrendered their ancient, sacred privileges. In one single, breathtaking night, the entire feudal system of France was legally annihilated.",
                visualPrompt: "A grand assembly hall illuminated by candlelight. High-ranking nobles dramatically throwing massive aristocratic sashes and jeweled swords onto a bonfire in the center of the room. Euphoric, hysteric atmosphere."
              },
              {
                id: 2,
                title: "Declaration of the Rights of Man",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Robespierre.jpeg/800px-Robespierre.jpeg",
                points: [
                  <>Promulgated on August 26, 1789, it became the ideological foundation of the Revolution.</>,
                  <>It stated that 'men are born and remain free and equal in rights'.</>,
                  <>It enshrined deeply Enlightenment concepts: liberty, property, security, and resistance to oppression.</>
                ],
                narrationScript: "To replace the shattered Old Order, they needed a new ideological foundation. They drafted the Declaration of the Rights of Man and of the Citizen. Inspired by the American Revolution and the Enlightenment, it boldly declared that all men are born free and strictly equal in rights. But it contained a fatal contradiction: it promised absolute equality in a newly capitalist society marked by extreme poverty.",
                visualPrompt: "A majestic, glowing stone tablet engraved with elegant French text. Rays of divine enlightenment light break through clouds above, striking the stone. A towering, allegorical figure of Liberty stands guard. Epic, symbolic."
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">Dismantling the Old Order</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
                  <>Always analyze the perspective, reliability, and utility of contemporary sources in constructing your historical arguments.</>,
                  <>Synthesize multiple factors to present a balanced, sophisticated judgment that goes beyond simple historical narratives.</>
                ],
                narrationScript: "To master the Edexcel exam requirements, you must carefully dissect the complex interplay between long-term systemic factors and immediate historical catalysts. When evaluating sources, weigh their utility against their political provenance to build a highly sophisticated, top-scoring essay.",
                visualPrompt: "A split-screen composition. On the left, a beautifully bound historical document illuminated by warm library lighting. On the right, a structured, clear essay plan with highlighted annotations. Academic, clean.",
                teacherNote: "Walk students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
              }
              ]
          }
        ]
      }
    ]
  };
