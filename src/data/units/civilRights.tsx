import { ReactNode } from "react";

export const civilRightsData = {
    title: "Paper 3: Civil Rights 1865–2009",
    weeks: [
      {
        weekId: 1,
        title: "Week 1: Reconstruction and its Undermining (1865–1877)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Reconstruction Comparison Chart",
            description: (
              <>
                Construct a table comparing Presidential Reconstruction under Andrew Johnson against Radical Reconstruction under Congress.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Past Paper Essay: KKK Obstacle",
            description: (
              <>
                <b>"How far do you agree that the most significant obstacle to Black Americans achieving civil rights in the years 1865–77 was the actions of the Ku Klux Klan?"</b> Write a full introduction and detailed body paragraphs.
              </>
            ),
            link: "https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-3/",
            linkText: "Edexcel A-Level Past Papers",
          },
        ],
        periods: [
          {
            id: 1,
            title: "L1: Presidential vs. Congressional Reconstruction",
            duration: "45 min",
            objective: "Analyze the ideological battle over the terms of the South's readmission to the Union.",
            slides: [{
                id: 1,
                title: "Johnson's Lenient Restoration",
                points: [
                  <>President Andrew Johnson seeks to rapidly restore the <a href="https://en.wikipedia.org/wiki/Reconstruction_era" target="_blank" className="font-bold underline text-[#C44D32] hover:opacity-80 transition-opacity">Union</a> with highly lenient terms for white Southerners.</>,
                  <>Under his oversight, Southern states quickly pass <span className="bg-yellow-200 text-black px-1 font-bold">Black Codes</span> to restrict freedmen's mobility and labor rights.</>,
                  <>These codes spark immense outrage among the <span className="underline decoration-2 text-edexcel-dark font-semibold">Radical Republicans</span> in Congress, setting up a massive political clash.</>
                ],
                teacherNote: "Emphasize Johnson's background as a Southern Democrat who opposed secession but was deeply racist.",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                narrationScript: "Following Lincoln's tragic assassination, Andrew Johnson assumed the presidency. He favored a rapid, incredibly lenient restoration of the southern states. Under his relaxed policies, white southern legislatures quickly enacted the 'Black Codes'—laws designed to force freedmen into low-wage agricultural labor and deny them basic civil rights. This leniency provoked a furious backlash from Radical Republicans in Congress.",
                visualPrompt: "A low-angle dramatic portrait of Andrew Johnson, looking stern and unyielding. The lighting is low-key, casting heavy shadows on his face. The background is a dark, formal congressional setting, capturing political tension."
              },
              {
                id: 2,
                title: "The Radical Republican Takeover",
                points: [
                  <>Congress systematically overrides <span className="font-bold text-edexcel-dark">Johnson's vetoes</span>, taking full control of the Reconstruction process.</>,
                  <>They pass the <b>Civil Rights Act of 1866</b> and the <b>14th Amendment</b> to guarantee legal citizenship.</>,
                  <>The political battle culminates in the historic <a href="https://en.wikipedia.org/wiki/Impeachment_of_Andrew_Johnson" target="_blank" className="underline decoration-2 text-[#C44D32] hover:opacity-80 transition-opacity">Impeachment of Andrew Johnson</a> in 1868.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Flag_of_the_United_States_%281776-1777%29.svg/800px-Flag_of_the_United_States_%281776-1777%29.svg.png",
                narrationScript: "Furious at Johnson's obstruction, Congress took the wheel. Led by Thaddeus Stevens, the Radical Republicans systematically overrode presidential vetoes, passing the Civil Rights Act of 1866. When Johnson continued to resist, Congress impeached him, sparing him by just a single vote. The message was clear: Congress was now in absolute control of the nation's reconstruction.",
                visualPrompt: "A chaotic scene inside a crowded 19th-century House of Representatives chamber. A speaker at the podium gesticulating passionately, surrounded by arguing men in tailcoats. Warm, smoky, atmospheric lighting."
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Declaration_of_the_Rights_of_Man_and_of_the_Citizen_%28French%29.jpg/800px-Declaration_of_the_Rights_of_Man_and_of_the_Citizen_%28French%29.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">Presidential vs. Congressional Reconstruction</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for Presidential vs. Congressional Reconstruction was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ]
          },
          {
            id: 2,
            title: "L2: Constitutional Achievements",
            duration: "45 min",
            objective: "Analyze the revolutionary impact of the Reconstruction Amendments on the American legal framework.",
            slides: [{
                id: 1,
                title: "The Reconstruction Amendments",
                points: [
                  <><b>13th Amendment (1865):</b> Abolishes slavery, legally ending the <span className="font-bold text-edexcel-dark">chattel labor system</span> in America.</>,
                  <><b>14th Amendment (1868):</b> Establishes birthright citizenship and guarantees <span className="underline decoration-2 text-[#C44D32]">equal protection under the law</span>.</>,
                  <><b>15th Amendment (1870):</b> Outlaws the denial of voting rights based on <span className="bg-yellow-200 text-black px-1 font-bold">race, color, or previous servitude</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Freedmen_Bureau_1866.jpg/800px-Freedmen_Bureau_1866.jpg",
                narrationScript: "Between eighteen sixty-five and eighteen seventy, the United States underwent a legal revolution. The Thirteenth Amendment permanently annihilated slavery. The Fourteenth Amendment established birthright citizenship, guaranteeing all citizens equal protection. The Fifteenth Amendment barred states from denying the right to vote based on race. These amendments laid a powerful constitutional foundation.",
                visualPrompt: "A close-up macro shot of the handwritten text of the 14th Amendment. The ink is dark, on aged yellow parchment. Soft, focused library lighting, highlighting the words 'equal protection of the laws'."
              },
              {
                id: 2,
                title: "Military Reconstruction Act (1867)",
                points: [
                  <>Congress divides the rebellious South into <span className="font-bold text-edexcel-dark">five military districts</span>, ruled by Union generals.</>,
                  <>Federal troops are deployed to protect freedmen and enforce <span className="underline decoration-2 text-[#C44D32]">voter registration</span>.</>,
                  <>Southern states are forced to ratify the new amendments to be <span className="bg-gray-200 text-black px-1 font-black">readmitted to the Union</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Freedmen_Bureau_1866.jpg/800px-Freedmen_Bureau_1866.jpg",
                narrationScript: "To force the South to accept these legal changes, Congress passed the Military Reconstruction Act. The South was partitioned into five military zones, each governed by a Union general supported by federal troops. These soldiers registered Black voters and protected them from local intimidation, temporarily turning the old Confederacy into a military-enforced democracy.",
                visualPrompt: "A dusty Southern town square. A group of federal soldiers in blue uniforms standing guard outside a temporary wood-paneled building with a sign 'Voter Registration'. Silhouetted civilians wait in a orderly line."
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Constitution_of_the_United_States.jpg/800px-Constitution_of_the_United_States.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">Constitutional Achievements</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for Constitutional Achievements was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ]
          },
          {
            id: 3,
            title: "L3: Black Political Empowerment & Freedmen's Bureau",
            duration: "45 min",
            objective: "Evaluate the social successes and political milestones of Black Americans during Radical Reconstruction.",
            slides: [{
                id: 1,
                title: "The Freedmen's Bureau",
                points: [
                  <>Established in 1865 to provide emergency food, medical aid, and legal assistance to <span className="font-bold text-edexcel-dark">millions of freedmen</span>.</>,
                  <>Its greatest legacy: founding over <span className="underline decoration-2 text-edexcel-dark">3,000 schools</span> and early Black universities (e.g., Howard University).</>,
                  <>Despite limited funding and fierce local opposition, it laid the foundations of <span className="bg-yellow-200 text-black px-1 font-bold">Black literacy</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/KKK_hood_color_1868.jpg/800px-KKK_hood_color_1868.jpg",
                narrationScript: "The social engine of Reconstruction was the Freedmen's Bureau. Created as an emergency relief agency, it distributed millions of meals and built hospitals. Its greatest triumph was education. The Bureau constructed thousands of schools across the South, enabling millions of formerly enslaved people—both children and adults—to learn to read and write for the first time.",
                visualPrompt: "A simple wooden schoolhouse in the rural South. A diverse class of eager African American children and older adults seated at rough timber desks, looking up at a teacher who is writing on a slate board under warm sunbeams."
              },
              {
                id: 2,
                title: "The First Wave of Black Politicians",
                points: [
                  <>Under federal military protection, Black voting registration skyrockets; <span className="font-bold text-edexcel-dark">over 2,000 Black men</span> hold public office.</>,
                  <>1870: <span className="underline decoration-2 text-[#C44D32]">Hiram Revels</span> is elected as the first Black Senator, taking Jefferson Davis's former seat.</>,
                  <>Black legislators lead state governments, building the South's first <span className="bg-gray-200 text-black px-1 font-black">universal public school systems</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                narrationScript: "With protection from federal bayonets, Black voters swarmed the polls. This sparked an unprecedented political wave. Over two thousand Black men held public office across the South. In eighteen seventy, Hiram Revels took the oath as the first Black Senator, sitting in the very seat once held by Confederate President Jefferson Davis. Black legislators rebuilt state constitutions, funding public schools.",
                visualPrompt: "A formal historic portrait of Hiram Revels and his fellow congressmen. They are dressed in formal black suits and high wing collars, looking forward with intelligent, determined expressions. Classic sepia, sharp focus."
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Declaration_of_Independence_%281819%29_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29_by_John_Trumbull.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">Black Political Empowerment & Freedmen</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for Black Political Empowerment & Freedmen was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ]
          },
          {
            id: 4,
            title: "L4: White Southern Backlash & Violent Resistance (KKK)",
            duration: "45 min",
            objective: "Analyze the methods of white Southern terror in resisting Black civil rights.",
            slides: [{
                id: 1,
                title: "The Ku Klux Klan & Paramilitary Terror",
                points: [
                  <>Formed in 1866 as a <a href="https://en.wikipedia.org/wiki/Ku_Klux_Klan" target="_blank" className="font-bold underline text-[#C44D32]">paramilitary terror group</a> representing the Democratic party's radical wing.</>,
                  <>Deploys widespread violence, lynchings, and assassinations to violently suppress <span className="underline decoration-2 text-edexcel-dark">Black voting</span>.</>,
                  <>Other white supremacist groups (e.g., **White League**, **Red Shirts**) operate openly to dismantle Republican coalitions.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/French_Revolution_1789_Declaration.jpg/800px-French_Revolution_1789_Declaration.jpg",
                narrationScript: "White Southern reaction was immediate and violent. In eighteen sixty-six, the Ku Klux Klan was formed. Operative as a private army, the Klan deployed lynchings, arson, and terror to prevent Black citizens from voting or exercising their freedom. They were joined by other groups like the White League, who functioned as the armed wing of the southern Democratic Party to restore white supremacy.",
                visualPrompt: "A dark, ominous night scene. A wooden cross burning in a desolate rural field, casting long flickering shadows. Silhouetted figures stand at the edge of the light. Moody, atmospheric, chilling realism."
              },
              {
                id: 2,
                title: "The Enforcement Acts (1870-71)",
                points: [
                  <>President Ulysses S. Grant passes the <span className="font-bold text-edexcel-dark">Enforcement Acts</span> (KKK Acts) to protect Black voters.</>,
                  <>Grant suspends **habeas corpus** in South Carolina, deploying federal troops to break the KKK's power.</>,
                  <>Despite military success, the deep-seated Southern white resistance remains <span className="bg-yellow-200 text-black px-1 font-bold">highly organized and relentless</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                narrationScript: "President Ulysses S. Grant responded with decisive force. He pushed through the Enforcement Acts, making it a federal crime to interfere with voting. Grant suspended habeas corpus in several South Carolina counties, deploying federal marshals to round up and imprison Klan leaders. The KKK was temporarily crushed, but the organized white resistance simply went underground, waiting for federal resolve to weaken.",
                visualPrompt: "Portrait of President Grant, looking weathered and determined in his military-style coat. Side-lit, warm but serious tone, highlighting his rugged determination as president."
              },
              {
                id: 3,
                title: "Tactics of Rebellion & State Counter-Measures",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>Popular insurrections during <span className="font-bold text-edexcel-dark">White Southern Backlash & Violent Resistance (KKK)</span> relied on sudden mass mobilization but frequently suffered from fragmented leadership.</>,
                  <>The state responded with a calculated combination of absolute military force and strategic concessions to divide the opposition.</>,
                  <><b>Exam Focus:</b> Evaluate how the lack of coordination among different activist factions ultimately aided the state's efforts to suppress the movement.</>
                ],
                narrationScript: "Rebellions like those seen during White Southern Backlash & Violent Resistance (KKK) were fueled by immense public grievances and rapid mass mobilization. However, without centralized coordination, they struggled against the highly organized military apparatus of the state. The government successfully combined violent suppression of radicals with minor concessions to pacify the moderate majority.",
                visualPrompt: "A gritty, smoky street scene at dusk. Silhouettes of desperate citizens standing on makeshift barricades holding flags, illuminated by the warm, dramatic glow of fires. Handheld camera style, high tension.",
                teacherNote: "Ask students to analyze why spontaneous grassroots movements often struggle to defeat organized state military forces without clear leadership."
              }
              ]
          },
          {
            id: 5,
            title: "L5: The Compromise of 1877 & Abandonment",
            duration: "45 min",
            objective: "Trace the political events that led to the premature withdrawal of federal support and the end of Reconstruction.",
            slides: [{
                id: 1,
                title: "The Compromise of 1877",
                points: [
                  <>The disputed 1876 presidential election leads to a private political bargain between <span className="font-bold text-edexcel-dark">Democrats and Republicans</span>.</>,
                  <>Republican **Rutherford B. Hayes** is awarded the presidency in exchange for withdrawing <span className="underline decoration-2 text-[#C44D32]">all remaining federal troops</span> from the South.</>,
                  <>The abandonment of Reconstruction leaves Southern Black Americans at the mercy of <span className="bg-gray-200 text-black px-1 font-black">White Redeemer governments</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                narrationScript: "By eighteen seventy-six, Northern political will had evaporated. A disputed presidential election led to a dirty backroom deal. In the Compromise of 1877, Republican Rutherford B. Hayes was granted the presidency. In exchange, he pulled all remaining federal troops out of the South. The federal government officially abandoned the freedmen, leaving the South in the hands of white supremacist 'Redeemer' governments.",
                visualPrompt: "A steam train pulling away from a rustic Southern station. A group of federal soldiers in blue leaning out of the windows looking back. On the platform, a group of Black families stand huddled together, watching them depart in silence. Extremely poignant, cinematic."
              },
              {
                id: 2,
                title: "The Rise of the 'Solid South'",
                points: [
                  <>White 'Redeemers' systematically dismantle all <span className="underline decoration-2 text-edexcel-dark">civil rights reforms</span> and public school funding.</>,
                  <>The South becomes a unified political bloc (the **Solid South**), dedicated to maintaining absolute white supremacy.</>,
                  <>Reconstruction ends in absolute tragedy: constitutional promises exist on paper but are completely <span className="bg-yellow-200 text-black px-1 font-bold">dead in practice</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Freedmen_Bureau_1866.jpg/800px-Freedmen_Bureau_1866.jpg",
                narrationScript: "The withdrawal of federal troops brought a dark curtain down on the South. The newly installed 'Redeemer' legislatures dismantled public school budgets, rolled back civil rights protections, and established the 'Solid South'—a unified democratic voting bloc dedicated to enforcing white supremacy. The legal promises of the amendments remained on paper, but in practice, they were dead.",
                visualPrompt: "A large legislative ledger book sitting on a desk. A hand in shadow aggressively closes the book, shutting it tight. The room is dark and quiet, symbolizing the end of an era of hope."
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Constitution_of_the_United_States.jpg/800px-Constitution_of_the_United_States.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">The Compromise of 1877 & Abandonment</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for The Compromise of 1877 & Abandonment was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ]
          }
        ]
      },
      {
        weekId: 2,
        title: "Week 2: The Triumph of Jim Crow & Early Resistance (1877–1954)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Disenfranchisement Methods Diagram",
            description: (
              <>
                Create a flowchart explaining how poll taxes, literacy tests, grandfather clauses, and white primaries systematically stripped Black Americans of the vote.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Past Paper Essay: Du Bois vs Washington",
            description: (
              <>
                <b>"To what extent was the philosophical debate between Booker T. Washington and W.E.B. Du Bois a disagreement over timing rather than goals?"</b> Write a detailed comparative outline.
              </>
            ),
            link: "https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-3/",
            linkText: "Edexcel A-Level Past Papers",
          }
        ],
        periods: [
          {
            id: 1,
            title: "L1: Segregation & Plessy v. Ferguson (1896)",
            duration: "45 min",
            objective: "Analyze how the Supreme Court institutionalized racial segregation.",
            slides: [{
                id: 1,
                title: "Plessy v. Ferguson (1896)",
                points: [
                  <>Homer Plessy challenges Louisiana's segregated train laws, leading to the landmark Supreme Court case <a href="https://en.wikipedia.org/wiki/Plessy_v._Ferguson" target="_blank" className="font-bold underline text-edexcel-dark">Plessy v. Ferguson</a>.</>,
                  <>The Court rules 8-1 that segregation does not violate the 14th Amendment as long as facilities are <span className="bg-yellow-200 text-black px-1 font-bold">'separate but equal'</span>.</>,
                  <>This ruling legally green-lights the rapid implementation of **Jim Crow** laws across the entire South.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Ida_B_Wells_portrait.jpg/800px-Ida_B_Wells_portrait.jpg",
                narrationScript: "In eighteen ninety-six, the Supreme Court delivered a devastating blow. Homer Plessy, a light-skinned Black man, challenged Louisiana's segregated railcars. The Supreme Court ruled against him. In an eight-to-one decision, they established the infamous 'separate but equal' doctrine. The Court declared that segregation was constitutional, legally authorizing southern states to divide society by race.",
                visualPrompt: "A vintage wooden train station platform. A large, weathered wooden sign hanging from iron chains reads: 'Whites Only' in bold black letters. The background is slightly blurry, capturing a quiet, segregated station."
              },
              {
                id: 2,
                title: "The Reality of Jim Crow",
                points: [
                  <>Segregation is enforced across all public life: <span className="underline decoration-2 text-edexcel-dark">schools, restaurants, parks, and even water fountains</span>.</>,
                  <>Facilities provided for Black Americans are systematically <span className="font-bold text-edexcel-dark">underfunded, dilapidated, and vastly inferior</span>.</>,
                  <>The legal structure is reinforced by a rigid social etiquette, where Black Americans are forced to show constant <span className="bg-gray-200 text-black px-1 font-bold">deference to whites</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/KKK_hood_color_1868.jpg/800px-KKK_hood_color_1868.jpg",
                narrationScript: "Jim Crow was a total system of social humiliation. It divided every aspect of life—schools, hospitals, parks, and water fountains. While the law promised separate but equal facilities, the reality was stark: Black facilities were underfunded ruins. The legal structure was backed by a rigid etiquette of racial deference; any Black citizen who failed to bow or step off the sidewalk for a white person faced immediate violence.",
                visualPrompt: "A high-contrast black and white shot of two water fountains side by side on a brick wall. One fountain is modern, clean, and made of polished metal. The other is a simple, rusty iron pipe with a small basin. Crisp focus."
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">Segregation & Plessy v. Ferguson (1896)</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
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
            id: 2,
            title: "L2: Disenfranchisement (Poll Taxes & Literacy Tests)",
            duration: "45 min",
            objective: "Analyze the mechanisms used by Southern states to strip Black citizens of their voting rights without violating the 15th Amendment.",
            slides: [{
                id: 1,
                title: "Bypassing the 15th Amendment",
                points: [
                  <>Southern states hold constitutional conventions to draft laws that disenfranchise Black voters without using the word <span className="font-bold text-[#C44D32]">"race"</span>.</>,
                  <>They introduce cumulative <span className="underline decoration-2 text-edexcel-dark">Poll Taxes</span> (highly expensive for poor sharecroppers) and subjective <span className="underline decoration-2 text-edexcel-dark">Literacy Tests</span>.</>,
                  <>Black voters are forced to interpret complex legal passages, while white registrars possess <span className="bg-yellow-200 text-black px-1 font-bold">absolute power to reject them</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                narrationScript: "The Fifteenth Amendment banned denying the vote based on race. To bypass this, Southern states wrote clever, highly restrictive voter laws. They introduced poll taxes, requiring citizens to pay to vote. They implemented literacy tests, forcing Black applicants to read and interpret complex constitutional clauses. White registrars held absolute power to reject any Black applicant, regardless of their education.",
                visualPrompt: "A rustic wood-paneled office. A registrar in a bowler hat, holding a magnifying glass over a document, looking up with a cold, mocking expression at a well-dressed Black man waiting patiently. Dramatic shadow details."
              },
              {
                id: 2,
                title: "The Grandfather Clause & White Primaries",
                points: [
                  <>To protect poor, illiterate white voters, states pass the <span className="font-bold text-edexcel-dark">Grandfather Clause</span>: you can vote if your grandfather voted before 1867.</>,
                  <><b>White Primaries:</b> The Democratic Party declares itself a private club, banning Black voters from participating in elections <span className="underline decoration-2 text-[#C44D32]">that actually matter</span>.</>,
                  <>Result: Black voter turnout in Louisiana plunges from 130,000 in 1896 to <span className="bg-gray-200 text-black px-1 font-black">just 1,300 by 1904</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Jim_Crow_sign.jpg/800px-Jim_Crow_sign.jpg",
                narrationScript: "To ensure poor, illiterate whites could still vote, states added the Grandfather Clause. If your ancestor could vote before eighteen sixty-seven—before military reconstruction—you were exempt from all tests. Primaries were declared private clubs, banning Black voters from the only contests that mattered. The results were devastating: Black voter turnout in Louisiana fell from one hundred and thirty thousand to just thirteen hundred, completely silencing Black political voice.",
                visualPrompt: "A dark ballot box sitting on a polished table, covered in thick cobwebs and dust, under a cold beam of light. A powerful symbol of political silencing."
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">Disenfranchisement (Poll Taxes & Literacy Tests)</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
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
            title: "L3: The Scourge of Lynching & Ida B. Wells",
            duration: "45 min",
            objective: "Analyze the role of extrajudicial violence in maintaining white supremacy and the early anti-lynching campaigns.",
            slides: [{
                id: 1,
                title: "Lynching as Social Control",
                points: [
                  <>Between 1880 and 1950, over <span className="font-bold text-edexcel-dark">4,000 Black Americans</span> are documented as being lynched.</>,
                  <>Lynchings are not hidden crimes; they are treated as public spectacles, with crowds attending and taking <span className="underline decoration-2 text-[#C44D32]">postcards and body parts as souvenirs</span>.</>,
                  <>Used as a powerful tool of terror to enforce absolute social hierarchy and punish any <span className="bg-yellow-200 text-black px-1 font-bold">black economic independence</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                narrationScript: "The ultimate enforcer of Jim Crow was extrajudicial murder. Between eighteen eighty and nineteen fifty, over four thousand Black Americans were lynched. These were public rituals of white supremacy. Thousands of white spectators attended, bringing children, and taking home pieces of clothing or body parts as souvenirs. Lynching was used to terrorize the Black community, punishing any individual who achieved economic success or challenged white authority.",
                visualPrompt: "A old, weathered typewriter sitting on a wooden desk. Next to it, a historical newspaper with the headline 'Antilynching Bill Defeated in Senate'. Deeply somber, historical, quiet focus."
              },
              {
                id: 2,
                title: "Ida B. Wells: The Anti-Lynching Crusade",
                points: [
                  <>Journalist <span className="font-bold text-edexcel-dark">Ida B. Wells</span> launches a courageous investigation into the causes of lynching.</>,
                  <>Through her pamphlet <i>Southern Horrors</i>, she exposes the myth that lynchings were responses to rape, proving they targeted <span className="underline decoration-2 text-edexcel-dark">economic competitors</span>.</>,
                  <>Despite constant death threats and the destruction of her printing press, she launches an international <span className="bg-gray-200 text-black px-1 font-bold">anti-lynching campaign</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Ida_B_Wells_portrait.jpg/800px-Ida_B_Wells_portrait.jpg",
                narrationScript: "One woman stood up to expose these horrors. Ida B. Wells, a brilliant Black journalist from Memphis, launched a dangerous investigation. Through detailed research, she proved that the accusation of rape was a lie used to justify lynchings. The real motive was economic jealousy—eliminating successful Black competitors. Though her printing press was burned and she was exiled under pain of death, she toured the world, placing lynching on the international stage.",
                visualPrompt: "Portrait of Ida B. Wells, a elegant, dark-skinned woman with a sharp, intelligent gaze, hair styled in a bun. Beautiful side-lighting. Warm and highly respectful."
              },
              {
                id: 3,
                title: "Ideological Cleansing & Social Coercion",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>Mass campaigns during <span className="font-bold text-edexcel-dark">The Scourge of Lynching & Ida B. Wells</span> were carefully designed to systematically identify, terrorize, and eliminate political opponents.</>,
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
            title: "L4: Washington vs. Du Bois",
            duration: "45 min",
            objective: "Compare and contrast the philosophical approaches of Booker T. Washington and W.E.B. Du Bois in resisting Jim Crow.",
            slides: [{
                id: 1,
                title: "Booker T. Washington & Accommodation",
                points: [
                  <>Booker T. Washington advocates for a policy of <span className="font-bold text-edexcel-dark">Accommodation</span> in his 1895 Atlanta Compromise.</>,
                  <>He argues Black Americans should temporarily accept segregation and disenfranchisement, focusing on <span className="underline decoration-2 text-[#C44D32]">vocational training and economic self-reliance</span>.</>,
                  <>He founds the <a href="https://en.wikipedia.org/wiki/Tuskegee_University" target="_blank" className="font-bold underline text-[#C44D32]">Tuskegee Institute</a>, gaining immense funding from white philanthropists.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Abraham_Lincoln_by_Mathew_Brady_1864.jpg/800px-Abraham_Lincoln_by_Mathew_Brady_1864.jpg",
                narrationScript: "Faced with intense violence, Booker T. Washington proposed accommodation. In his Atlanta Compromise speech, he urged Black Americans to temporarily accept segregation. He argued they should focus on vocational training, agriculture, and economic self-reliance. By becoming indispensable workers, they would eventually earn white respect and civil rights. He founded the Tuskegee Institute, securing immense funding from wealthy Northern white philanthropists.",
                visualPrompt: "A classic black-and-white portrait of Booker T. Washington in a formal dark suit, looking thoughtful. Behind him is the brick wall of a building, representing manual labor and vocational progress."
              },
              {
                id: 2,
                title: "W.E.B. Du Bois & Direct Agitation",
                points: [
                  <>W.E.B. Du Bois rejects Washington's path, arguing that accepting segregation <span className="font-bold text-edexcel-dark">legitimizes white supremacy</span>.</>,
                  <>He demands immediate political equality, voting rights, and integration, led by an educated elite called the <span className="underline decoration-2 text-[#C44D32]">"Talented Tenth"</span>.</>,
                  <>He co-founds the **Niagara Movement (1905)**, paving the way for a radical shift toward <span className="bg-gray-200 text-black px-1 font-black">legal and political activism</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Little_Rock_Nine_1957.jpg/800px-Little_Rock_Nine_1957.jpg",
                narrationScript: "W.E.B. Du Bois rejected Washington's strategy, calling it a surrender. He argued that without voting rights and legal equality, vocational education was useless. Du Bois demanded immediate integration and civil rights, led by the 'Talented Tenth'—the highly educated top ten percent of Black Americans who would guide the masses. In nineteen over five, he founded the Niagara Movement, launching a century of direct political agitation.",
                visualPrompt: "A formal black-and-white portrait of W.E.B. Du Bois, featuring a neat goatee and wire-frame glasses, looking intensely focused. Behind him, a bookshelf packed with academic texts, representing intellectual resistance."
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">Washington vs. Du Bois</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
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
            title: "L5: The Founding of the NAACP & Legal Action",
            duration: "45 min",
            objective: "Analyze the creation of the NAACP and its early legal strategies in challenging segregation.",
            slides: [{
                id: 1,
                title: "The Birth of the NAACP (1909)",
                points: [
                  <>1909: In response to the horrific Springfield Race Riot, a coalition of Black and white activists found the <a href="https://en.wikipedia.org/wiki/NAACP" target="_blank" className="font-black underline text-edexcel-dark">NAACP</a>.</>,
                  <>They adopt a strategy of utilizing the <span className="underline decoration-2 text-[#C44D32]">federal court system</span> to systematically challenge the constitutionality of Jim Crow.</>,
                  <>Du Bois becomes the only Black executive officer, serving as editor of the influential magazine <span className="bg-yellow-200 text-black px-1 font-bold">The Crisis</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Little_Rock_Nine_1957.jpg/800px-Little_Rock_Nine_1957.jpg",
                narrationScript: "In nineteen over nine, following a race riot in Abraham Lincoln's hometown, a group of Black and white reformers founded the NAACP. They chose a highly structured path: using the federal court system to systematically challenge the constitutionality of segregation. W.E.B. Du Bois became the director of publicity, launching 'The Crisis' magazine, which publicized lynchings and served as a powerful voice for civil rights.",
                visualPrompt: "A close-up of a vintage copy of 'The Crisis' magazine from 1910. The cover shows a elegant graphic of a classical figure raising a torch. Clean, sharp focus, historical styling."
              },
              {
                id: 2,
                title: "Early Legal Successes",
                points: [
                  <>**Guinn v. United States (1915):** The NAACP wins its first major Supreme Court victory, outlawing the grandfather clause as <span className="font-bold text-edexcel-dark">unconstitutional</span>.</>,
                  <>**Buchanan v. Warley (1917):** Outlaws municipal ordinances forcing residential segregation, protecting <span className="underline decoration-2 text-[#C44D32]">property rights</span>.</>,
                  <>These early victories prove the courts are a viable avenue, laying the groundwork for the eventual <span className="bg-gray-200 text-black px-1 font-bold">Brown v. Board of Education</span> challenge.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                narrationScript: "The NAACP's legal strategy proved highly effective. In nineteen fifteen, they won their first Supreme Court victory, Guinn versus United States, which struck down grandfather clauses. Two years later, they successfully challenged residential segregation in Buchanan versus Warley. These early victories proved that the Constitution could be used as a shield, laying the legal foundation that eventually brought down the walls of Jim Crow.",
                visualPrompt: "A grand white marble courthouse building (resembling the Supreme Court). The camera shoots from a low angle, looking up the massive stone steps. Clean, bright sunlight, majestic, crisp details."
              },
              {
                id: 3,
                title: "Tactics of Rebellion & State Counter-Measures",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>Popular insurrections during <span className="font-bold text-edexcel-dark">The Founding of the NAACP & Legal Action</span> relied on sudden mass mobilization but frequently suffered from fragmented leadership.</>,
                  <>The state responded with a calculated combination of absolute military force and strategic concessions to divide the opposition.</>,
                  <><b>Exam Focus:</b> Evaluate how the lack of coordination among different activist factions ultimately aided the state's efforts to suppress the movement.</>
                ],
                narrationScript: "Rebellions like those seen during The Founding of the NAACP & Legal Action were fueled by immense public grievances and rapid mass mobilization. However, without centralized coordination, they struggled against the highly organized military apparatus of the state. The government successfully combined violent suppression of radicals with minor concessions to pacify the moderate majority.",
                visualPrompt: "A gritty, smoky street scene at dusk. Silhouettes of desperate citizens standing on makeshift barricades holding flags, illuminated by the warm, dramatic glow of fires. Handheld camera style, high tension.",
                teacherNote: "Ask students to analyze why spontaneous grassroots movements often struggle to defeat organized state military forces without clear leadership."
              }
              ]
          }
        ]
      },
      {
        weekId: 3,
        title: "Week 3: The Peak of the Modern Civil Rights Movement (1954–1968)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Campaign Comparison Chart",
            description: (
              <>
                Create a table detailing: the Birmingham Campaign, the March on Washington, and the Selma to Montgomery March.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Past Paper Essay: Grassroots vs. Federal",
            description: (
              <>
                <b>"To what extent was the peak of the Civil Rights movement in the years 1963-65 achieved primarily due to the political leadership of Lyndon B. Johnson?"</b> Write a comprehensive essay plan.
              </>
            ),
            link: "https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-3/",
            linkText: "Edexcel A-Level Past Papers",
          }
        ],
        periods: [
          {
            id: 1,
            title: "L1: Desegregating Education: Brown v. Board & Little Rock",
            duration: "45 min",
            objective: "Analyze the legal victory of Brown v. Board and the massive white resistance it provoked.",
            slides: [{
                id: 1,
                title: "Brown v. Board of Education (1954)",
                points: [
                  <>The NAACP, led by legal genius <span className="font-bold text-edexcel-dark">Thurgood Marshall</span>, challenges school segregation in Topeka, Kansas.</>,
                  <>Chief Justice Earl Warren delivers a unanimous 9-0 ruling declaring that segregated education is <span className="underline decoration-2 text-[#C44D32]">inherently unequal</span>.</>,
                  <>It officially overturns the 'separate but equal' doctrine of Plessy, marking the <span className="bg-yellow-200 text-black px-1 font-bold">death knell of legal segregation</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Selma_March_1965.jpg/800px-Selma_March_1965.jpg",
                narrationScript: "In May 1954, Chief Justice Earl Warren delivered a unanimous Supreme Court decision. In Brown versus Board of Education, the Court declared that segregated educational facilities were inherently unequal, directly violating the Fourteenth Amendment. This historic decision overturned Plessy versus Ferguson, declaring legal segregation unconstitutional and sparking a massive national battle.",
                visualPrompt: "A high-angle shot of a courtroom, with Chief Justice Earl Warren reading from a ledger. Clean, warm lighting, majestic neo-classical architectural features. The focal length is sharp on the gavel in the foreground."
              },
              {
                id: 2,
                title: "The Crisis at Little Rock (1957)",
                points: [
                  <>Arkansas Governor Orval Faubus deploys the National Guard to physically block the <span className="font-bold text-edexcel-dark">Little Rock Nine</span> from entering Central High School.</>,
                  <>President Eisenhower is forced to intervene, sending the **101st Airborne Division** to escort the Black students to class.</>,
                  <>The crisis demonstrates the extreme depth of <span className="underline decoration-2 text-edexcel-dark">Southern white resistance</span> to federal integration orders.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Brown_v_Board_of_Education_1954.jpg/800px-Brown_v_Board_of_Education_1954.jpg",
                narrationScript: "Southern states responded with massive resistance. In 1957, Arkansas Governor Orval Faubus defied federal courts, using the National Guard to block nine Black students from entering Central High School in Little Rock. To enforce federal law, President Eisenhower was forced to send the elite 101st Airborne Division. Armed with bayonets, federal troops escorted the Little Rock Nine to class, exposing the raw, violent anger of white resistance.",
                visualPrompt: "A young Black teenage girl in a neat dress walking calmly through a yelling, angry crowd of white protestors. A line of stoic soldiers in military uniforms stand guard in the background. High contrast, powerful historical realism."
              },
              {
                id: 3,
                title: "Tactics of Rebellion & State Counter-Measures",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>Popular insurrections during <span className="font-bold text-edexcel-dark">Desegregating Education: Brown v. Board & Little Rock</span> relied on sudden mass mobilization but frequently suffered from fragmented leadership.</>,
                  <>The state responded with a calculated combination of absolute military force and strategic concessions to divide the opposition.</>,
                  <><b>Exam Focus:</b> Evaluate how the lack of coordination among different activist factions ultimately aided the state's efforts to suppress the movement.</>
                ],
                narrationScript: "Rebellions like those seen during Desegregating Education: Brown v. Board & Little Rock were fueled by immense public grievances and rapid mass mobilization. However, without centralized coordination, they struggled against the highly organized military apparatus of the state. The government successfully combined violent suppression of radicals with minor concessions to pacify the moderate majority.",
                visualPrompt: "A gritty, smoky street scene at dusk. Silhouettes of desperate citizens standing on makeshift barricades holding flags, illuminated by the warm, dramatic glow of fires. Handheld camera style, high tension.",
                teacherNote: "Ask students to analyze why spontaneous grassroots movements often struggle to defeat organized state military forces without clear leadership."
              }
              ]
          },
          {
            id: 2,
            title: "L2: Direct Action Erupts: Montgomery Boycott & Greensboro Sit-Ins",
            duration: "45 min",
            objective: "Evaluate the role of non-violent direct action in mobilizing the masses and challenging segregation.",
            slides: [{
                id: 1,
                title: "The Montgomery Bus Boycott (1955-56)",
                points: [
                  <>December 1955: <span className="font-bold text-edexcel-dark">Rosa Parks</span> refuses to yield her seat to a white passenger, triggering a 381-day bus boycott.</>,
                  <>The campaign is organized by the MIA, elevating the leadership of a young minister, <a href="https://en.wikipedia.org/wiki/Martin_Luther_King_Jr." target="_blank" className="font-bold underline text-[#C44D32]">Martin Luther King Jr.</a>.</>,
                  <>The boycott successfully forces the Supreme Court to declare segregated transit <span className="bg-yellow-200 text-black px-1 font-bold">completely unconstitutional</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Brown_v_Board_of_Education_1954.jpg/800px-Brown_v_Board_of_Education_1954.jpg",
                narrationScript: "In December 1955, Rosa Parks refused to give up her seat in Montgomery. Her arrest sparked a year-long boycott of the city's bus system. Organized by local Black women and led by a young minister, Martin Luther King Junior, the Montgomery Bus Boycott was a triumph. Peasant sharecroppers and domestic maids walked miles to work, starving the bus company of transit fees until the Supreme Court declared bus segregation illegal.",
                visualPrompt: "An empty city bus at dusk. Inside, Rosa Parks sits near a window, looking out calmly as the streetlights of Montgomery pass by. The lighting is warm, moody, and highly reflective."
              },
              {
                id: 2,
                title: "Greensboro Sit-ins & SNCC (1960)",
                points: [
                  <>February 1960: Four Black college students launch a sit-in at a segregated Woolworth's lunch counter in <span className="font-bold text-edexcel-dark">Greensboro, North Carolina</span>.</>,
                  <>The tactic rapidly spreads, mobilizing over 70,000 students and leading to the founding of the <span className="underline decoration-2 text-[#C44D32]">SNCC</span> by Ella Baker.</>,
                  <>Activists maintain strict non-violent discipline despite facing physical assault, hot coffee, and <span className="bg-gray-200 text-black px-1 font-bold">immediate arrest</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Selma_March_1965.jpg/800px-Selma_March_1965.jpg",
                narrationScript: "In February 1960, four Black college students sat down at a segregated lunch counter in Greensboro. Refused service, they sat in silence until the store closed. Within weeks, these 'sit-ins' erupted across the South, mobilizing seventy thousand students. Organized by Ella Baker into the Student Nonviolent Coordinating Committee, these youth endured beatings and verbal abuse without fighting back, capturing the moral high ground on television.",
                visualPrompt: "A polished Woolworth lunch counter. Four young Black men in coats and ties sit quietly on chrome stools. In the background, blurry white youths look on aggressively. The chrome reflecting the intense light of the diner."
              },
              {
                id: 3,
                title: "Tactics of Rebellion & State Counter-Measures",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>Popular insurrections during <span className="font-bold text-edexcel-dark">Direct Action Erupts: Montgomery Boycott & Greensboro Sit-Ins</span> relied on sudden mass mobilization but frequently suffered from fragmented leadership.</>,
                  <>The state responded with a calculated combination of absolute military force and strategic concessions to divide the opposition.</>,
                  <><b>Exam Focus:</b> Evaluate how the lack of coordination among different activist factions ultimately aided the state's efforts to suppress the movement.</>
                ],
                narrationScript: "Rebellions like those seen during Direct Action Erupts: Montgomery Boycott & Greensboro Sit-Ins were fueled by immense public grievances and rapid mass mobilization. However, without centralized coordination, they struggled against the highly organized military apparatus of the state. The government successfully combined violent suppression of radicals with minor concessions to pacify the moderate majority.",
                visualPrompt: "A gritty, smoky street scene at dusk. Silhouettes of desperate citizens standing on makeshift barricades holding flags, illuminated by the warm, dramatic glow of fires. Handheld camera style, high tension.",
                teacherNote: "Ask students to analyze why spontaneous grassroots movements often struggle to defeat organized state military forces without clear leadership."
              }
              ]
          },
          {
            id: 3,
            title: "L3: Confrontation & National Moral Crisis: Freedom Rides & Birmingham",
            duration: "45 min",
            objective: "Analyze how civil rights activists deliberately provoked federal intervention through strategic confrontation.",
            slides: [{
                id: 1,
                title: "The Freedom Rides (1961)",
                points: [
                  <>Organized by CORE to test the federal enforcement of <span className="underline decoration-2 text-edexcel-dark">interstate transit desegregation</span>.</>,
                  <>Freedom Riders face horrific violence in Alabama; their bus is firebombed in <span className="font-bold text-edexcel-dark">Anniston</span>, and riders are beaten in Birmingham.</>,
                  <>The violence forces Attorney General Robert Kennedy to send federal marshals and enforce <span className="bg-yellow-200 text-black px-1 font-bold">desegregation orders</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Selma_March_1965.jpg/800px-Selma_March_1965.jpg",
                narrationScript: "In 1961, activists tested federal transit laws. They boarded integrated buses bound for the Deep South. They met immediate, brutal violence. In Anniston, Alabama, their bus was firebombed by a white mob. In Birmingham, they were beaten by Klansmen working with the local police. The visual of a burning bus forced Attorney General Robert Kennedy to intervene, deploying federal marshals to protect the riders.",
                visualPrompt: "A dramatic shot of a vintage Greyhound bus engulfed in flames on a rural roadside. Plumes of thick black smoke rising into the sky. On the grass beside the bus, injured riders sit in distress. Highly dramatic, documentary style."
              },
              {
                id: 2,
                title: "The Birmingham Campaign (1963)",
                points: [
                  <>MLK launches Project C (Confrontation) in Birmingham, Alabama, targeting the city's extreme <span className="font-bold text-edexcel-dark">segregation laws</span>.</>,
                  <>Police Commissioner Bull Connor deploys high-pressure fire hoses and attack dogs against <span className="underline decoration-2 text-[#C44D32]">school children protestors</span>.</>,
                  <>The televised images shock the world, forcing President John F. Kennedy to declare civil rights a <span className="bg-gray-200 text-black px-1 font-black">moral issue</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                narrationScript: "In May 1963, King launched the Birmingham Campaign. Police Commissioner Bull Connor responded with raw brutality, deploying high-pressure fire hoses and attack dogs against young high school marchers. The televised images of children being blasted by fire hoses shocked the global conscience. From his prison cell, King wrote his famous 'Letter from Birmingham Jail'. President Kennedy, forced to act, went on national television to declare civil rights a moral crisis.",
                visualPrompt: "A high-pressure fire hose jet of water hitting a group of teenage protestors on a paved street. The water spray catching the bright sunlight, creating a mist. Silhouetted, dramatic action, capturing physical impact."
              },
              {
                id: 3,
                title: "Socio-Economic Aftershocks & Human Cost",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>The structural collapse during <span className="font-bold text-edexcel-dark">Confrontation & National Moral Crisis: Freedom Rides & Birmingham</span> created widespread, severe devastation that completely rewrote the social order.</>,
                  <>Thrifty middle-class citizens and savers saw their lifetime assets wiped out, permanently alienating them from the regime's legitimacy.</>,
                  <><b>Exam Focus:</b> Analyze the profound psychological and political legacies of economic devastation in creating fertile ground for extremist alternatives.</>
                ],
                narrationScript: "The economic crises during Confrontation & National Moral Crisis: Freedom Rides & Birmingham did not just damage financial metrics—they completely destroyed the social fabric of the nation. Savers and the middle class saw their life savings annihilated, causing deep-seated psychological trauma that permanently destroyed their faith in the legitimacy of the republic.",
                visualPrompt: "A somber, desaturated portrait of a family in a modest, cold room, looking down at a table with empty bowls and worthless paper notes. Harsh side-lighting, capturing deep emotional loss and quiet despair.",
                teacherNote: "Discuss the psychological impact of economic ruin. How does the loss of financial security translate into hostility against democratic institutions?"
              }
              ]
          },
          {
            id: 4,
            title: "L4: Legislative Triumphs",
            duration: "45 min",
            objective: "Examine the political path to the Civil Rights Act of 1964 and the Voting Rights Act of 1965.",
            slides: [{
                id: 1,
                title: "The March on Washington (1963)",
                points: [
                  <>August 1963: Over <span className="font-bold text-edexcel-dark">250,000 marchers</span> gather at the Lincoln Memorial to demand jobs and freedom.</>,
                  <>Martin Luther King Jr. delivers his iconic <a href="https://en.wikipedia.org/wiki/I_Have_a_Dream" target="_blank" className="font-black underline text-[#C44D32]">"I Have a Dream"</a> speech, framing civil rights as a core American promise.</>,
                  <>The massive, peaceful march creates an unstoppable momentum for federal <span className="bg-yellow-200 text-black px-1 font-bold">civil rights legislation</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Brown_v_Board_of_Education_1954.jpg/800px-Brown_v_Board_of_Education_1954.jpg",
                narrationScript: "In August 1963, the movement gathered at the capital. Over two hundred and fifty thousand Black and white Americans gathered at the Lincoln Memorial for the March on Washington. Standing before the statue of Abraham Lincoln, Martin Luther King Junior delivered his legendary 'I Have a Dream' speech. He masterfully framed civil rights not as a foreign ideology, but as a fulfillment of the American dream, creating an unstoppable political momentum.",
                visualPrompt: "A panoramic, low-angle shot looking past the massive stone statue of Abraham Lincoln toward a dense, beautiful sea of a quarter-million people stretching around the reflection pool. Bright, glowing sunlight, inspiring scale."
              },
              {
                id: 2,
                title: "The Civil & Voting Rights Acts",
                points: [
                  <>President Lyndon B. Johnson signs the <a href="https://en.wikipedia.org/wiki/Civil_Rights_Act_of_1964" target="_blank" className="font-bold underline text-[#C44D32]">Civil Rights Act of 1964</a>, outlawing segregation in public accommodations.</>,
                  <>Following the violent 'Bloody Sunday' in Selma, LBJ pushes through the <span className="underline decoration-2 text-edexcel-dark">Voting Rights Act of 1965</span>.</>,
                  <>This act bans literacy tests and establishes <span className="bg-gray-200 text-black px-1 font-bold">federal oversight of elections</span> in the South, restoring the franchise.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Selma_March_1965.jpg/800px-Selma_March_1965.jpg",
                narrationScript: "Following Kennedy's assassination, President Lyndon B. Johnson used his political skill to push through the Civil Rights Act of 1964, outlawing segregation in restaurants, hotels, and schools. The following year, following the shock of 'Bloody Sunday' at the Selma march, Johnson signed the Voting Rights Act of 1965. It banned literacy tests and sent federal registrars into the South, permanently restoring the right to vote for millions.",
                visualPrompt: "President Lyndon B. Johnson, a tall, imposing man, leaning over a desk covered in pens, signing a large document. Martin Luther King Jr. stands directly behind him, looking on with a quiet, solemn expression. Warm, historical, sharp details."
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Constitution_of_the_United_States.jpg/800px-Constitution_of_the_United_States.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">Legislative Triumphs</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for Legislative Triumphs was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ]
          },
          {
            id: 5,
            title: "L5: Selma to Montgomery March & Bloody Sunday",
            duration: "45 min",
            objective: "Analyze the strategic choice of Selma for the voting rights campaign and the impact of 'Bloody Sunday'.",
            slides: [{
                id: 1,
                title: "Bloody Sunday (7 March 1965)",
                points: [
                  <>SNCC and SCLC organize a march from Selma to Montgomery to demand <span className="font-bold text-edexcel-dark">voting rights protection</span>.</>,
                  <>As marchers cross the **Edmund Pettus Bridge**, they are violently attacked by state troopers with tear gas and nightsticks.</>,
                  <>The televised coverage of the violence shocks the nation, leading directly to LBJ's address: <span className="font-serif italic font-bold">"And we shall overcome"</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                narrationScript: "In March 1965, activists marched from Selma to Montgomery. As they crossed the Edmund Pettus Bridge, they were met by a wall of Alabama state troopers. Ordered to disperse, the marchers stood in silence. The troopers charged, using tear gas, whips, and nightsticks. The televised brutality of 'Bloody Sunday' horrified the nation. President Johnson went before a joint session of Congress, adopting the movement's slogan: 'And we shall overcome'.",
                visualPrompt: "A dark steel bridge structure spanning a river. A thick cloud of white tear gas filling the center of the bridge. Silhouetted figures in trench coats running through the mist as state troopers in helmets raise nightsticks. Cinematic, dark, high action."
              },
              {
                id: 2,
                title: "The March to Montgomery",
                points: [
                  <>March 1965: Protected by federalized National Guard troops, MLK leads <span className="font-bold text-edexcel-dark">25,000 marchers</span> to the Alabama State Capitol.</>,
                  <>King delivers his address: <i>"How long? Not long. Because the arc of the moral universe is long, but it bends toward justice."</i></>,
                  <>This campaign represents the absolute peak of the <span className="bg-yellow-200 text-black px-1 font-bold">integrated coalition</span> of the civil rights movement.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Brown_v_Board_of_Education_1954.jpg/800px-Brown_v_Board_of_Education_1954.jpg",
                narrationScript: "Two weeks after Bloody Sunday, the march went forward. Protected by federalized National Guard troops, King led twenty-five thousand marchers along the highway to Montgomery. Standing on the steps of the Alabama State Capitol, King delivered a triumphant address, declaring that the arc of the moral universe is long, but it bends toward justice. This was the absolute peak of the integrated, non-violent civil rights movement.",
                visualPrompt: "A wide cinematic shot of a massive crowd of integrated marchers walking arm-in-arm along a wide Southern highway. They are waving American flags under a bright blue sky. Optimistic, powerful, historic."
              },
              {
                id: 3,
                title: "Tactics of Rebellion & State Counter-Measures",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>Popular insurrections during <span className="font-bold text-edexcel-dark">Selma to Montgomery March & Bloody Sunday</span> relied on sudden mass mobilization but frequently suffered from fragmented leadership.</>,
                  <>The state responded with a calculated combination of absolute military force and strategic concessions to divide the opposition.</>,
                  <><b>Exam Focus:</b> Evaluate how the lack of coordination among different activist factions ultimately aided the state's efforts to suppress the movement.</>
                ],
                narrationScript: "Rebellions like those seen during Selma to Montgomery March & Bloody Sunday were fueled by immense public grievances and rapid mass mobilization. However, without centralized coordination, they struggled against the highly organized military apparatus of the state. The government successfully combined violent suppression of radicals with minor concessions to pacify the moderate majority.",
                visualPrompt: "A gritty, smoky street scene at dusk. Silhouettes of desperate citizens standing on makeshift barricades holding flags, illuminated by the warm, dramatic glow of fires. Handheld camera style, high tension.",
                teacherNote: "Ask students to analyze why spontaneous grassroots movements often struggle to defeat organized state military forces without clear leadership."
              }
              ]
          }
        ]
      },
      {
        weekId: 4,
        title: "Week 4: Radicalisation, Expansion, & Obama's Election (1968–2009)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Black Power vs SCLC analysis",
            description: (
              <>
                Create a table comparing the philosophies, methods, and support bases of SCLC (Martin Luther King Jr.) against the Black Panther Party.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Past Paper Essay: Modern Progress",
            description: (
              <>
                <b>"How far do you agree that the election of Barack Obama in 2008 represented the complete achievement of the goals of the 1960s Civil Rights movement?"</b> Write a full thesis and outline three body paragraphs.
              </>
            ),
            link: "https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-3/",
            linkText: "Edexcel A-Level Past Papers",
          }
        ],
        periods: [
          {
            id: 1,
            title: "L1: Factionalism & Black Power (Malcolm X, Black Panthers)",
            duration: "45 min",
            objective: "Analyze the political fracturing of the civil rights movement and the rise of Black Power.",
            slides: [{
                id: 1,
                title: "Malcolm X & Black Nationalism",
                points: [
                  <>Minister <span className="font-bold text-edexcel-dark">Malcolm X</span> articulates Northern frustration, rejecting non-violence in favor of self-defense.</>,
                  <>He advocates for Black pride, economic independence, and separation, famously declaring: <span className="underline decoration-2 text-[#C44D32]">"By any means necessary"</span>.</>,
                  <>His philosophy deeply influences a younger generation of SNCC activists, who pivot to <span className="bg-yellow-200 text-black px-1 font-bold">Black Power</span> under Stokely Carmichael.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Black_Panther_Party_DC_1967.jpg/800px-Black_Panther_Party_DC_1967.jpg",
                narrationScript: "By the mid-1960s, the movement was fracturing. In the Northern ghettos, younger activists grew disillusioned with the slow pace of change. Malcolm X became their voice. Rejecting King's non-violent integration, he championed Black nationalism, self-defense, and pride, famously declaring that Black Americans should defend their freedom by any means necessary. His ideas inspired SNCC to reject white liberal partnerships and pivot to 'Black Power'.",
                visualPrompt: "A close-up black-and-white portrait of Malcolm X, wearing a sharp suit and glasses, speaking passionately at a podium, gesturing with his hand. Warm, high-contrast lighting."
              },
              {
                id: 2,
                title: "The Black Panther Party (1966)",
                points: [
                  <>Founded by Huey Newton and Bobby Seale in Oakland, California, as a <a href="https://en.wikipedia.org/wiki/Black_Panther_Party" target="_blank" className="font-bold underline text-edexcel-dark">militant socialist group</a>.</>,
                  <>They organize armed community patrols against police brutality and run popular <span className="underline decoration-2 text-[#C44D32]">Free Breakfast for Children</span> programs.</>,
                  <>The FBI targets them through **COINTELPRO**, leading to violent police raids and the systematic destruction of their leadership.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Little_Rock_Nine_1957.jpg/800px-Little_Rock_Nine_1957.jpg",
                narrationScript: "In 1966, Huey Newton and Bobby Seale founded the Black Panther Party in Oakland. Dressed in black leather jackets and berets, they organized armed citizens' patrols to monitor police conduct, exercising their second amendment rights. But they also ran vital community programs, feeding thousands of hungry children. The FBI, viewing them as a national security threat, launched the secret COINTELPRO campaign, systematically destroying the Panthers through raids and arrests.",
                visualPrompt: "Three young Black men in black leather jackets, black berets, and dark sunglasses standing in a line. One of them holds a high-contrast Black Panther newspaper. The background is a gritty urban brick wall. Dramatic, cool, structured."
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Declaration_of_the_Rights_of_Man_and_of_the_Citizen_%28French%29.jpg/800px-Declaration_of_the_Rights_of_Man_and_of_the_Citizen_%28French%29.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">Factionalism & Black Power (Malcolm X, Black Panthers)</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for Factionalism & Black Power (Malcolm X, Black Panthers) was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ]
          },
          {
            id: 2,
            title: "L2: Northern Urban Crises & Economic Rights",
            duration: "45 min",
            objective: "Analyze the shifting focus of the civil rights movement from Southern voting rights to Northern urban economic inequality.",
            slides: [{
                id: 1,
                title: "The Watts Riots (1965)",
                points: [
                  <>August 1965: A violent police arrest triggers six days of massive <span className="font-bold text-edexcel-dark">race riots</span> in the Watts neighborhood of Los Angeles.</>,
                  <>The riots expose the deep-seated anger of Northern urban Black Americans over <span className="underline decoration-2 text-[#C44D32]">police brutality, slum housing, and joblessness</span>.</>,
                  <>This signals that Southern legislative victories (Civil Rights Act) did not resolve the systemic economic misery of <span className="bg-yellow-200 text-black px-1 font-bold">Northern ghettos</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                narrationScript: "Five days after the Voting Rights Act was signed, the ghetto of Watts in Los Angeles exploded. A simple police arrest sparked six days of violent riots, requiring the National Guard to restore order. Watts exposed a bitter reality: the legislative victories in the South did not resolve the systemic economic misery of Northern and Western cities, where Black citizens suffered from slum housing, police brutality, and mass unemployment.",
                visualPrompt: "A city street at night. A building in the background is burning, throwing bright orange light across wet asphalt. A military jeep with National Guard troops drives slowly down the street. High contrast, gritty, newsreel aesthetic."
              },
              {
                id: 2,
                title: "King's Chicago Campaign & Poor People's Campaign",
                points: [
                  <>1966: Martin Luther King Jr. moves into a slum apartment in Chicago to launch a campaign against <span className="font-bold text-edexcel-dark">housing discrimination</span>.</>,
                  <>He meets violent white mobs in Chicago suburbs, declaring that the hatred in Illinois was <span className="underline decoration-2 text-[#C44D32]">worse than in Mississippi</span>.</>,
                  <>1968: King launches the **Poor People's Campaign** to demand economic justice for all poor Americans, shortly before his tragic assassination in Memphis.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Marie_Antoinette_Young3.jpg/800px-Marie_Antoinette_Young3.jpg",
                narrationScript: "To address this urban misery, Martin Luther King moved into a Chicago tenement in 1966. He launched a campaign against redlining and housing discrimination. But he met vicious resistance. Marching through white suburbs, King was struck by brickbats, declaring that the hatred in Illinois was more violent than in Mississippi. He realized that civil rights were useless without economic rights, launching the Poor People's Campaign shortly before his assassination in 1968.",
                visualPrompt: "A low-angle shot of Martin Luther King Jr. in a simple overcoat, walking through a crowd of hostile, yelling white counter-protestors who are waving signs. The sky is grey, cold, and overcast. Moody, serious, realistic."
              },
              {
                id: 3,
                title: "Economic Ideology vs. Pragmatic Reality",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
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
            id: 3,
            title: "L3: The Movement Expands: Women & Stonewall",
            duration: "45 min",
            objective: "Analyze how the civil rights movement provided a blueprint and inspiration for Women's and LGBTQ+ liberation.",
            slides: [{
                id: 1,
                title: "Women's Liberation & NOW",
                points: [
                  <>1963: Betty Friedan publishes <i>The Feminine Mystique</i>, exposing the dissatisfaction of housewives and launching <span className="font-bold text-edexcel-dark">second-wave feminism</span>.</>,
                  <>Activists found the **National Organization for Women (NOW)** to fight employment discrimination and demand equal pay.</>,
                  <>Despite securing **Title IX** in 1972, the campaign faces a conservative backlash led by Phyllis Schlafly, defeating the <span className="bg-yellow-200 text-black px-1 font-bold">Equal Rights Amendment (ERA)</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Black_Panther_Party_DC_1967.jpg/800px-Black_Panther_Party_DC_1967.jpg",
                narrationScript: "The civil rights movement inspired other marginalized groups. In 1963, Betty Friedan's 'The Feminine Mystique' sparked second-wave feminism, challenging traditional gender roles. Reformers founded the National Organization for Women to fight job discrimination. Feminists won major legal battles, but faced a powerful conservative counter-movement led by Phyllis Schlafly, who successfully blocked the ratification of the Equal Rights Amendment.",
                visualPrompt: "A group of women marching down a wide city avenue, carrying a massive banner that reads 'EQUAL RIGHTS AMENDMENT NOW'. They are smiling, wearing 70s clothing. Bright, optimistic, active."
              },
              {
                id: 2,
                title: "The Stonewall Inn Riots (1969)",
                points: [
                  <>28 June 1969: A routine police raid on the <a href="https://en.wikipedia.org/wiki/Stonewall_riots" target="_blank" className="font-black underline text-edexcel-dark">Stonewall Inn</a>, a gay bar in Greenwich Village, triggers six days of violent protests.</>,
                  <>Led by trans women of color (e.g., **Marsha P. Johnson**), the riots serve as the catalyst for the modern Gay Liberation movement.</>,
                  <>Activists adopt the direct action tactics of the civil rights movement, establishing the <span className="bg-gray-200 text-black px-1 font-bold">Gay Liberation Front</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Little_Rock_Nine_1957.jpg/800px-Little_Rock_Nine_1957.jpg",
                narrationScript: "In June 1969, the LGBTQ+ community stood up. A routine police raid on the Stonewall Inn, a gay bar in New York, provoked a riot. Led by trans women of color like Marsha P. Johnson, the community fought back against police harassment. The Stonewall Riots lasted six days, transforming the gay rights movement from a silent struggle into a loud, international campaign for liberation, heavily utilizing the direct action tactics of the Black civil rights movement.",
                visualPrompt: "A street in Greenwich Village at night. The neon sign of the 'Stonewall Inn' glowing pink. A crowd of diverse young people gathered in front, holding hands and banners under warm streetlights. Vibrant, proud, historic."
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">The Movement Expands: Women & Stonewall</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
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
            id: 4,
            title: "L4: The Conservative Backlash & Rollback",
            duration: "45 min",
            objective: "Analyze the political backlash against civil rights reforms and the transition of race relations under Nixon and Reagan.",
            slides: [{
                id: 1,
                title: "Nixon & The 'Southern Strategy'",
                points: [
                  <>President Richard Nixon deploys the <span className="font-bold text-edexcel-dark">Southern Strategy</span>, using coded 'law and order' messaging to attract conservative Southern white voters.</>,
                  <>His administration opposes federal **Busing** programs designed to integrate public schools in Northern cities.</>,
                  <>The Supreme Court shifts conservative under Chief Justice Burger, placing limits on desegregation in <span className="bg-yellow-200 text-black px-1 font-bold">Milliken v. Bradley (1974)</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                narrationScript: "A powerful political backlash was rising. In 1968, Richard Nixon won the presidency by deploying the Southern Strategy. Using coded phrases like 'law and order', he attracted conservative white voters who felt the civil rights movement had gone too far. Nixon opposed school busing programs, and his conservative Supreme Court appointees began placing limits on federal integration programs, ending the era of rapid legislative progress.",
                visualPrompt: "Richard Nixon standing at a presidential podium, speaking into a cluster of vintage microphones. The lighting is crisp, official, and slightly cold, emphasizing executive power and political transition."
              },
              {
                id: 2,
                title: "Reaganomics & The Affirmative Action Debate",
                points: [
                  <>The 1980s see intense legal battles over <span className="font-bold text-edexcel-dark">Affirmative Action</span> and accusations of 'reverse discrimination'.</>,
                  <>**Regents of the University of California v. Bakke (1978):** Supreme Court outlaws strict racial quotas but allows race as a <span className="underline decoration-2 text-edexcel-dark">factor in admissions</span>.</>,
                  <>The Reagan administration slashes funding for federal civil rights agencies, shifting focus to <span className="bg-gray-200 text-black px-1 font-bold">individual effort rather than state intervention</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Korean_War_1950-1953.jpg/800px-Korean_War_1950-1953.jpg",
                narrationScript: "In the 1980s, the battleground shifted to affirmative action. In the landmark Bakke decision, the Supreme Court ruled that while strict racial quotas were unconstitutional, race could still be used as a factor in college admissions. The Reagan administration embraced this conservative shift, cutting the budgets of federal civil rights agencies and arguing that economic deregulation and individual effort, rather than government programs, were the path forward.",
                visualPrompt: "A pristine university library. A stack of law books on a mahogany table, topped by a daily newspaper with the headline 'Supreme Court Rules on Bakke Case'. Focused, clean, academic lighting."
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Declaration_of_the_Rights_of_Man_and_of_the_Citizen_%28French%29.jpg/800px-Declaration_of_the_Rights_of_Man_and_of_the_Citizen_%28French%29.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">The Conservative Backlash & Rollback</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for The Conservative Backlash & Rollback was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ]
          },
          {
            id: 5,
            title: "L5: Political Milestones: From Jackson to Obama",
            duration: "45 min",
            objective: "Trace the political progress of Black Americans culminating in the election of the first Black president in 2008.",
            slides: [{
                id: 1,
                title: "Jesse Jackson & The Rainbow Coalition",
                points: [
                  <>1984 & 1988: Civil Rights veteran <span className="font-bold text-edexcel-dark">Jesse Jackson</span> launches historic campaigns for the Democratic presidential nomination.</>,
                  <>He builds the **Rainbow Coalition**, uniting Black, Latino, progressive white, and working-class voters under a <span className="underline decoration-2 text-[#C44D32]">progressive economic platform</span>.</>,
                  <>Although he does not win the nomination, he registers millions of new voters, proving the viability of a <span className="bg-yellow-200 text-black px-1 font-bold">minority presidential candidate</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Nullification_Crisis.jpg/800px-Nullification_Crisis.jpg",
                narrationScript: "Black political ambitions expanded. In 1984 and 1988, Jesse Jackson launched historic presidential campaigns. He built the Rainbow Coalition, bringing together minorities, family farmers, and progressives. Jackson won millions of votes and registered millions of new minority voters, proving that a Black presidential candidate could build a highly viable national coalition, paving the way for future success.",
                visualPrompt: "A energetic political convention hall. Jesse Jackson standing at a podium, hands raised in a victory V-sign, surrounded by a diverse crowd of cheering delegates waving signs 'Jackson 88'. Bright, colorful, dynamic."
              },
              {
                id: 2,
                title: "The Election of Barack Obama (2008)",
                points: [
                  <>November 2008: <a href="https://en.wikipedia.org/wiki/Barack_Obama" target="_blank" className="font-black underline text-edexcel-dark">Barack Obama</a> is elected as the first African American President of the United States.</>,
                  <>His victory is viewed as a monumental historic milestone, fully <span className="underline decoration-2 text-[#C44D32]">43 years after the Voting Rights Act</span>.</>,
                  <>A complex legacy: While a massive symbolic triumph, his presidency also exposes ongoing <span className="bg-gray-200 text-black px-1 font-black">racial polarization and systemic inequalities</span> in America.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Little_Rock_Nine_1957.jpg/800px-Little_Rock_Nine_1957.jpg",
                narrationScript: "In November 2008, the ultimate political milestone was reached. Forty-three years after the Voting Rights Act, Barack Obama was elected as the first African American President. His victory was a spectacular, emotional triumph for the civil rights movement, celebrated by veterans who had marched at Selma. Yet, his presidency also revealed the enduring power of racial polarization, demonstrating that while symbolic barriers had fallen, the systemic struggle for equality continued.",
                visualPrompt: "A giant stage at night under brilliant white searchlights. A diverse, emotional crowd of thousands looking up as a tall man in a dark suit walks toward the podium, waving. Confetti falling, majestic, deeply emotional, historic."
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Constitution_of_the_United_States.jpg/800px-Constitution_of_the_United_States.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">Political Milestones: From Jackson to Obama</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for Political Milestones: From Jackson to Obama was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ]
          }
        ]
      }
    ]
};
