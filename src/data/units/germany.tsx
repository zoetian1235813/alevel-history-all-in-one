import { ReactNode } from "react";

export const germanyData = {
    title: "Paper 1: Germany 1918–89",
    weeks: [
      {
        weekId: 1,
        title: "Week 1: Birth of the Weimar Republic (1918-19)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Concept Map: Birth of Weimar",
            description: (
              <>
                Create a visual mind map tracing the major agreements (Ebert-Groener, Stinnes-Legien) and constitutional elements that shaped the early Weimar Republic.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Past Paper Essay: The German Revolution",
            description: (
              <>
                <b>"The German Revolution of 1918-19 was a revolution that failed to realize its potential."</b> How far do you agree with this judgment?
              </>
            ),
            link: "https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-1/",
            linkText: "Edexcel A-Level Past Papers",
          }
        ],
        periods: [
          {
            id: 1,
            title: "L1: The November Revolution (1918)",
            duration: "45 min",
            objective: "Understand the collapse of the Kaiserreich and the creation of a fragile republic.",
            slides: [
              {
                id: 1,
                title: "Context: Autumn 1918",
                points: [
                  <>Germany faces <a href="https://en.wikipedia.org/wiki/Hundred_Days_Offensive" target="_blank" className="font-bold underline text-[#C44D32] hover:opacity-80 transition-opacity">imminent defeat</a> in WWI as military offenses completely collapse.</>,
                  <>The debilitating Allied blockade creates the <a href="https://en.wikipedia.org/wiki/Turnip_Winter" target="_blank" className="bg-yellow-200 text-black px-1 font-bold hover:bg-yellow-300 transition-colors">Turnip Winter</a>, breaking widespread civilian morale.</>,
                  <>General Ludendorff urgently pushes for a <a href="https://en.wikipedia.org/wiki/October_reforms_(Germany)" target="_blank" className="underline decoration-2 decoration-[#C44D32] hover:text-[#C44D32] transition-colors">constitutional monarchy</a> to shift blame to politicians.</>
                ],
                teacherNote: "Emphasize that the 'revolution from above' failed, leading to a grassroots revolution.",
                // Weimar Germany, starving civilians 1918 - the collapse of the Kaiserreich
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Bundesarchiv_Bild_183-R72520%2C_Kriegsgef%C3%A4ngenenfamilien.jpg/800px-Bundesarchiv_Bild_183-R72520%2C_Kriegsgef%C3%A4ngenenfamilien.jpg",
                narrationScript: "By autumn 1918, Germany was teetering on the edge of total collapse. The Allied blockade had starved the population during the infamous Turnip Winter. Facing imminent defeat, High Command generals like Ludendorff panicked. They desperately pushed to create a constitutional monarchy to shift the blame for the lost war from the military to civilian politicians—laying the seeds for a dangerous myth.",
                visualPrompt: "Black and white historical footage style. Somber, gritty tone. A desolate German street in winter 1918, civilians in worn clothes looking exhausted. Transition to a dark, smoky military map room where shadows of generals point anxiously at a collapsing front line. Cinematic lighting, dramatic shadows."
              },
              {
                id: 2,
                title: "The Kiel Mutiny & Spread of Revolution",
                points: [
                  <>Nov 1918: Sailors at Kiel deliberately <a href="https://en.wikipedia.org/wiki/Kiel_mutiny" target="_blank" className="font-bold underline text-[#C44D32] hover:opacity-80 transition-opacity">refuse to sail</a> in a suicidal final attack against the British navy.</>,
                  <>The mutiny rapidly spreads across Germany; <a href="https://en.wikipedia.org/wiki/Workers%27_and_Soldiers%27_Councils_(Germany)" target="_blank" className="bg-gray-200 text-black px-1 font-black hover:bg-gray-300 transition-colors">workers' and soldiers' councils</a> (Soviets) are set up.</>,
                  <>Bavaria unexpectedly declares itself a <a href="https://en.wikipedia.org/wiki/People%27s_State_of_Bavaria" target="_blank" className="text-[#C44D32] font-bold underline hover:opacity-80 transition-opacity">socialist republic</a> under Kurt Eisner.</>
                ],
                teacherNote: "Ask students to compare these 'Left-wing' councils to the Russian Revolution. Did Germany almost go Communist?",
                // Kiel Mutiny 1918 - sailors raise red flags on battleship
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Bundesarchiv_Bild_183-R72520%2C_Matrosen_w%C3%A4hrend_der_Novemberrevolution.jpg/800px-Bundesarchiv_Bild_183-R72520%2C_Matrosen_w%C3%A4hrend_der_Novemberrevolution.jpg",
                narrationScript: "In November 1918, the spark of revolution caught fire in Kiel. Sailors, ordered to sail on a suicidal final clash with the British fleet, flatly refused. The mutiny erupted into a massive national rebellion. Within days, workers' and soldiers' councils seized municipal control across Germany, and Bavaria declared itself a socialist republic.",
                visualPrompt: "Gritty, handheld cinematic camera moving through a crowd of rebellious sailors on naval battleships. High-contrast black and white photography. Angry gestures, waving red flags, and intense historical atmosphere."
              },
              {
                id: 3,
                title: "Abdication & Proclamation",
                points: [
                  <><b>9 Nov 1918:</b> Kaiser Wilhelm II abdicates and <a href="https://en.wikipedia.org/wiki/Wilhelm_II,_German_Emperor#Abdication_and_flight" target="_blank" className="underline decoration-2 text-[#C44D32] hover:opacity-80 transition-opacity">flees to Holland</a>.</>,
                  <>Philipp Scheidemann (SPD) hastily proclaims a Republic from the Reichstag balcony to <a href="https://en.wikipedia.org/wiki/Proclamation_of_the_Republic_in_Germany" target="_blank" className="font-bold bg-yellow-200 text-black px-1 hover:bg-yellow-300 transition-colors">pre-empt communists</a>.</>,
                  <>Friedrich Ebert (SPD) forms a <a href="https://en.wikipedia.org/wiki/Council_of_the_People%27s_Deputies" target="_blank" className="font-black underline decoration-2 hover:text-[#C44D32] transition-colors">provisional government</a> as the first Chancellor.</>
                ],
                teacherNote: "Discuss the hesitation of the SPD. They didn't want a full revolution, but were forced by the radicals.",
                // Reichstag building Berlin where Scheidemann proclaimed the Republic, 1918
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Bundesarchiv_Bild_146-1984-049-19%2C_Berlin%2C_Ausrufung_der_Republik.jpg/800px-Bundesarchiv_Bild_146-1984-049-19%2C_Berlin%2C_Ausrufung_der_Republik.jpg",
                narrationScript: "On November 9th, 1918, the Kaiserreich dissolved. Kaiser Wilhelm the Second abdicated and fled to exile. Fearing a Bolshevik takeover, Social Democrat Philipp Scheidemann rushed to the Reichstag balcony and proclaimed a new German Republic. Moderate leader Friedrich Ebert assumed control of a highly volatile provisional government.",
                visualPrompt: "Low-angle shot looking up at a grand, stone neoclassical building balcony. A passionate orator gestures wildly to a massive, blurry crowd below. Moody overcast sky, dramatic lighting emphasizing the architectural weight."
              }
            ]
          },
          {
            id: 2,
            title: "L2: The Ebert-Groener Pact",
            duration: "45 min",
            objective: "Analyze how the new republic survived its first weeks by aligning with conservative elites.",
            slides: [
              {
                id: 1,
                title: "The Threat from the Left",
                points: [
                  <>The USPD and Spartacists demand a <a href="https://en.wikipedia.org/wiki/Spartacist_uprising" target="_blank" className="font-bold text-[#C44D32] inline-block hover:-translate-y-[1px] transition-transform underline">radical socialist revolution</a> modeled on Russia.</>,
                  <>Ebert is deeply afraid of a <a href="https://en.wikipedia.org/wiki/October_Revolution" target="_blank" className="underline decoration-2 decoration-[#C44D32] font-semibold hover:opacity-80 transition-opacity">Bolshevik-style takeover</a> destroying Germany.</>,
                  <>The moderate SPD desperately needs <a href="https://www.youtube.com/watch?v=0hX0C2TjOPE" target="_blank" className="bg-yellow-200 text-black px-1 font-bold hover:bg-yellow-300 transition-colors">military backing</a> to maintain law and order.</>
                ],
                // Spartacist street fighters, Berlin 1919
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Bundesarchiv_Bild_102-00364A%2C_Berlin%2C_Barrikaden_am_Kottbusser_Tor.jpg/800px-Bundesarchiv_Bild_102-00364A%2C_Berlin%2C_Barrikaden_am_Kottbusser_Tor.jpg",
                narrationScript: "The birth of the Republic did not bring peace. Radicals on the far left, known as the Spartacists, demanded a full socialist transformation. Terrified of a Bolshevik-style terror, Ebert sought support. But the police were powerless; the moderate government desperately needed the backing of the regular military to restore basic law and order.",
                visualPrompt: "A chaotic street scene in Berlin. Barricades made of overturned carriages and wooden crates. Angry political leaflets flying through the air. Desaturated colors with stark red accents on banners."
              },
              {
                id: 2,
                title: "The Pact (10 Nov 1918)",
                points: [
                  <>General Wilhelm Groener secretly <a href="https://en.wikipedia.org/wiki/Ebert%E2%80%93Groener_pact" target="_blank" className="underline decoration-2 hover:text-[#C44D32] transition-colors">telephones Ebert</a> to offer a deal.</>,
                  <>The Army promises to support the Republic and violently <a href="https://en.wikipedia.org/wiki/Freikorps" target="_blank" className="font-bold text-[#C44D32] underline hover:opacity-80 transition-opacity">put down left-wing revolts</a>.</>,
                  <>In return, Ebert promises <a href="https://en.wikipedia.org/wiki/Reichswehr" target="_blank" className="bg-gray-200 text-black px-1 font-bold hover:bg-gray-300 transition-colors">not to reform the army leadership</a> or democratize the military.</>
                ],
                teacherNote: "Crucial moment! The Republic is saved, but its fierce enemies (the old aristocratic generals) are left in power.",
                // Friedrich Ebert, first President of the Weimar Republic
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Friedrich_Ebert.jpg/800px-Friedrich_Ebert.jpg",
                narrationScript: "On November tenth, a secret telephone rang. General Groener offered Ebert a fatal compromise: the German Army would support the new government against left-wing revolution. In return, Ebert agreed to preserve the aristocratic army's absolute autonomy and leadership. The Republic bought immediate survival at the cost of its long-term democratic integrity.",
                visualPrompt: "Close-up of a vintage black rotary telephone sitting on a cluttered wooden desk in a dimly lit office. Rays of cold light peak through horizontal blinds. A hand reaching to lift the receiver. Slow dramatic camera push-in."
              },
              {
                id: 3,
                title: "Stinnes-Legien Agreement",
                points: [
                  <>Trade unions (Carl Legien) and industrialists (Hugo Stinnes) unexpectedly make a <a href="https://en.wikipedia.org/wiki/Stinnes-Legien_Agreement" target="_blank" className="font-bold text-[#C44D32] underline hover:opacity-80 transition-opacity">historic compromise</a>.</>,
                  <>Unions formally agree to <a href="https://www.youtube.com/watch?v=Jm3NnsEDp3M" target="_blank" className="underline decoration-2 font-semibold hover:text-[#C44D32] transition-colors">respect private ownership</a> and avoid factory seizures.</>,
                  <>Industrialists grant an <a href="https://en.wikipedia.org/wiki/Eight-hour_day#Germany" target="_blank" className="bg-yellow-200 text-black px-1 font-bold hover:bg-yellow-300 transition-colors">8-hour workday</a> and officially recognize labor unions.</>
                ],
                // Hugo Stinnes, the German industrialist who signed the labour agreement
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Hugo_Stinnes_1870-1924.jpg/800px-Hugo_Stinnes_1870-1924.jpg",
                narrationScript: "To stabilize the economy, a second compromise was struck. Industrialists led by Hugo Stinnes and trade unions led by Carl Legien signed a historic agreement. Capitalists officially recognized trade unions and accepted an eight-hour workday. In return, unions promised to respect private property, neutralizing the threat of revolutionary factory occupations.",
                visualPrompt: "A smoke-filled board room. Industrial barons in formal suits shaking hands across a polished mahogany table with union representatives. Heavy smoke curls around warm hanging lamps, capturing a gritty industrial feel."
              }
            ]
          },
          {
            id: 3,
            title: "L3: The Weimar Constitution",
            duration: "45 min",
            objective: "Evaluate the democratic strengths and structural weaknesses of the new constitution.",
            slides: [
              {
                id: 1,
                title: "A Democratic Framework",
                points: [
                  <>The new republic adopts <a href="https://en.wikipedia.org/wiki/Weimar_Constitution" target="_blank" className="font-bold text-[#C44D32] underline hover:opacity-80 transition-opacity">universal suffrage</a> for all men and women over 20.</>,
                  <>A comprehensive <a href="https://en.wikipedia.org/wiki/Weimar_Constitution#Fundamental_Rights_and_Duties_of_Germans" target="_blank" className="underline decoration-2 font-semibold hover:text-[#C44D32] transition-colors">Bill of Rights</a> guarantees freedom of speech, religion, and assembly.</>,
                  <>The President is elected directly by the public every <a href="https://en.wikipedia.org/wiki/President_of_Germany_(1919%E2%80%931945)" target="_blank" className="bg-yellow-200 text-black px-1 font-bold hover:bg-yellow-300 transition-colors">7 years</a>.</>
                ],
                // The Weimar National Assembly in session, Weimar 1919
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Bundesarchiv_Bild_183-R09876%2C_Weimar%2C_Nationalversammlung%2C_Tagungsraum.jpg/800px-Bundesarchiv_Bild_183-R09876%2C_Weimar%2C_Nationalversammlung%2C_Tagungsraum.jpg",
                narrationScript: "Drafted in the quiet town of Weimar to escape the chaos of Berlin, the new constitution was a masterclass in progressive democracy. It granted universal voting rights for all men and women over twenty, created a highly progressive Bill of Rights, and designed a powerful directly elected presidency to provide national stability.",
                visualPrompt: "Close-up of a beautifully bound, official historic document under warm library lighting. The ornate German header 'Die Verfassung des Deutschen Reichs' is highlighted. Cinematic macro-focus."
              },
              {
                id: 2,
                title: "Proportional Representation (PR)",
                points: [
                  <>Votes are proportionally translated into seats, making the system <a href="https://www.youtube.com/watch?v=8XFE0Z2wNEM" target="_blank" className="font-bold text-[#C44D32] underline hover:opacity-80 transition-opacity">highly democratic</a>.</>,
                  <>However, this predictably leads to severe <a href="https://en.wikipedia.org/wiki/Weimar_political_parties" target="_blank" className="underline decoration-2 decoration-[#C44D32] font-semibold hover:opacity-80 transition-opacity">political fragmentation</a>.</>,
                  <>Resulted in <a href="https://en.wikipedia.org/wiki/Weimar_Republic#Years_of_crisis_(1919%E2%80%931923)" target="_blank" className="bg-gray-200 text-black px-1 font-bold hover:bg-gray-300 transition-colors">weak coalition governments</a> causing frequent parliamentary collapses.</>
                ],
                teacherNote: "Show a pie chart of the 1920 Reichstag election. Ask: How hard is it to pass laws with 10 parties?",
                // Reichstag election results board, Weimar Republic political fragmentation
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Bundesarchiv_Bild_102-11004%2C_Berlin%2C_Sitzung_des_Reichstages.jpg/800px-Bundesarchiv_Bild_102-11004%2C_Berlin%2C_Sitzung_des_Reichstages.jpg",
                narrationScript: "To ensure absolute democratic representation, the framers implemented Proportional Representation. Every vote counted towards seats in the Reichstag. However, this system allowed tiny extremist parties to gain foothold, leading to severe political fragmentation and weak, unstable coalition governments that fell constantly.",
                visualPrompt: "A stylized graphic showing a large parliamentary seating layout fracturing into dozens of tiny, colorful segments. Overlaid with shadows of arguing political figures, indicating the gridlock of coalition building."
              },
              {
                id: 3,
                title: "Article 48",
                points: [
                  <>Gave the President immense emergency powers to <a href="https://en.wikipedia.org/wiki/Article_48_(Weimar_Constitution)" target="_blank" className="underline decoration-2 hover:text-[#C44D32] transition-colors">rule by decree</a> without the Reichstag.</>,
                  <>Originally intended strictly to <a href="https://www.youtube.com/watch?v=Fj2VbNlP1-A" target="_blank" className="font-bold text-[#C44D32] underline hover:opacity-80 transition-opacity">defend democracy</a> during a state of crisis.</>,
                  <>Ultimately abused by Hindenburg to fatally <a href="https://en.wikipedia.org/wiki/Paul_von_Hindenburg" target="_blank" className="bg-yellow-200 text-black px-1 font-bold hover:bg-yellow-300 transition-colors">undermine democracy</a> and appoint Hitler.</>
                ],
                // Paul von Hindenburg portrait - the president who abused Article 48
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Paul_von_Hindenburg.jpg/800px-Paul_von_Hindenburg.jpg",
                narrationScript: "The ultimate double-edged sword of the constitution was Article 48. It granted the President the authority to bypass the Reichstag and rule by decree during emergency crises. Designed as a shield to protect the democracy, it would eventually be transformed into the very sword that cut the Republic down.",
                visualPrompt: "High-contrast, dramatic portrait silhouette of General Paul von Hindenburg against a massive, dark national seal. Shadowy, authoritarian aesthetic, highlighting the immense presidential powers."
              }
            ]
          },
          {
            id: 4,
            title: "L4: The Treaty of Versailles",
            duration: "45 min",
            objective: "Examine the terms of the treaty and the psychological impact of the 'Diktat'.",
            slides: [{
                id: 1,
                title: "The 'Diktat'",
                points: [
                  <>Germany was completely excluded from negotiations; terms were <a href="https://en.wikipedia.org/wiki/Treaty_of_Versailles" target="_blank" className="font-black text-[#C44D32] underline hover:opacity-80 transition-opacity">dictated</a>.</>,
                  <>Formally signed on 28 June 1919 in the extravagant <a href="https://en.wikipedia.org/wiki/Hall_of_Mirrors" target="_blank" className="underline decoration-2 font-semibold hover:text-[#C44D32] transition-colors">Hall of Mirrors</a> at Versailles.</>,
                  <>Weimar politicians signed it only under the intense <a href="https://www.youtube.com/watch?v=vrYhLNQMRro" target="_blank" className="bg-yellow-200 text-black px-1 font-bold hover:bg-yellow-300 transition-colors">threat of Allied military invasion</a>.</>
                ],
                // The Hall of Mirrors, Versailles, where the treaty was signed - this IS appropriate here
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Hall_of_Mirrors%2C_Versailles.jpg/800px-Hall_of_Mirrors%2C_Versailles.jpg",
                narrationScript: "In June 1919, the peace terms were delivered. Excluded from negotiations, Germans labeled the treaty a Diktat—a dictated peace. Representing a humiliating forced surrender, moderate Weimar politicians signed only under direct threat of allied military invasion, forever binding the new democracy with national disgrace.",
                visualPrompt: "Grand, wide cinematic shot of the brilliant, gold-covered Hall of Mirrors at Versailles. Shadowy, long figures of diplomats sitting in high-backed chairs signing a tiny document. Brilliant but cold light reflections."
              },
              {
                id: 2,
                title: "Harsh Terms (BLAME)",
                points: [
                  <><b>Blame:</b> Article 231 (<a href="https://en.wikipedia.org/wiki/Article_231_of_the_Treaty_of_Versailles" target="_blank" className="text-[#C44D32] font-bold underline hover:opacity-80 transition-opacity">War Guilt Clause</a>) forced Germany to accept absolute blame.</>,
                  <><b>Land:</b> Lost <a href="https://en.wikipedia.org/wiki/Territorial_evolution_of_Germany" target="_blank" className="underline decoration-2 font-semibold hover:text-[#C44D32] transition-colors">13% of territory</a> (e.g., Alsace-Lorraine, Polish Corridor).</>,
                  <><b>Army:</b> Humiliatingly reduced to <a href="https://www.youtube.com/watch?v=0hX0C2TjOPE" target="_blank" className="bg-gray-200 text-black px-1 font-bold hover:bg-gray-300 transition-colors">100,000 men</a>, no air force, demilitarized Rhineland.</>,
                  <><b>Money:</b> Crushing reparations arbitrarily set at <a href="https://en.wikipedia.org/wiki/World_War_I_reparations" target="_blank" className="font-bold text-[#C44D32] underline hover:opacity-80 transition-opacity">£6.6 billion</a>.</>
                ],
                teacherNote: "Use the acronym BLAME to help students memorize.",
                // Map showing territories Germany lost under the Treaty of Versailles
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/German_losses_after_WWI.svg/800px-German_losses_after_WWI.svg",
                narrationScript: "The treaty was designed to cripple German power permanently. Through the War Guilt Clause, Germany accepted absolute blame for the war. They lost thirteen percent of their land, including vital industrial areas. Their proud military was slashed to a tiny police force of one hundred thousand men, and they were slapped with a crushing reparations bill of six point six billion pounds.",
                visualPrompt: "A dramatic visual metaphor: a colossal iron chain wrapping around a stylized, metallic map of Germany, slowly squeezing it and causing structural cracks. Desaturated, gritty industrial tones."
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Declaration_of_the_Rights_of_Man_and_of_the_Citizen_%28French%29.jpg/800px-Declaration_of_the_Rights_of_Man_and_of_the_Citizen_%28French%29.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">The Treaty of Versailles</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for The Treaty of Versailles was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ]
          },
          {
            id: 5,
            title: "L5: The Stab in the Back Myth",
            duration: "45 min",
            objective: "Understand 'Dolchstoßlegende' and the burden on the 'November Criminals'.",
            slides: [
              {
                id: 1,
                title: "Dolchstoßlegende",
                points: [
                  <>The military leadership falsely claimed the army was <a href="https://en.wikipedia.org/wiki/Stab-in-the-back_myth" target="_blank" className="bg-yellow-200 text-black px-1 font-bold hover:bg-yellow-300 transition-colors">undefeated in the field</a>.</>,
                  <>They aggressively blamed Jews, Socialists, and weak politicians for <a href="https://www.youtube.com/watch?v=x0xXQ1rS1yE" target="_blank" className="underline decoration-2 font-semibold text-[#C44D32] hover:opacity-80 transition-opacity">stabbing them in the back</a>.</>,
                  <>This became a devastating psychological narrative that permanently <a href="https://en.wikipedia.org/wiki/Weimar_Republic" target="_blank" className="font-bold underline text-[#C44D32] hover:opacity-80 transition-opacity">undermined Weimar's legitimacy</a>.</>
                ],
                // German Stab-in-the-Back myth propaganda poster
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Dolchsto%C3%9Ferkl%C3%A4rung.jpg/800px-Dolchsto%C3%9Ferkl%C3%A4rung.jpg",
                narrationScript: "To avoid historical responsibility, high command generals pioneered a toxic lie: the Dolchstoßlegende, or 'Stab in the Back' myth. They claimed the German Army was undefeated on the battlefields, but was actively betrayed from behind by a cowardly coalition of socialists, democrats, and Jews at home. This propaganda poisoned the roots of the new Republic.",
                visualPrompt: "High-contrast, dramatic shadow illustration. A soldier at the front line looking forward, while a shadowy figure in a suit sneaks up behind him holding a dagger. Aggressive red and black colors, revolutionary propaganda style."
              },
              {
                id: 2,
                title: "The 'November Criminals'",
                points: [
                  <>A hateful label for the democratic politicians who signed the <a href="https://en.wikipedia.org/wiki/November_Criminals" target="_blank" className="font-bold underline text-[#C44D32] hover:opacity-80 transition-opacity">armistice and Versailles treaty</a>.</>,
                  <>They became prime targets for right-wing nationalists and <a href="https://en.wikipedia.org/wiki/Organisation_Consul" target="_blank" className="underline decoration-2 font-semibold hover:text-[#C44D32] transition-colors">political assassinations</a>.</>,
                  <>It embedded a toxic assumption in the public mind: <a href="https://www.youtube.com/watch?v=1bE07qM8oVw" target="_blank" className="bg-gray-200 text-black px-1 font-bold hover:bg-gray-300 transition-colors">Democracy = Defeat and Humiliation</a>.</>
                ],
                // Walter Rathenau, Weimar foreign minister assassinated by Organisation Consul
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Walter_Rathenau.jpg/800px-Walter_Rathenau.jpg",
                narrationScript: "The democratic politicians who signed the armistice were branded 'November Criminals'. Right-wing groups aggressively targeted these leaders, orchestrating violent political campaigns and literal assassinations. This toxic myth deeply convinced millions of Germans that democracy was naturally synonymous with national defeat and humiliation.",
                visualPrompt: "A dark street in Weimar Germany. Rain falling. A lone newspaper blowing across wet cobblestones with a bold, dark headline showing a politician's photo crossed out in red ink. Ominous, cinematic realism."
              },
              {
                id: 3,
                title: "Exam Focus: Source Analysis",
                points: [
                  <><b>Prompt:</b> <i>"Evaluate the usefulness of Source A as evidence about the reasons for the German defeat in 1918." (10 marks)</i></>,
                  <><a href="https://www.youtube.com/watch?v=F3zWkO20r0A" target="_blank" className="underline decoration-2 hover:text-[#C44D32] transition-colors text-black"><b>Step 1: Provenance.</b></a> Who wrote it? When? Identify their core motive (shifting blame vs objective truth).</>,
                  <><a href="https://www.youtube.com/watch?v=F3zWkO20r0A" target="_blank" className="underline decoration-2 hover:text-[#C44D32] transition-colors text-black"><b>Step 2: Content.</b></a> What explicit reasons does the source give? Pick out 2-3 specific quotes.</>,
                  <><a href="https://www.youtube.com/watch?v=F3zWkO20r0A" target="_blank" className="underline decoration-2 hover:text-[#C44D32] transition-colors text-black"><b>Step 3: Contextual Knowledge.</b></a> Weigh the source against historical facts. Validate or dispute their claims using your own knowledge.</>
                ],
                teacherNote: "Walk students through writing a structured paragraph. Emphasize that 'usefulness' doesn't mean 'reliable'—an unreliable source is highly useful for showing exactly WHAT the Stab in the Back myth was.",
                // Exam writing and source analysis
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Quill_pen1.jpg/800px-Quill_pen1.jpg",
                narrationScript: "When analyzing historical sources on Weimar's birth, you must dissect the provenance. An unreliable right-wing poster arguing the Stab in the Back myth is highly useful—not because it tells the truth about the military collapse, but because it proves exactly how the toxic myth was sold to a receptive public.",
                visualPrompt: "A split screen showing a historical source document on the left and a structured essay draft on the right. Arrows connect key sentences in the source to evaluations of 'Provenance', 'Content', and 'Contextual Knowledge'."
              }
            ]
          }
        ]
      },
      {
        weekId: 2,
        title: "Week 2: Weimar Crises and Survival (1919–23)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Crises Comparison Chart",
            description: (
              <>
                Construct a table comparing the Spartacist Uprising and the Kapp Putsch on: leaders, objectives, methods of suppression, and political consequences.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Past Paper Essay: Weimar Survival",
            description: (
              <>
                <b>"To what extent was the survival of the Weimar Republic in the years 1919-23 primarily due to the weaknesses of its opponents?"</b> Write a full thesis and outline three body paragraphs.
              </>
            ),
            link: "https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-1/",
            linkText: "Edexcel A-Level Past Papers",
          }
        ],
        periods: [
          {
            id: 1,
            title: "L1: The Left-Wing Rebellion",
            duration: "45 min",
            objective: "Understand how the radical left attempted a revolutionary takeover and how it was crushed.",
            slides: [{
                id: 1,
                title: "The Spartacist Uprising (1919)",
                points: [
                  <>January 1919: The Spartacist League, led by <span className="font-bold text-edexcel-dark">Rosa Luxemburg and Karl Liebknecht</span>, launches an armed rebellion in Berlin.</>,
                  <>They occupy newspaper offices and call for a <span className="bg-yellow-200 text-black px-1 font-bold">proletarian revolution</span> to replace the moderate republic.</>,
                  <>Ebert orders the army and the <a href="https://en.wikipedia.org/wiki/Freikorps" target="_blank" className="font-bold underline text-[#C44D32]">Freikorps</a> (anti-communist paramilitary veterans) to brutally crush the uprising.</>
                ],
                teacherNote: "Discuss the deep division this created between the SPD and Communists, which later prevented them from uniting against Hitler.",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Bundesarchiv_Bild_102-00364A%2C_Berlin%2C_Barrikaden_am_Kottbusser_Tor.jpg/800px-Bundesarchiv_Bild_102-00364A%2C_Berlin%2C_Barrikaden_am_Kottbusser_Tor.jpg",
                narrationScript: "In January 1919, the radical left made its move. The Spartacist League, inspired by the Bolshevik success in Russia, launched an armed rebellion in Berlin. Ebert's moderate government fled the capital. To suppress the uprising, Ebert turned to the Freikorps—heavily armed, right-wing military veterans who despised communism. The revolt was crushed in a bloodbath, and both Karl Liebknecht and Rosa Luxemburg were brutally executed.",
                visualPrompt: "Cinematic, smoky street battle in Berlin. Freikorps soldiers firing rifles from behind sandbags. Cold winter lighting, high-contrast black and white atmosphere."
              },
              {
                id: 2,
                title: "The Bavarian Soviet Republic",
                points: [
                  <>Following Eisner's assassination, communists declare a <span className="underline decoration-2 text-edexcel-dark">Soviet Republic in Munich</span> (April 1919).</>,
                  <>It institutes radical reforms, but is met with immediate, crushing force by regular troops and the Freikorps.</>,
                  <>Over 1,000 communists are killed, triggering a massive <span className="bg-gray-200 text-black px-1 font-black">Right-wing backlash</span> in Bavaria.</>
                ],
                // Freikorps troops marching into Munich to crush the Bavarian Soviet, 1919
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Bundesarchiv_Bild_119-1488%2C_M%C3%BCnchen%2C_Freikorps.jpg/800px-Bundesarchiv_Bild_119-1488%2C_M%C3%BCnchen%2C_Freikorps.jpg",
                narrationScript: "The left-wing threat spread south. In April 1919, radicals declared Munich the capital of the Bavarian Soviet Republic. This communist enclave was short-lived. Regular military units and Freikorps volunteers swept into Munich. They crushed the red guards with overwhelming violence, turning Bavaria from a socialist stronghold into a hotbed of extreme right-wing, anti-democratic nationalism.",
                visualPrompt: "A stark political poster with bold red lettering. Transition to regular troops marching into a grand square in Munich under cold sun. Moody, historical perspective."
              },
              {
                id: 3,
                title: "Tactics of Rebellion & State Counter-Measures",
                // Exam writing and source analysis focus slide
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Quill_pen1.jpg/800px-Quill_pen1.jpg",
                points: [
                  <>Popular insurrections during <span className="font-bold text-edexcel-dark">The Left-Wing Rebellion</span> relied on sudden mass mobilization but frequently suffered from fragmented leadership.</>,
                  <>The state responded with a calculated combination of absolute military force and strategic concessions to divide the opposition.</>,
                  <><b>Exam Focus:</b> Evaluate how the lack of coordination among different activist factions ultimately aided the state's efforts to suppress the movement.</>
                ],
                narrationScript: "Rebellions like those seen during The Left-Wing Rebellion were fueled by immense public grievances and rapid mass mobilization. However, without centralized coordination, they struggled against the highly organized military apparatus of the state. The government successfully combined violent suppression of radicals with minor concessions to pacify the moderate majority.",
                visualPrompt: "A gritty, smoky street scene at dusk. Silhouettes of desperate citizens standing on makeshift barricades holding flags, illuminated by the warm, dramatic glow of fires. Handheld camera style, high tension.",
                teacherNote: "Ask students to analyze why spontaneous grassroots movements often struggle to defeat organized state military forces without clear leadership."
              }
              ]
          },
          {
            id: 2,
            title: "L2: Right-Wing Putsch & Violence",
            duration: "45 min",
            objective: "Analyze the right-wing threats to Weimar and the role of the military in political survival.",
            slides: [{
                id: 1,
                title: "The Kapp Putsch (1920)",
                points: [
                  <>When the government attempts to disband the Freikorps, units led by Erhardt march on Berlin to set up a <span className="font-bold text-[#C44D32]">military dictatorship</span>.</>,
                  <>The regular army (Reichswehr) famously refuses Ebert's order to fire, declaring: <span className="font-serif italic font-bold">"Reichswehr does not fire upon Reichswehr"</span>.</>,
                  <>Saved by the working class: Ebert flees and calls a massive <a href="https://en.wikipedia.org/wiki/Kapp_Putsch" target="_blank" className="font-black underline text-[#C44D32]">General Strike</a>, paralyzing Berlin and forcing Kapp to flee.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Bundesarchiv_Bild_102-01004A%2C_Inflation%2C_Geld_transport.jpg/800px-Bundesarchiv_Bild_102-01004A%2C_Inflation%2C_Geld_transport.jpg",
                narrationScript: "In March 1920, the threat came from the right. Forced to disband Freikorps units under the Versailles terms, the government faced a mutiny. General von Lüttwitz and politician Wolfgang Kapp marched on Berlin. When Ebert ordered the regular army to defend the capital, they refused, showing the military's selective loyalty. The Republic was saved not by its army, but by its people—a massive general strike paralyzed Berlin's water, electricity, and transport, forcing the putschists to collapse within days.",
                visualPrompt: "Quiet, desolate Berlin streets. Overturned trams and closed factories. Cold mist hanging in the air. A lone, closed bank door symbolizing the total economic freeze of the general strike."
              },
              {
                id: 2,
                title: "Organization Consul",
                points: [
                  <>A ultra-nationalist terrorist group, <span className="underline decoration-2 text-edexcel-dark">Organization Consul</span>, launches an assassination campaign.</>,
                  <>They murder prominent Weimar politicians: Matthias Erzberger (signed armistice) and <span className="font-bold text-edexcel-dark">Walter Rathenau</span> (Foreign Minister).</>,
                  <>Judicial bias: Left-wing rebels are executed, while right-wing assassins receive <span className="bg-yellow-200 text-black px-1 font-bold">incredibly lenient sentences</span> from conservative judges.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                narrationScript: "Blocked from seizing power directly, right-wing extremists turned to terror. A secret death squad called Organization Consul assassinated over three hundred and fifty political figures, including Matthias Erzberger, who signed the armistice, and Walther Rathenau, the Jewish Foreign Minister. Shockingly, the Weimar judiciary protected these right-wing killers, handing down lenient sentences while executing left-wing rebels, exposing a deeply compromised legal system.",
                visualPrompt: "A rainy street corner at night. The headlights of an old vintage car shining through the wet fog, casting long, sharp shadows of two figures in trench coats waiting in the dark. Ominous, cinematic film noir style."
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Declaration_of_the_Rights_of_Man_and_of_the_Citizen_%28French%29.jpg/800px-Declaration_of_the_Rights_of_Man_and_of_the_Citizen_%28French%29.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">Right-Wing Putsch & Violence</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for Right-Wing Putsch & Violence was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ]
          },
          {
            id: 3,
            title: "L3: The Ruhr Occupation (1923)",
            duration: "45 min",
            objective: "Examine the international and economic impact of the French invasion of the Ruhr.",
            slides: [{
                id: 1,
                title: "The French Invasion",
                points: [
                  <>January 1923: Germany defaults on coal and timber reparations shipments to <span className="font-bold text-edexcel-dark">France</span>.</>,
                  <>French Premier Poincaré orders 60,000 French and Belgian troops to <a href="https://en.wikipedia.org/wiki/Occupation_of_the_Ruhr" target="_blank" className="underline decoration-2 text-[#C44D32]">occupy the Ruhr valley</a> to seize resources by force.</>,
                  <>The Ruhr is the industrial heartland of Germany; its loss immediately <span className="bg-yellow-200 text-black px-1 font-bold">paralyzes the national economy</span>.</>
                ],
                // French troops occupying the Ruhr, 1923
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Bundesarchiv_Bild_183-L08065%2C_Ruhrgebiet%2C_Franz%C3%B6sische_Besatzungstruppen.jpg/800px-Bundesarchiv_Bild_183-L08065%2C_Ruhrgebiet%2C_Franz%C3%B6sische_Besatzungstruppen.jpg",
                narrationScript: "By late 1922, the German economy was struggling, and payments fell behind. Citing a default on timber and coal deliveries, French Premier Poincaré ordered troops into the Ruhr valley, Germany's industrial heart. The occupation was brutal; French troops took control of mines, railways, and factories, attempting to extract reparations by direct physical force, plunging Germany into a national emergency.",
                visualPrompt: "A imposing, dark industrial steel mill. French soldiers in blue uniforms standing guard with bayonets at the massive gates, while exhausted German miners look on with quiet fury. High-contrast industrial realism."
              },
              {
                id: 2,
                title: "Passive Resistance & Sabotage",
                points: [
                  <>The Weimar government calls for a campaign of <span className="font-bold text-edexcel-dark">Passive Resistance</span>: workers refuse to work for the occupiers.</>,
                  <>To sustain the striking workers, the government promises to <span className="underline decoration-2 text-edexcel-dark">continue paying their wages</span> despite zero tax revenue.</>,
                  <>Nationalist saboteurs secretly blow up rail lines and bridges; French troops retaliate with <span className="bg-gray-200 text-black px-1 font-black">brutal arrests and executions</span>.</>
                ],
                // German passive resistance: workers on strike during Ruhr occupation
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Bundesarchiv_Bild_102-00282%2C_Ruhrgebiet%2C_Streikende_Arbeiter.jpg/800px-Bundesarchiv_Bild_102-00282%2C_Ruhrgebiet%2C_Streikende_Arbeiter.jpg",
                narrationScript: "Germany could not fight back militarily. Instead, the government declared passive resistance. Ruhr workers went on strike, refusing to operate mines for the French. To support them, the government printed money to pay their wages, while nationalists engaged in active sabotage. The French responded with iron fist tactics—expelling over a hundred thousand citizens and executing saboteurs like Albert Schlageter.",
                visualPrompt: "A dramatic night scene of a railway bridge explosion. Sparks and black smoke billow into the sky. Silhouetted figures running into the dark. High contrast, warm fiery orange vs cold blue night sky."
              },
              {
                id: 3,
                title: "Strategic Consolidation & Border Security",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>Military campaigns for <span className="font-bold text-edexcel-dark">The Ruhr Occupation (1923)</span> served a dual purpose: securing geographic borders and enforcing political integration.</>,
                  <>The army functioned as a vast labor force for infrastructure development and a powerful tool for social propaganda.</>,
                  <><b>Exam Focus:</b> Examine how the regime successfully exploited external military threats to justify crushing internal political dissent.</>
                ],
                narrationScript: "The military operations surrounding The Ruhr Occupation (1923) were crucial for both external security and domestic control. The army was utilized as a massive workforce to construct infrastructure and integrate remote borderlands, while serving as a powerful propaganda symbol of revolutionary discipline to deter any domestic opposition.",
                visualPrompt: "An epic, high-angle panoramic shot of a military column marching along a narrow, snow-dusted mountain trail. Cold, majestic lighting, capturing the raw scale and extreme difficulty of the terrain.",
                teacherNote: "Emphasize how external wars are historically utilized by regimes to foster national unity and brand internal political critics as traitors."
              }
              ]
          },
          {
            id: 4,
            title: "L4: The Hyperinflation Catastrophe",
            duration: "45 min",
            objective: "Trace the mechanisms of hyperinflation and its profound social and political consequences.",
            slides: [{
                id: 1,
                title: "Printing Money to Collapse",
                points: [
                  <>With no tax revenue and massive strike payments, the Reichsbank prints <span className="underline decoration-2 text-edexcel-dark">trillions of paper marks</span>.</>,
                  <>The currency loses all value: a loaf of bread that cost 250 marks in Jan 1923 costs <span className="font-black text-[#C44D32]">200 billion marks</span> by November.</>,
                  <>The economy breaks down into a primitive <span className="bg-yellow-200 text-black px-1 font-bold">barter system</span>; money is literally burned for heat.</>
                ],
                // German hyperinflation - wheelbarrow of money to buy bread, 1923
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Bundesarchiv_Bild_102-01004A%2C_Inflation%2C_Geld_transport.jpg/800px-Bundesarchiv_Bild_102-01004A%2C_Inflation%2C_Geld_transport.jpg",
                narrationScript: "To fund passive resistance without tax revenue, the Weimar government made a catastrophic choice. They printed paper money continuously. This triggered hyperinflation. The German Mark lost all value. Prices doubled every few hours. Workers had to be paid twice a day, rushing to spend their cash before it became worthless paper. Children played with stacks of money like building blocks, and families burned banknotes to stay warm.",
                visualPrompt: "A close-up of a child sitting on the floor of a modest home, building a large toy tower out of thick, banded bundles of million-mark notes. Warm, homey but tragic lighting. Focus on the worthless cash."
              },
              {
                id: 2,
                title: "Winners and Losers of 1923",
                points: [
                  <><b>Losers:</b> The middle class, pensioners, and savers are completely ruined as their <span className="underline decoration-2 text-[#C44D32]">life savings become worthless</span>.</>,
                  <><b>Winners:</b> Industrialists (like Hugo Stinnes) who bought up businesses on cheap debt, and people with <span className="font-bold text-edexcel-dark">heavy mortgages</span> which were paid off instantly.</>,
                  <>The psychological scar: The middle class permanently loses faith in the <span className="bg-gray-200 text-black px-1 font-bold">legitimacy of the Republic</span>.</>
                ],
                // German women knitting banknotes in hyperinflation, 1923
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Bundesarchiv_Bild_102-00193%2C_Berlin%2C_Not_der_Zeit%2C_Mittagessen.jpg/800px-Bundesarchiv_Bild_102-00193%2C_Berlin%2C_Not_der_Zeit%2C_Mittagessen.jpg",
                narrationScript: "Hyperinflation rewrote the social order. It created bizarre winners and losers. Anyone with heavy debts or mortgages wiped them out with a single worthless coin. Industrialists like Hugo Stinnes bought up entire corporate empires using cheap loans. But for the middle class, the thrifty savers, and pensioners, it was a complete catastrophe. Their life savings were annihilated overnight, leaving a deep psychological trauma that alienated them from the Republic forever.",
                visualPrompt: "A proud, elderly couple dressed in worn, respectable clothing, looking down at a small table covered in massive piles of worthless paper currency. The woman is crying silently. Stark, side-lit portrait, high emotional weight."
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Declaration_of_Independence_%281819%29_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29_by_John_Trumbull.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">The Hyperinflation Catastrophe</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for The Hyperinflation Catastrophe was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ]
          },
          {
            id: 5,
            title: "L5: The Munich Putsch (1923)",
            duration: "45 min",
            objective: "Analyze Hitler's attempt to seize power in Munich and its ultimate consequences for the Nazi party.",
            slides: [{
                id: 1,
                title: "Hitler's March on Munich",
                points: [
                  <>November 1923: Seeking to exploit the hyperinflation crisis, Hitler and the SA storm a <span className="font-bold text-edexcel-dark">Munich beer hall</span>.</>,
                  <>He holds Bavarian leaders Kahr, Lossow, and Seisser at gunpoint, demanding they join his <span className="bg-yellow-200 text-black px-1 font-bold">march on Berlin</span>.</>,
                  <>Bavarian leaders quickly betray him once released; the next day, Hitler's armed march is <span className="font-black text-[#C44D32]">crushed by Munich police</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Bundesarchiv_Bild_102-00068%2C_Berlin%2C_Hitler_bei_SA-Kundgebung.jpg/800px-Bundesarchiv_Bild_102-00068%2C_Berlin%2C_Hitler_bei_SA-Kundgebung.jpg",
                narrationScript: "In November 1923, at the absolute height of the economic collapse, Adolf Hitler attempted to copy Mussolini's March on Rome. He stormed a crowded Munich beer hall with armed stormtroopers, holding Bavarian leaders at gunpoint and forcing them to support a national revolution. But the next day, the Bavarian leaders betrayed him. When Hitler led two thousand armed Nazis through Munich, the police opened fire, crushing the coup in minutes.",
                visualPrompt: "A smoky, crowded beer hall interior. High ceilings, wooden rafters. An energetic, intense man in a trench coat stands on a wooden chair, raising a pistol toward the ceiling. Chaotic stormtroopers with swastika armbands in the background."
              },
              {
                id: 2,
                title: "Failure & Aftermath",
                points: [
                  <>Hitler is arrested and tried for <span className="underline decoration-2 text-edexcel-dark">High Treason</span>, but uses the courtroom as a brilliant national propaganda stage.</>,
                  <>He receives the minimum sentence of 5 years, serving only <span className="font-bold text-edexcel-dark">9 comfortable months</span> at Landsberg Prison, where he writes <i>Mein Kampf</i>.</>,
                  <>The crucial lesson: Hitler abandons violent revolution, committing to a <span className="bg-gray-200 text-black px-1 font-black">strictly legal path to power</span> through democratic elections.</>
                ],
                // Hitler at his trial for the Munich Putsch, turning it into a propaganda stage, 1924
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Bundesarchiv_Bild_102-00344A%2C_M%C3%BCnchen%2C_Hitler-Putsch%2C_M%C3%A4nner.jpg/800px-Bundesarchiv_Bild_102-00344A%2C_M%C3%BCnchen%2C_Hitler-Putsch%2C_M%C3%A4nner.jpg",
                narrationScript: "The Munich Putsch was a military failure but a massive political triumph for Hitler. At his trial, sympathetic judges allowed him to deliver hours of nationalistic speeches, transforming him into a national hero. He received a lenient sentence at Landsberg Prison, where he wrote Mein Kampf. Here, he made a crucial decision: the Nazis would never try to overthrow the state by force again. Instead, they would hold their noses and enter the Reichstag, using democratic elections to destroy democracy from within.",
                visualPrompt: "A sunlit, comfortable prison cell with bookshelves and a large window. A man in lederhosen sits at a desk typing on a mechanical typewriter. A massive stack of paper on his desk. High contrast, reflective light."
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                // Exam focus slide
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Quill_pen1.jpg/800px-Quill_pen1.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">The Munich Putsch (1923)</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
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
      },
      {
        weekId: 3,
        title: "Week 3: The Golden Era of Weimar (1924–29)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Stresemann Policy Analysis",
            description: (
              <>
                Analyze Gustav Stresemann's reforms by listing three domestic economic measures and three foreign treaties, noting how they stabilized the Republic.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Past Paper Essay: The Weimar Golden Age",
            description: (
              <>
                <b>"How accurate is it to say that Germany experienced a period of political and economic stability in the years 1924-29?"</b> Write a detailed outline including counterarguments showing structural vulnerabilities.
              </>
            ),
            link: "https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-1/",
            linkText: "Edexcel A-Level Past Papers",
          }
        ],
        periods: [
          {
            id: 1,
            title: "L1: Economic Stabilization",
            duration: "45 min",
            objective: "Analyze how Stresemann stabilized the currency and rebuilt the economy with foreign loans.",
            slides: [{
                id: 1,
                title: "Gustav Stresemann & The Rentenmark",
                points: [
                  <>August 1923: <span className="font-bold text-edexcel-dark">Gustav Stresemann</span> becomes Chancellor, immediately calling off Passive Resistance in the Ruhr.</>,
                  <>He introduces the <span className="bg-yellow-200 text-black px-1 font-bold">Rentenmark</span>, a temporary currency backed not by gold but by German agricultural and industrial land.</>,
                  <>Under currency commissioner <span className="underline decoration-2 text-edexcel-dark">Hjalmar Schacht</span>, hyperinflation is successfully stopped within weeks.</>
                ],
                // Gustav Stresemann portrait - the statesman who stabilized Weimar
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Gustav_Stresemann.jpg/800px-Gustav_Stresemann.jpg",
                narrationScript: "In late 1923, Gustav Stresemann stepped forward as Germany's savior. Appointed Chancellor, he made the courageous, unpopular decision to end passive resistance in the Ruhr, stopping the ruinous strike payments. He then introduced a new currency: the Rentenmark. Backed by the mortgage value of all German land, this stable new mark—managed by financial genius Hjalmar Schacht—instantly restored public confidence and killed hyperinflation.",
                visualPrompt: "Close-up portrait of Gustav Stresemann, a bald, stout man with a stern, intelligent face, wearing a stiff wing collar and suit. Soft, focused classical portrait style."
              },
              {
                id: 2,
                title: "The Dawes Plan (1924)",
                points: [
                  <>Stresemann negotiates the <span className="font-bold text-edexcel-dark">Dawes Plan</span>, restructuring reparations payments to match Germany's capacity.</>,
                  <>Crucially, the USA provides <span className="underline decoration-2 text-[#C44D32]">800 million gold marks in loans</span> to kickstart the German economy.</>,
                  <>The French evacuate the Ruhr, but the German economy becomes dangerously <span className="bg-gray-200 text-black px-1 font-black">reliant on short-term American capital</span>.</>
                ],
                // The Dawes Plan - Charles Dawes with German and Allied representatives, 1924
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Dawes_plan.jpg/800px-Dawes_plan.jpg",
                narrationScript: "To rebuild, Germany needed international peace. In 1924, Stresemann negotiated the Dawes Plan. It lowered yearly reparations payments and secured a massive eight hundred million mark loan from American bankers. The capital sparked an industrial boom, funding new schools, factories, and housing. But it created a fragile pyramid—the German economy was now completely dependent on short-term American loans.",
                visualPrompt: "A dynamic graphic showing gold coins flowing from a bank in New York across a dark ocean to Germany, which then uses them to build modern factories, while paying reparations to France and Britain. Visualizing economic dependency."
              },
              {
                id: 3,
                title: "Economic Ideology vs. Pragmatic Reality",
                // German industrial growth under Weimar - factory workers
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Bundesarchiv_Bild_102-11004%2C_Stahlwerk.jpg/800px-Bundesarchiv_Bild_102-11004%2C_Stahlwerk.jpg",
                points: [
                  <>The state prioritized rapid, large-scale industrialization, extracting heavy resources from the agricultural sector to fund the urban areas.</>,
                  <>Catastrophic failures of ideologically driven plans continuously forced the leadership to implement pragmatic, market-based adjustments.</>,
                  <><b>Exam Focus:</b> Analyze the ongoing political tension between ideological purity ('Red') and professional technical expertise ('Expert').</>
                ],
                narrationScript: "The central economic challenge of this period was the constant battle between ideology and pragmatism. Highly ambitious, ideologically pure campaigns often resulted in immediate disaster, forcing the state to retreat and implement market incentives and expert management to restore basic production.",
                visualPrompt: "A bustling, sun-drenched industrial factory floor or agricultural collective. Towering machinery and workers in uniform operating equipment. High contrast, dynamic, optimistic progress aesthetic.",
                teacherNote: "Have students debate the 'Red vs. Expert' dilemma: can a modern economy function successfully when political loyalty is prioritized over professional competence?"
              }
              ]
          },
          {
            id: 2,
            title: "L2: Weimar Foreign Relations",
            duration: "45 min",
            objective: "Evaluate Stresemann's strategy of 'fulfillment' in restoring Germany's international status.",
            slides: [{
                id: 1,
                title: "The Locarno Treaty (1925)",
                points: [
                  <>Stresemann pursues a policy of <span className="font-bold text-edexcel-dark">Fulfillment</span>: cooperating with the Allies to secure peaceful revisions.</>,
                  <><b>Locarno Pact (1925):</b> Germany officially recognizes its western borders with <span className="underline decoration-2 text-edexcel-dark">France and Belgium</span>.</>,
                  <>In return, France promises never to invade the Ruhr again; Stresemann wins the <span className="bg-yellow-200 text-black px-1 font-bold">Nobel Peace Prize</span>.</>
                ],
                // Locarno Treaty signing, 1925 - Stresemann with Briand and Chamberlain
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Locarno_treaties.jpg/800px-Locarno_treaties.jpg",
                narrationScript: "Stresemann's masterstroke was the Locarno Treaty of 1925. By pursuing a policy of fulfillment—cooperating with the allies to prove Germany's goodwill—he signed a pact officially accepting Germany's western borders with France and Belgium. This brought immense relief. France agreed to withdraw its troops from the Rhineland and promised never to occupy German soil again, earning Stresemann the Nobel Peace Prize.",
                visualPrompt: "Warm, sunlit room in Switzerland. Diplomats from Germany, France, and Britain smiling and signing documents. The atmosphere is peaceful, relaxed, and highly hopeful. Cinematic lighting."
              },
              {
                id: 2,
                title: "League of Nations & Kellogg-Briand",
                points: [
                  <>1926: Germany is admitted to the <a href="https://en.wikipedia.org/wiki/League_of_Nations" target="_blank" className="font-black underline text-[#C44D32]">League of Nations</a> with a permanent seat on the Council.</>,
                  <>1928: Germany signs the <span className="underline decoration-2 text-edexcel-dark">Kellogg-Briand Pact</span>, an international treaty outlawing war as an instrument of national policy.</>,
                  <>Germany is restored as a <span className="bg-gray-200 text-black px-1 font-bold">respected superpower</span>, breaking its post-WWI diplomatic isolation.</>
                ],
                // League of Nations Assembly Hall, Geneva
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/League_of_Nations_Commission.jpg/800px-League_of_Nations_Commission.jpg",
                narrationScript: "Diplomatic successes followed in rapid succession. In 1926, Germany was officially welcomed into the League of Nations, given a permanent seat on the executive council alongside Britain and France. In 1928, they signed the Kellogg-Briand Pact, renouncing war. Germany had successfully broken its post-war isolation, returning to the global stage as a respected, cooperative superpower.",
                visualPrompt: "A grand international conference hall. A large circle of global flags with the Weimar German black, red, and gold flag flying proudly alongside the British and French flags. High-angle, panoramic, inspiring shot."
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                // Exam focus slide
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Quill_pen1.jpg/800px-Quill_pen1.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">Weimar Foreign Relations</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
                  <>Always analyze the perspective, reliability, and utility of contemporary sources in constructing your historical arguments.</>,
                  <>Synthesize multiple factors to present a balanced, sophisticated judgment that goes beyond simple historical narratives.</>
                ],
                narrationScript: "To master the Edexcel exam requirements, you must carefully dissect the complex interplay between long-term systemic factors and immediate historical catalysts. When evaluating sources, weigh their utility against their political provenance to build a highly sophisticated, top-scoring essay.",
                visualPrompt: "A split-screen composition. On the left, a beautifully bound historical document illuminated by warm library lighting. On the right, a structured, clear essay plan with highlighted annotations. Academic, clean.",
                teacherNote: "Walk students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
              }
              ]
          },
          {
            id: 3,
            title: "L3: Political Puzzles",
            duration: "45 min",
            objective: "Examine whether the political stability of 1924-29 was real or merely superficial.",
            slides: [{
                id: 1,
                title: "Coalition Chaos & Hindenburg",
                points: [
                  <>No single party ever wins a majority; governments remain <span className="underline decoration-2 text-[#C44D32]">unstable coalitions</span> of moderate parties.</>,
                  <>The middle class parties decline, while the SPD remains reluctant to join coalition governments, causing <span className="font-bold text-edexcel-dark">constant cabinet changes</span>.</>,
                  <>1925: War hero and staunch monarchist <span className="bg-yellow-200 text-black px-1 font-bold">Paul von Hindenburg</span> is elected President, showing the public's deep conservative preference.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Bundesarchiv_Bild_102-01004A%2C_Inflation%2C_Geld_transport.jpg/800px-Bundesarchiv_Bild_102-01004A%2C_Inflation%2C_Geld_transport.jpg",
                narrationScript: "Underneath the diplomatic glitter, Weimar's politics were deeply unstable. Proportional representation meant no single party could govern alone. Moderate coalitions collapsed constantly over trivial disputes, leading to six different cabinets in five years. And in 1925, the German public elected Paul von Hindenburg—a seventy-seven-year-old monarchist and WWI general—as President, showing that the core of the German electorate still yearned for the authoritarian past.",
                visualPrompt: "An elderly, stern-faced general in a spiked helmet and full imperial uniform, holding a walking stick, standing in front of a modern presidential office desk. Stark visual contrast between imperial past and democratic present."
              },
              {
                id: 2,
                title: "The Young Plan (1929)",
                points: [
                  <>Stresemann negotiates the <span className="font-bold text-edexcel-dark">Young Plan</span>, reducing Germany's total reparations bill to £2 billion.</>,
                  <>Crucially, the payments are extended over <span className="underline decoration-2 text-[#C44D32]">59 years</span>, meaning payments would continue until 1988.</>,
                  <>Nationalists led by Hugenberg launch a massive referendum campaign against the plan, bringing <span className="bg-gray-200 text-black px-1 font-black">Hitler into the national spotlight</span>.</>
                ],
                // Young Plan negotiations, 1929 - reparations revision
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Owen_D._Young_cph.3b12278.jpg/800px-Owen_D._Young_cph.3b12278.jpg",
                narrationScript: "In 1929, Stresemann negotiated his final success: the Young Plan. It slashed Germany's reparations bill by two-thirds, reducing it to two billion pounds. But the catch was time—payments were extended over fifty-nine years, until 1988. Right-wing nationalists launched a furious campaign against this 'enslavement' of future generations. Though the campaign failed, it allowed Adolf Hitler to ally with wealthy press barons, placing the Nazi party in the center of national politics.",
                visualPrompt: "A large right-wing political rally. Nationalist banners with bold text 'Gegen den Young-Plan!' (Against the Young Plan). A younger, intense Adolf Hitler speaking alongside distinguished wealthy conservative elites in top hats. High contrast, dynamic composition."
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Declaration_of_the_Rights_of_Man_and_of_the_Citizen_%28French%29.jpg/800px-Declaration_of_the_Rights_of_Man_and_of_the_Citizen_%28French%29.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">Political Puzzles</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for Political Puzzles was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ]
          },
          {
            id: 4,
            title: "L4: Cultural Golden Age",
            duration: "45 min",
            objective: "Analyze the revolutionary modernism of Weimar culture and the backlash it created.",
            slides: [{
                id: 1,
                title: "Bauhaus & Functionalism",
                points: [
                  <>1919: Walter Gropius founds the <a href="https://en.wikipedia.org/wiki/Bauhaus" target="_blank" className="font-black underline text-edexcel-dark">Bauhaus School</a> of design in Weimar.</>,
                  <>Bauhaus rejects elaborate imperial ornamentation in favor of <span className="underline decoration-2 text-[#C44D32]">functionalism, clean lines, and geometry</span>.</>,
                  <>It revolutionizes modern architecture, interior design, and typography, aiming to integrate <span className="bg-yellow-200 text-black px-1 font-bold">art with mass industrial production</span>.</>
                ],
                // Bauhaus school building, Dessau - the iconic modernist architecture
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Bauhaus-Dessau_Hauptgebäude.jpg/800px-Bauhaus-Dessau_Hauptgebäude.jpg",
                narrationScript: "Weimar Germany became the epicenter of a cultural revolution. In 1919, Walter Gropius founded the Bauhaus school. Rejecting the heavy, ornate decorations of the imperial era, Bauhaus championed functionalism. 'Form follows function' was their creed. Using steel, glass, and concrete, they designed buildings and furniture with clean lines and simple geometry, creating the very blueprint for modern architecture.",
                visualPrompt: "A sleek, clean, modern building made of concrete and massive glass walls. Geometric, minimalist furniture inside under clean white light. Highly detailed, clean architectural photography, sharp lines."
              },
              {
                id: 2,
                title: "Modern Art, Cabaret & Freedom",
                points: [
                  <>Artists like <span className="font-bold text-edexcel-dark">Otto Dix and George Grosz</span> paint gritty, cynical masterpieces exposing post-war trauma and corporate greed.</>,
                  <>Berlin becomes a global playground for avant-garde <span className="underline decoration-2 text-edexcel-dark">Cabaret culture</span>, jazz music, and progressive sexual liberation.</>,
                  <>A severe backlash: Conservative, rural Germans view this urban culture as <span className="bg-gray-200 text-black px-1 font-bold">decadent, immoral, and anti-German</span>.</>
                ],
                // Otto Dix painting - Weimar era art depicting post-war trauma
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Otto_Dix_-_Grossstadt_%28Metropolis%29%2C_1927-28.jpg/800px-Otto_Dix_-_Grossstadt_%28Metropolis%29%2C_1927-28.jpg",
                narrationScript: "In the galleries, artists like Otto Dix and George Grosz painted shocking, satirical portraits of post-war Germany, exposing corrupt politicians, greedy capitalists, and wounded veterans. Meanwhile, Berlin's legendary cabaret clubs hosted jazz, avant-garde theater, and unprecedented sexual freedom. But this modern, urban culture created a toxic backlash—millions of traditional, rural Germans viewed Berlin as a godless swamp of moral decadence.",
                visualPrompt: "Montage: On one side, a glittering, smoky Berlin cabaret club with jazz musicians and avant-garde dancers under warm neon lights. On the other side, a dark, stern church interior in a rural village where traditional people look on with disapproval. High contrast split-screen style."
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                // Exam focus slide
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Quill_pen1.jpg/800px-Quill_pen1.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">Cultural Golden Age</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
                  <>Always analyze the perspective, reliability, and utility of contemporary sources in constructing your historical arguments.</>,
                  <>Synthesize multiple factors to present a balanced, sophisticated judgment that goes beyond simple historical narratives.</>
                ],
                narrationScript: "To master the Edexcel exam requirements, you must carefully dissect the complex interplay between long-term systemic factors and immediate historical catalysts. When evaluating sources, weigh their utility against their political provenance to build a highly sophisticated, top-scoring essay.",
                visualPrompt: "A split-screen composition. On the left, a beautifully bound historical document illuminated by warm library lighting. On the right, a structured, clear essay plan with highlighted annotations. Academic, clean.",
                teacherNote: "Walk students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
              }
              ]
          },
          {
            id: 5,
            title: "L5: Underneath the Glitter",
            duration: "45 min",
            objective: "Evaluate the structural economic weaknesses that doomed the Golden Age.",
            slides: [{
                id: 1,
                title: "The Illusion of Prosperity",
                points: [
                  <>Weimar's industrial growth is built entirely on a foundation of <span className="underline decoration-2 text-[#C44D32]">short-term US loans</span> that can be recalled at any moment.</>,
                  <>Germany experiences a severe <span className="font-bold text-edexcel-dark">Agrarian Depression</span>; farmers face falling prices, bankruptcy, and heavy debt since 1927.</>,
                  <>Structural unemployment remains dangerously high: even at the peak of the boom, over <span className="bg-yellow-200 text-black px-1 font-bold">1 million Germans are unemployed</span>.</>
                ],
                // German economic crisis 1929 - unemployed Germans queuing at labour exchange
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Bundesarchiv_Bild_102-10429%2C_Berlin%2C_Erwerbslosenf%C3%BCrsorge%2C_Anstehen.jpg/800px-Bundesarchiv_Bild_102-10429%2C_Berlin%2C_Erwerbslosenf%C3%BCrsorge%2C_Anstehen.jpg",
                narrationScript: "The Golden Age was built on thin ice. In 1929, Stresemann himself warned: 'Germany is dancing on a volcano.' The economic boom was funded entirely by short-term American loans. If Wall Street ever recalled those loans, the German economy would freeze instantly. Worse, the rural countryside was already suffering a deep depression; farmers faced bankruptcy, and structural unemployment never dipped below one million workers.",
                visualPrompt: "A highly stylized visual metaphor. A group of wealthy, well-dressed Germans in tuxedoes and silk dresses dancing joyfully on a thin sheet of glass. Directly beneath the glass, a glowing, dangerous red volcano of lava bubbles aggressively. Dramatic, symbolic composition."
              },
              {
                id: 2,
                title: "A Polarized Society",
                points: [
                  <>A deep, unbridgeable chasm separates the modern, progressive urban class from the <span className="underline decoration-2 text-edexcel-dark">traditional, conservative rural population</span>.</>,
                  <>The old imperial elites—civil servants, judges, and military generals—remain in power, deeply <span className="font-bold text-edexcel-dark">despising the democratic Republic</span>.</>,
                  <>Stresemann dies of a stroke in October 1929; days later, the <span className="bg-gray-200 text-black px-1 font-black">Wall Street Crash</span> brings the volcano to eruption.</>
                ],
                // Stresemann death announcement / Wall Street Crash 1929
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Wall_Street_crash_1929.jpg/800px-Wall_Street_crash_1929.jpg",
                narrationScript: "Germany was a deeply divided house. Progressive, democratic city-dwellers and traditional, conservative villagers lived in entirely different worlds. Crucially, the republic had failed to reform its institutions—the judges, teachers, and generals who operated the state were the same monarchists who despised democracy. When Gustav Stresemann died of a sudden stroke in October 1929, the Republic lost its pilot. Days later, Wall Street crashed, and the volcano erupted.",
                visualPrompt: "A heavy black-rimmed funeral invitation with a photo of Stresemann. In the background, a dark, chaotic graph of a stock market ticker plunging downwards into negative numbers. Somber, tragic, historical styling."
              },
              {
                id: 3,
                title: "Economic Ideology vs. Pragmatic Reality",
                // Exam focus - German economic analysis
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Quill_pen1.jpg/800px-Quill_pen1.jpg",
                points: [
                  <>The state prioritized rapid, large-scale industrialization, extracting heavy resources from the agricultural sector to fund the urban areas.</>,
                  <>Catastrophic failures of ideologically driven plans continuously forced the leadership to implement pragmatic, market-based adjustments.</>,
                  <><b>Exam Focus:</b> Analyze the ongoing political tension between ideological purity ('Red') and professional technical expertise ('Expert').</>
                ],
                narrationScript: "The central economic challenge of this period was the constant battle between ideology and pragmatism. Highly ambitious, ideologically pure campaigns often resulted in immediate disaster, forcing the state to retreat and implement market incentives and expert management to restore basic production.",
                visualPrompt: "A bustling, sun-drenched industrial factory floor or agricultural collective. Towering machinery and workers in uniform operating equipment. High contrast, dynamic, optimistic progress aesthetic.",
                teacherNote: "Have students debate the 'Red vs. Expert' dilemma: can a modern economy function successfully when political loyalty is prioritized over professional competence?"
              }
              ]
          }
        ]
      },
      {
        weekId: 4,
        title: "Week 4: The Rise of the Nazis & Weimar Collapse (1929–33)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Nazi Appeal Mind Map",
            description: (
              <>
                Create a mind map detailing the specific appeals of the NSDAP to different German social classes: farmers, the lower-middle class, industrialists, and militarists.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Past Paper Essay: Weimar's Demise",
            description: (
              <>
                <b>"To what extent was the economic impact of the Great Depression the main reason for the collapse of the Weimar Republic in 1933?"</b> Write a comprehensive essay plan balancing economic shock against political intrigue.
              </>
            ),
            link: "https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-1/",
            linkText: "Edexcel A-Level Past Papers",
          }
        ],
        periods: [
          {
            id: 1,
            title: "L1: The Great Depression",
            duration: "45 min",
            objective: "Analyze how the Wall Street Crash triggered an economic and social catastrophe in Germany.",
            slides: [{
                id: 1,
                title: "Wall Street Crash & US Loan Recall",
                points: [
                  <>October 1929: The US stock market crashes; American banks immediately <span className="underline decoration-2 text-edexcel-dark">recall all short-term loans</span> from Germany.</>,
                  <>Without capital, German businesses fail instantly; prominent institutions like the <span className="font-bold text-edexcel-dark">Danatbank</span> collapse, causing national panic.</>,
                  <>Industrial production plunges by <span className="bg-yellow-200 text-black px-1 font-bold">58%</span> between 1929 and 1932.</>
                ],
                // Wall Street Crash 1929 - crowds outside NYSE
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Wall_Street_crash_1929.jpg/800px-Wall_Street_crash_1929.jpg",
                narrationScript: "In October 1929, the American stock market collapsed. Terrified American banks immediately recalled their short-term loans from Germany. Without foreign capital, the German economy froze like an engine without oil. Factories shut down overnight, major banks collapsed, and industrial production plummeted by nearly sixty percent, plunging the nation into an economic abyss.",
                visualPrompt: "A busy bank counter in Germany in 1931. A massive, anxious crowd of citizens pushing against iron gates, trying to withdraw their savings as guards hold them back. Stark, high-contrast historical drama."
              },
              {
                id: 2,
                title: "Mass Unemployment & Social Despair",
                points: [
                  <>By 1932, German unemployment skyrockets to a record-breaking <span className="font-black text-[#C44D32]">6 million people</span>—fully one-third of the workforce.</>,
                  <>Millions of families face outright eviction and starvation, living in sprawling, miserable suburban <span className="underline decoration-2 text-edexcel-dark">shantytowns</span>.</>,
                  <>Widespread desperation leads the public to seek <span className="bg-gray-200 text-black px-1 font-bold">radical political solutions</span> on the far-left and far-right.</>
                ],
                // German unemployed men in bread queue / labour exchange, Great Depression 1930-32
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Bundesarchiv_Bild_102-10429%2C_Berlin%2C_Erwerbslosenf%C3%BCrsorge%2C_Anstehen.jpg/800px-Bundesarchiv_Bild_102-10429%2C_Berlin%2C_Erwerbslosenf%C3%BCrsorge%2C_Anstehen.jpg",
                narrationScript: "The economic crash quickly became a human tragedy. By 1932, German unemployment soared to a catastrophic six million people. One in three workers had no job. Sprawling shantytowns of wooden shacks grew around Berlin. Starving, evicted families stood in endless soup lines. In this atmosphere of total despair, the moderate political center collapsed; millions of desperate voters turned to radical extremes.",
                visualPrompt: "A long, miserable queue of men in dark coats and hats standing in the rain against a brick wall. A large sign above reads: 'Städtische Speiseanstalt' (Municipal Soup Kitchen). Low-key, desaturated, gritty reality."
              },
              {
                id: 3,
                title: "Economic Ideology vs. Pragmatic Reality",
                // Exam focus slide
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Quill_pen1.jpg/800px-Quill_pen1.jpg",
                points: [
                  <>The state prioritized rapid, large-scale industrialization, extracting heavy resources from the agricultural sector to fund the urban areas.</>,
                  <>Catastrophic failures of ideologically driven plans continuously forced the leadership to implement pragmatic, market-based adjustments.</>,
                  <><b>Exam Focus:</b> Analyze the ongoing political tension between ideological purity ('Red') and professional technical expertise ('Expert').</>
                ],
                narrationScript: "The central economic challenge of this period was the constant battle between ideology and pragmatism. Highly ambitious, ideologically pure campaigns often resulted in immediate disaster, forcing the state to retreat and implement market incentives and expert management to restore basic production.",
                visualPrompt: "A bustling, sun-drenched industrial factory floor or agricultural collective. Towering machinery and workers in uniform operating equipment. High contrast, dynamic, optimistic progress aesthetic.",
                teacherNote: "Have students debate the 'Red vs. Expert' dilemma: can a modern economy function successfully when political loyalty is prioritized over professional competence?"
              }
              ]
          },
          {
            id: 2,
            title: "L2: The Failure of Democracy",
            duration: "45 min",
            objective: "Analyze how the economic crisis paralyzed the Reichstag and led to authoritarian rule by presidential decree.",
            slides: [{
                id: 1,
                title: "Brüning: The 'Hunger Chancellor'",
                points: [
                  <>March 1930: Chancellor Heinrich Brüning takes office, resolving to balance the budget through <span className="underline decoration-2 text-[#C44D32]">brutal austerity measures</span>.</>,
                  <>He cuts government spending, slashes unemployment benefits, and raises taxes, earning the title <span className="font-bold text-edexcel-dark">"Hunger Chancellor"</span>.</>,
                  <>These measures worsen the economic spiral, causing massive public outrage and driving voters to the <span className="bg-yellow-200 text-black px-1 font-bold">NSDAP and KPD</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                narrationScript: "To handle the crisis, President Hindenburg appointed Heinrich Brüning as Chancellor. Brüning was a rigid conservative who believed in traditional economics. He implemented brutal austerity—slashing government spending, cutting unemployment benefits, and raising taxes in the middle of a depression. These measures failed completely, worsening the economic spiral and earning him the hateful nickname: 'The Hunger Chancellor'.",
                visualPrompt: "Portrait of Heinrich Brüning, a thin, stern man with round glasses, looking cold and unyielding. Backlit by a faint, gloomy light. Dark background emphasizing isolation."
              },
              {
                id: 2,
                title: "Reichstag Paralysis & Article 48",
                points: [
                  <>When the Reichstag rejects Brüning's budget, he relies on Hindenburg to pass it using <span className="font-bold text-edexcel-dark">Article 48 emergency decrees</span>.</>,
                  <>Reichstag is dissolved; the subsequent September 1930 elections see the Nazis win <span className="font-black text-[#C44D32]">107 seats</span> (up from 12), becoming the second largest party.</>,
                  <>Democracy is effectively dead by 1930; the country is ruled by a <span className="bg-gray-200 text-black px-1 font-black">Presidential Cabinet</span> bypassing parliament.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Reichstag_fire_sitting_room.jpg/800px-Reichstag_fire_sitting_room.jpg",
                narrationScript: "When the Reichstag rejected Brüning's harsh budget, he bypassed parliament completely, asking Hindenburg to pass the laws by Article 48 emergency decree. This was a fatal turning point. The Reichstag was dissolved. In the September 1930 elections, the desperate public delivered a shockwave: the Nazi party soared from twelve seats to one hundred and seven. By late 1930, democracy was dead in Germany; the country was ruled not by parliament, but by presidential decree.",
                visualPrompt: "An empty, dark Reichstag assembly hall. Dust particles floating in cold rays of light streaming from high windows, highlighting the abandoned speaker's podium. A symbol of democratic paralysis."
              },
              {
                id: 3,
                title: "Socio-Economic Aftershocks & Human Cost",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>The structural collapse during <span className="font-bold text-edexcel-dark">The Failure of Democracy</span> created widespread, severe devastation that completely rewrote the social order.</>,
                  <>Thrifty middle-class citizens and savers saw their lifetime assets wiped out, permanently alienating them from the regime's legitimacy.</>,
                  <><b>Exam Focus:</b> Analyze the profound psychological and political legacies of economic devastation in creating fertile ground for extremist alternatives.</>
                ],
                narrationScript: "The economic crises during The Failure of Democracy did not just damage financial metrics—they completely destroyed the social fabric of the nation. Savers and the middle class saw their life savings annihilated, causing deep-seated psychological trauma that permanently destroyed their faith in the legitimacy of the republic.",
                visualPrompt: "A somber, desaturated portrait of a family in a modest, cold room, looking down at a table with empty bowls and worthless paper notes. Harsh side-lighting, capturing deep emotional loss and quiet despair.",
                teacherNote: "Discuss the psychological impact of economic ruin. How does the loss of financial security translate into hostility against democratic institutions?"
              }
              ]
          },
          {
            id: 3,
            title: "L3: Nazi Campaigning & Propaganda",
            duration: "45 min",
            objective: "Examine the modern campaigning techniques and ideological appeals that made the Nazis a mass movement.",
            slides: [{
                id: 1,
                title: "Goebbels & The Propaganda Machine",
                points: [
                  <>Propaganda Chief <span className="font-bold text-edexcel-dark">Joseph Goebbels</span> deploys highly modern, professional campaigning techniques.</>,
                  <>He uses radios, film, massive rallies, and chartered airplanes for Hitler's famous <span className="underline decoration-2 text-edexcel-dark">"Flight over Germany"</span> tours.</>,
                  <>Targeted messaging: Different posters and slogans are custom-tailored for <span className="bg-yellow-200 text-black px-1 font-bold">farmers, workers, and middle-class savers</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Bundesarchiv_Bild_102-00068%2C_Berlin%2C_Hitler_bei_SA-Kundgebung.jpg/800px-Bundesarchiv_Bild_102-00068%2C_Berlin%2C_Hitler_bei_SA-Kundgebung.jpg",
                narrationScript: "The Nazis exploited the political vacuum using brilliant, modern technology. Under propaganda chief Joseph Goebbels, they custom-tailored their messages. They printed millions of targeted pamphlets, utilized cinema and radio, and chartered airplanes to fly Hitler across the country for his historic 'Flight over Germany' campaign. They offered simple, emotional slogans to a desperate public, promising work for the unemployed and protection for small business owners.",
                visualPrompt: "A massive Nazi rally at night. Towering searchlights shooting beams of white light straight up into the dark sky, creating a 'cathedral of light'. Thousands of silhouetted figures holding fiery torches around a high podium. Epic, dramatic, imposing."
              },
              {
                id: 2,
                title: "The Appeal of Hitler",
                points: [
                  <>Hitler is marketed as a <span className="underline decoration-2 text-edexcel-dark">messianic strongman</span>, the only leader capable of restoring order and national pride.</>,
                  <>He capitalizes on deep <span className="font-bold text-edexcel-dark">Anti-Communism</span>, winning support from wealthy industrialists and middle-class citizens terrified of a red revolution.</>,
                  <>The SA (Brownshirts) physically dominate the streets, projecting an image of <span className="bg-gray-200 text-black px-1 font-black">discipline and order</span> amidst Weimar's chaos.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Bundesarchiv_Bild_102-00068%2C_Berlin%2C_Hitler_bei_SA-Kundgebung.jpg/800px-Bundesarchiv_Bild_102-00068%2C_Berlin%2C_Hitler_bei_SA-Kundgebung.jpg",
                narrationScript: "At the heart of the campaign was the Führer myth. Hitler was presented as a messianic strongman, a veteran who stood above politics to restore German honor. Amidst street battles between communist red fronts and Nazi stormtroopers, the SA projected an image of military discipline. For middle-class families and wealthy industrialists terrified of a communist revolution, Hitler's anti-communist crusade seemed like the only shield.",
                visualPrompt: "Close-up of Hitler speaking passionately at a podium, sweat flying from his face, eyes wide with manic energy. Backed by a massive red flag with a black swastika on a white circle. High contrast, warm, dramatic orange light."
              },
              {
                id: 3,
                title: "Ideological Cleansing & Social Coercion",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>Mass campaigns during <span className="font-bold text-edexcel-dark">Nazi Campaigning & Propaganda</span> were carefully designed to systematically identify, terrorize, and eliminate political opponents.</>,
                  <>The state established absolute compliance through a shadow network of cadres and secret dossiers tracking every citizen's loyalty.</>,
                  <><b>Exam Focus:</b> Evaluate how the state successfully utilized public participation and shaming to make ordinary citizens complicit in terror.</>
                ],
                narrationScript: "To maintain absolute compliance, the state engineered massive, highly public campaigns of terror and shaming. By forcing ordinary citizens to participate in public accusations and struggle meetings, the regime successfully destroyed the social trust required to form any collective political resistance.",
                visualPrompt: "A dark, wood-paneled archive room filled with floor-to-ceiling rows of old brown paper dossiers. A single, harsh bare bulb hangs from the ceiling, casting long, sharp shadows. Claustrophobic, high tension.",
                teacherNote: "Analyze the psychology of public denunciation. How does forcing citizens to accuse their neighbors or colleagues prevent the formation of opposition groups?"
              }
              ]
          },
          {
            id: 4,
            title: "L4: Backroom Intrigues",
            duration: "45 min",
            objective: "Analyze the political scheming among conservative elites that ultimately brought Hitler to the chancellorship.",
            slides: [{
                id: 1,
                title: "The Fall of Brüning & Schleicher's Schemes",
                points: [
                  <>May 1932: Brüning is dismissed after Hindenburg is persuaded his land reform plans are <span className="font-bold text-edexcel-dark">"Bolshevism"</span>.</>,
                  <>General <span className="underline decoration-2 text-edexcel-dark">Kurt von Schleicher</span> schemes behind the scenes, appointing Franz von Papen as Chancellor of a "Cabinet of Barons".</>,
                  <>July 1932 election: The Nazis win a massive <span className="bg-yellow-200 text-black px-1 font-bold">230 seats</span>, becoming the largest party in the Reichstag; Hitler refuses to serve under Papen.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                narrationScript: "In 1932, democracy dissolved into backroom scheming. Conservative elites led by General Kurt von Schleicher conspired to replace Brüning with Franz von Papen. In the July 1932 elections, the Nazis won a staggering two hundred and thirty seats, becoming the largest party in parliament. Hitler stood strong, refusing to join any cabinet unless he was made Chancellor. Papen was paralyzed, unable to govern.",
                visualPrompt: "A elegant, wood-paneled salon in a historic palace. Two wealthy men in formal tailcoats and bow ties whispering in a corner, sipping brandy. In the background, a large window shows rain falling on Berlin. Ominous, aristocratic backroom deals."
              },
              {
                id: 2,
                title: "The Deal: Hitler & Papen (Jan 1933)",
                points: [
                  <>Papen, seeking revenge against Schleicher (who had replaced him as Chancellor), makes a <span className="underline decoration-2 text-edexcel-dark">secret deal with Hitler</span>.</>,
                  <>They propose a coalition: Hitler as Chancellor, but with Papen as Vice-Chancellor and only <span className="font-bold text-edexcel-dark">two other Nazis in cabinet</span>.</>,
                  <>Hindenburg is persuaded to sign, as Papen confidently declares: <span className="font-serif italic font-bold">"Within two months, we will have pushed Hitler so far into a corner that he'll squeal!"</span></>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Bundesarchiv_Bild_102-00068%2C_Berlin%2C_Hitler_bei_SA-Kundgebung.jpg/800px-Bundesarchiv_Bild_102-00068%2C_Berlin%2C_Hitler_bei_SA-Kundgebung.jpg",
                narrationScript: "In January 1933, a fatal plot was hatched. Seeking to return to power, Papen made a secret deal with Hitler. He persuaded Hindenburg to appoint Hitler as Chancellor of a conservative coalition. Papen boasted that because only three cabinet ministers were Nazis, he could easily control Hitler like a puppet, declaring: 'In two months, we will have pushed him into a corner until he squeals.' It was the most catastrophic miscalculation in modern history.",
                visualPrompt: "A low-angle shot looking up at an elderly Hindenburg signing an official decree at a desk, while a smiling Franz von Papen stands behind him, pointing to the paper. In the shadows to the side, Hitler's silhouette watches quietly."
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Declaration_of_the_Rights_of_Man_and_of_the_Citizen_%28French%29.jpg/800px-Declaration_of_the_Rights_of_Man_and_of_the_Citizen_%28French%29.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">Backroom Intrigues</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for Backroom Intrigues was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ]
          },
          {
            id: 5,
            title: "L5: The Death of the Republic",
            duration: "45 min",
            objective: "Trace the rapid transformation of the democratic republic into a totalitarian dictatorship.",
            slides: [{
                id: 1,
                title: "The Reichstag Fire (Feb 1933)",
                points: [
                  <>27 February 1933: The Reichstag building is destroyed by a mysterious <span className="font-bold text-edexcel-dark">arson attack</span>; a Dutch communist, Marinus van der Lubbe, is arrested.</>,
                  <>Hitler instantly declares it the start of a communist uprising, persuading Hindenburg to sign the <span className="underline decoration-2 text-[#C44D32]">Reichstag Fire Decree</span>.</>,
                  <>The decree suspends all key civil liberties—freedom of speech, assembly, and press—allowing the SA to <span className="bg-yellow-200 text-black px-1 font-bold">violently arrest and terrorize all political opponents</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Reichstag_fire_sitting_room.jpg/800px-Reichstag_fire_sitting_room.jpg",
                narrationScript: "On February twenty-seventh, 1933, the Reichstag building erupted in flames. A young Dutch communist was arrested. Hitler seized the moment, claiming it was the signal for a bloody communist uprising. He convinced Hindenburg to sign the Reichstag Fire Decree. It suspended all constitutional civil rights overnight. The police and SA immediately arrested thousands of communists and socialists, shutting down their presses and destroying political opposition.",
                visualPrompt: "A spectacular, tragic night shot of the grand Reichstag dome engulfed in towering orange flames and thick black smoke. Glowing embers filling the night sky. Crowds silhouetted in the firelight. Extremely dramatic, high action."
              },
              {
                id: 2,
                title: "The Enabling Act (March 1933)",
                points: [
                  <>March 1933: Hitler introduces the <span className="font-bold text-edexcel-dark">Enabling Act</span>, giving him the power to bypass the Reichstag and pass laws for 4 years.</>,
                  <>The vote is held at the Kroll Opera House, surrounded by <span className="underline decoration-2 text-[#C44D32]">menacing SA troops</span> chanting: <i>"Give us the bill, or else!"</i></>,
                  <>With the communists banned and the Center Party voting yes out of fear, the act passes, legally completing the <span className="bg-gray-200 text-black px-1 font-black">destruction of Weimar democracy</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                narrationScript: "In March 1933, the final nail was driven into the coffin. Hitler introduced the Enabling Act, transferring all legislative power from the Reichstag to the Chancellor for four years. The vote was held under the shadow of naked terror—SA stormtroopers surrounded the Kroll Opera House, chanting threats. Banned from their seats, communists could not vote, and the Catholic Center Party capitulated under pressure. The act passed. With a stroke of a pen, Hitler legally abolished Weimar's democracy and established a totalitarian dictatorship.",
                visualPrompt: "A wide, dark shot inside an opera house converted into a parliament hall, draped in massive red Nazi banners. Swarms of brownshirts stand in the aisles, glaring at politicians sitting in the center. Atmospheric, claustrophobic, intense."
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">The Death of the Republic</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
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
