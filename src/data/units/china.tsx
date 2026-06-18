import { ReactNode } from "react";

export const chinaData = {
    title: "Paper 2: Mao's China 1949–76",
    weeks: [
      {
        weekId: 1,
        title: "Week 1: Consolidation of Power (1949-57)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Concept Map: Terror vs. Support",
            description: (
              <>
                Create a flowchart detailing the early campaigns: Agrarian Reform Law, Suppress Counter-Revolutionaries, and Three/Five Antis.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Past Paper Essay: Consolidation",
            description: (
              <>
                <b>"How far do you agree that the Chinese Communist Party's consolidation of power in the years 1949–57 was primarily achieved through terror and repression?"</b> Write your introduction and 2 paragraphs.
              </>
            ),
            link: "https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-2/",
            linkText: "Edexcel A-Level Past Papers",
          },
        ],
        periods: [
          {
            id: 1,
            title: "L1: State Reconstruction & New Democracy",
            duration: "45 min",
            objective: "Analyze the economic and political strategy of 'New Democracy' in reconstructing a broken state.",
            slides: [
              {
                id: 1,
                title: "The Broken State of 1949",
                points: [
                  <>In 1949, China was in absolute ruins after decades of <span className="font-bold text-edexcel-dark">warlordism, Japanese occupation, and Civil War</span>.</>,
                  <>The economy was paralyzed by <span className="bg-yellow-200 text-black px-1 font-bold">extreme hyperinflation</span>, with agricultural and industrial output at historic lows.</>,
                  <>Mao realized that imposing hardline Marxist policies instantly would cause a total <a href="https://en.wikipedia.org/wiki/Economic_history_of_China_(1949%E2%80%93present)" target="_blank" className="font-bold underline text-[#C44D32]">economic collapse</a>.</>
                ],
                teacherNote: "Set the scene: emphasize that victory was political, but practically they inherited a ruined nation.",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                narrationScript: "In October 1949, Mao Zedong stood atop Tiananmen Gate to proclaim the People's Republic. But behind the banners lay a broken nation. Decades of warlordism, Japanese invasion, and civil war had reduced major cities to rubble. Hyperinflation had destroyed the currency, agricultural production was at a standstill, and the transport network was completely shattered. Pragmatic survival was the first, urgent order of business.",
                visualPrompt: "A desaturated, gritty cinematic shot of a ruined Chinese city street in 1949. Overturned carts, shattered brick buildings, and weary civilians in traditional cotton tunics walking through dust. Warm sunlight breaks through smoke, casting long, dramatic shadows."
              },
              {
                id: 2,
                title: "Mao's 'New Democracy'",
                points: [
                  <>To prevent collapse, Mao proposed a transitional phase called <span className="underline decoration-2 text-edexcel-dark">New Democracy</span>.</>,
                  <>The state tolerated "national capitalists" whose businesses were <span className="bg-yellow-200 text-black px-1 font-bold">vital for immediate reconstruction</span>.</>,
                  <>It officially represented a coalition of four classes: <span className="font-bold text-edexcel-dark">workers, peasants, petty bourgeoisie, and national bourgeoisie</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Red_Guards_1966.jpg/800px-Red_Guards_1966.jpg",
                narrationScript: "Mao's solution was an ideological compromise called 'New Democracy'. Instead of executing all business owners, the CCP tolerated 'national capitalists' who had not supported the Nationalists. By allowing these private factories and banks to operate, the Party secured the expertise needed to stabilize the currency and rebuild vital infrastructure.",
                visualPrompt: "A lively, bustling Chinese printing house or textile factory. Modern machinery running, with workers in blue caps, and a manager in a Western-style vest examining fabrics alongside a military official. Cinematic, warm sepia tones, optimistic and active."
              },
              {
                id: 3,
                title: "The CPPCC and Common Program",
                points: [
                  <>September 1949: The <a href="https://en.wikipedia.org/wiki/Chinese_People%27s_Political_Consultative_Conference" target="_blank" className="font-black underline text-[#C44D32]">CPPCC</a> meets to draft a temporary constitution.</>,
                  <>The resulting <b>Common Program</b> declared equal rights for women and guaranteed <span className="underline decoration-2 text-edexcel-dark">religious freedom</span>.</>,
                  <>However, all state institutions were designed under the principle of <span className="bg-gray-200 text-black px-1 font-bold">Democratic Centralism</span>, ensuring absolute CCP control.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                narrationScript: "In September 1949, the Party convened the Chinese People's Political Consultative Conference. They drafted the 'Common Program', a temporary constitution that guaranteed civil rights, women's equality, and freedom of belief. But beneath this democratic facade lay absolute Leninist control: the state was to be ruled by Democratic Centralism, meaning all power ultimately flowed from Mao's Politburo.",
                visualPrompt: "A grand, high-ceilinged assembly hall. Hundreds of delegates in mismatched attire—some in peasant clothes, others in suits, and many in military green uniforms—seated in rows, looking up at a massive, red-draped stage decorated with a golden wheat and cog seal. Dramatic theatrical lighting."
              }
            ]
          },
          {
            id: 2,
            title: "L2: Administrative Control & 1954 Constitution",
            duration: "45 min",
            objective: "Examine the establishment of the 1954 Constitution and the institutionalization of the one-party state.",
            slides: [{
                id: 1,
                title: "The 1954 Constitution",
                points: [
                  <>1954: The PRC promulgates its first official <span className="font-bold text-edexcel-dark">Constitution</span>, cementing the transition toward pure socialism.</>,
                  <>The National People's Congress is established as the supreme body, but acts merely as a <span className="bg-yellow-200 text-black px-1 font-bold">rubber stamp</span> for CCP decisions.</>,
                  <>The country is divided into six regional bureaus, dominated by military commanders to <span className="underline decoration-2 text-edexcel-dark">crush local resistance</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Declaration_of_Independence_%281819%29_by_John_Trumbull.jpg/800px-Declaration_of_Independence_%281819%29_by_John_Trumbull.jpg",
                narrationScript: "By 1954, the transitional phase was ending. The Party promulgated its first official Constitution, formally making China a single-party socialist state. The newly created National People's Congress was presented as the supreme democratic body, but in reality, it acted as a loyal rubber stamp for the Communist Party, legalizing a highly centralized dictatorship.",
                visualPrompt: "Close-up of a crisp, white booklet with a vibrant red cover displaying the gold emblem of the PRC. The book is held by hands in white cotton gloves. The background is a clean, modern marble legislative chamber. Sharp focus, cinematic symmetry."
              },
              {
                id: 2,
                title: "The Party's Shadow Administration",
                points: [
                  <>A parallel shadow system is created: every government post has a matching, more powerful <span className="font-bold text-edexcel-dark">CCP cadre</span>.</>,
                  <>Party membership grows dramatically from 4.5 million in 1949 to <span className="underline decoration-2 text-[#C44D32]">over 12 million</span> by 1957.</>,
                  <>Loyalty is enforced through personal dossiers (<b>Dang'an</b>), tracking every citizen's political purity.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                narrationScript: "To ensure absolute obedience, the Party established a shadow administration. Every government official, university dean, and factory manager was shadowed by a loyal Party cadre who wielded the real decision-making power. Loyalty was monitored through the Dang'an—a secret personal file kept on every citizen, tracking their political background, family class, and loyalty to the state.",
                visualPrompt: "A dark, cramped archives room filled with floor-to-ceiling wooden shelves packed with thousands of thin brown paper dossiers tied with string. A single hanging bulb casts harsh, dramatic shadows, capturing a claustrophobic bureaucratic environment."
              },
              {
                id: 3,
                title: "Constitutional Legitimacy & Power Realities",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Constitution_of_the_United_States.jpg/800px-Constitution_of_the_United_States.jpg",
                points: [
                  <>Establishing the formal legal framework for <span className="font-bold text-edexcel-dark">Administrative Control & 1954 Constitution</span> was essential for state legitimacy, but actual control remained highly centralized.</>,
                  <>Regional administrations and military commands often worked parallel to civil structures, overriding constitutional provisions during crises.</>,
                  <><b>Exam Focus:</b> Always contrast de jure democratic structures with de facto centralized control in your essay analysis of this period.</>
                ],
                narrationScript: "While establishing a formal constitution or treaty for Administrative Control & 1954 Constitution was crucial for state legitimacy, the political reality of power was highly centralized. Shadow administrations and military commanders bypassed formal channels during crises, ensuring that decisions were strictly dictated by the center.",
                visualPrompt: "A high-contrast cinematic shot of a grand legislative chamber with a single glowing document sitting on a dark wood podium. Sharp spotlighting, creating long, imposing shadows in the empty hall.",
                teacherNote: "Guide students to evaluate the difference between the theoretical democratic rights in this phase and the practical execution of state authority."
              }
              ]
          },
          {
            id: 3,
            title: "L3: PLA Control & Reunification Campaigns",
            duration: "45 min",
            objective: "Evaluate the role of the PLA in securing China's borders and enforcing territorial integration.",
            slides: [{
                id: 1,
                title: "The People's Liberation Army (PLA)",
                points: [
                  <>The <a href="https://en.wikipedia.org/wiki/People%27s_Liberation_Army" target="_blank" className="font-black underline text-[#C44D32]">PLA</a> is the bedrock of Mao's power, operating under the principle: <i>"Political power grows out of the barrel of a gun"</i>.</>,
                  <>It is used as a powerful tool of <span className="underline decoration-2 text-edexcel-dark">social integration</span>, building roads, digging canals, and farming borderlands.</>,
                  <>Strict discipline is enforced, creating a highly effective <span className="bg-yellow-200 text-black px-1 font-bold">propaganda model</span> of heroic, self-sacrificing soldiers.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                narrationScript: "The absolute bedrock of the new regime was the People's Liberation Army. Mao famously wrote that political power grows from the barrel of a gun, but he added that the Party must always control the gun. The PLA was used not just for combat, but as a vast labor force that constructed railways, dug canals, and cleared borderlands, serving as a powerful propaganda model of revolutionary discipline.",
                visualPrompt: "A wide, epic cinematic shot of thousands of Chinese soldiers in simple olive green uniforms with red stars on their caps, working together in a vast, muddy river basin to build a massive timber dam. Dynamic movement, inspiring, socialist-realist style."
              },
              {
                id: 2,
                title: "The 'Reunification' Campaigns (1950)",
                points: [
                  <>Mao launches aggressive campaigns to reclaim historic imperial borders: <span className="font-bold text-edexcel-dark">Guangdong, Xinjiang, and Tibet</span>.</>,
                  <>In Xinjiang, Han Chinese migrations are organized to permanently dilute the local <span className="underline decoration-2 text-[#C44D32]">Uighur population</span>.</>,
                  <>In October 1950, the PLA invades Tibet, rapidly defeating the small Tibetan army and imposing the <span className="bg-gray-200 text-black px-1 font-bold">17-Point Agreement</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                narrationScript: "In 1950, Mao ordered the PLA to secure China's imperial borders through the 'Reunification Campaigns'. The military occupied Xinjiang, establishing state-run farms and settling millions of Han Chinese to integrate the region. In October, the PLA invaded Tibet. Defeating the small local army, the CCP forced Tibet to sign the seventeen-point agreement, annexing the region and forcing the young Dalai Lama into a tense political compromise.",
                visualPrompt: "A high-altitude, epic mountain landscape showing a column of soldiers marching along a narrow dirt track winding up the snow-dusted Himalayan peaks. Majestic, cold, dramatic lighting, capturing the raw scale of the military expedition."
              },
              {
                id: 3,
                title: "Strategic Consolidation & Border Security",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>Military campaigns for <span className="font-bold text-edexcel-dark">PLA Control & Reunification Campaigns</span> served a dual purpose: securing geographic borders and enforcing political integration.</>,
                  <>The army functioned as a vast labor force for infrastructure development and a powerful tool for social propaganda.</>,
                  <><b>Exam Focus:</b> Examine how the regime successfully exploited external military threats to justify crushing internal political dissent.</>
                ],
                narrationScript: "The military operations surrounding PLA Control & Reunification Campaigns were crucial for both external security and domestic control. The army was utilized as a massive workforce to construct infrastructure and integrate remote borderlands, while serving as a powerful propaganda symbol of revolutionary discipline to deter any domestic opposition.",
                visualPrompt: "An epic, high-angle panoramic shot of a military column marching along a narrow, snow-dusted mountain trail. Cold, majestic lighting, capturing the raw scale and extreme difficulty of the terrain.",
                teacherNote: "Emphasize how external wars are historically utilized by regimes to foster national unity and brand internal political critics as traitors."
              }
              ]
          },
          {
            id: 4,
            title: "L4: Land Reform & Mass Suppression",
            duration: "45 min",
            objective: "Analyze the Agrarian Reform Law of 1950 and the violent suppression of counter-revolutionaries.",
            slides: [{
                id: 1,
                title: "Agrarian Reform Law (1950)",
                points: [
                  <>June 1950: The government passes the <span className="font-bold text-edexcel-dark">Agrarian Reform Law</span> to legally abolish the rural 'feudal' landlord class.</>,
                  <>Peasants are organized into active associations to seize and redistribute landlord property and livestock <span className="underline decoration-2 text-[#C44D32]">by force</span>.</>,
                  <>The campaign deliberately fosters collective violence, forcing peasants to participate in <span className="bg-yellow-200 text-black px-1 font-bold">struggle meetings</span> against their former lords.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                narrationScript: "In 1950, the CCP passed the Agrarian Reform Law. This was not a peaceful transfer of land. The Party sent work teams into villages to classify the population. They organized peasant associations, deliberately stirring up ancient class hatreds. Peasants were urged to stand up and publicly accuse their landlords in mass 'struggle meetings', forcing the rural population to actively participate in the violence of the revolution.",
                visualPrompt: "A dusty, sun-drenched village square. A large crowd of peasants in simple blue clothing surrounding a raised wooden platform. On the platform, a humbled man in silk robes bows his head as an animated peasant points an accusing finger at him. High emotional tension, cinematic realism."
              },
              {
                id: 2,
                title: "Campaign to Suppress Counter-Revolutionaries",
                points: [
                  <>Coinciding with the Korean War (1950), Mao launches a campaign to eliminate all <span className="font-bold text-edexcel-dark">internal spies and saboteurs</span>.</>,
                  <>Strict execution quotas are issued to local officials (often set at <span className="underline decoration-2 text-[#C44D32]">1 in 1000 citizens</span>).</>,
                  <>Between 700,000 and 2 million 'class enemies' are executed in massive, public, highly orchestrated <span className="bg-gray-200 text-black px-1 font-black">accusation rallies</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                narrationScript: "Using the Korean War as a patriotic shield, Mao launched the Campaign to Suppress Counter-Revolutionaries in 1950. The target was anyone suspected of Nationalist sympathies. Mao issued strict execution quotas. In massive, terrifying public rallies, hundreds of thousands were accused, sentenced, and executed. The campaign successfully crushed all active domestic opposition, cementing an atmosphere of absolute political terror.",
                visualPrompt: "A dark stadium at night. High-contrast spotlights illuminate a group of guards holding rifles, standing on a dirt field before a massive crowd of spectators. Moody, dramatic, chilling historical atmosphere."
              },
              {
                id: 3,
                title: "Ideological Cleansing & Social Coercion",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>Mass campaigns during <span className="font-bold text-edexcel-dark">Land Reform & Mass Suppression</span> were carefully designed to systematically identify, terrorize, and eliminate political opponents.</>,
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
            id: 5,
            title: "L5: The Antis Campaigns & Intellectual purge",
            duration: "45 min",
            objective: "Analyze the Three-Antis and Five-Antis campaigns and the purging of the intellectual class.",
            slides: [{
                id: 1,
                title: "Three/Five Antis Campaigns",
                points: [
                  <><b>Three-Antis (1951):</b> Targets <span className="font-bold text-edexcel-dark">corruption, waste, and obstructionist bureaucracy</span> within the Party itself.</>,
                  <><b>Five-Antis (1952):</b> Targets the private business class (bribery, tax evasion, theft of state property, industrial spying).</>,
                  <>Business owners are subjected to intense psychological torture, public shaming, and forced to sign <span className="bg-yellow-200 text-black px-1 font-bold">colossal financial confessions</span>, breaking their power.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                narrationScript: "In 1951, the target shifted to the cities. The Three-Antis Campaign purged corrupt party bureaucrats. The following year, the Five-Antis Campaign targeted private business owners. Accused of tax evasion and bribery, prominent merchants and industrialists were subjected to humiliating public struggle meetings, massive fines, and psychological pressure. Dozens leaped from high-rise buildings in despair. The campaigns effectively broke the independent business class, transferring economic control to the state.",
                visualPrompt: "A high-ceilinged office in Shanghai. A middle-aged businessman in a rumpled suit, sweating under harsh desk lamp light, surrounded by young cadres in green uniforms shouting and waving notebooks. High-contrast office drama."
              },
              {
                id: 2,
                title: "Hundred Flowers & Anti-Rightist Campaign",
                points: [
                  <>1956: Mao encourages open criticism of the party under the slogan: <span className="underline decoration-2 text-edexcel-dark">"Let a hundred flowers bloom"</span>.</>,
                  <>Shocked by the volume and intensity of criticism, Mao launches a savage <span className="font-black text-[#C44D32]">Anti-Rightist Campaign (1957)</span>.</>,
                  <>Over 500,000 intellectuals, writers, and students are branded 'Rightists', sent to re-education camps, or <span className="bg-gray-200 text-black px-1 font-bold">politically silenced forever</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Cultural_Revolution_poster_1967.jpg/800px-Cultural_Revolution_poster_1967.jpg",
                narrationScript: "In 1956, Mao launched the Hundred Flowers Campaign, inviting intellectuals to criticize the Party. But the dam broke. Shocked by the volume of anger, Mao slammed the door shut. He launched the Anti-Rightist Campaign, claiming he had merely lured the snakes out of their holes. Over five hundred thousand writers, scientists, and students were sent to labor camps or silenced. This purged the country's intellectual core, leaving no one who dared to offer expert advice during the economic catastrophes that followed.",
                visualPrompt: "A quiet, dark library study. An empty desk with a single, open notebook where ink has run across a sheet of paper. Outside, through a window, a group of young students in military uniform are loading books onto a bonfire. Somber, intellectual tragedy."
              },
              {
                id: 3,
                title: "Ideological Cleansing & Social Coercion",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>Mass campaigns during <span className="font-bold text-edexcel-dark">The Antis Campaigns & Intellectual purge</span> were carefully designed to systematically identify, terrorize, and eliminate political opponents.</>,
                  <>The state established absolute compliance through a shadow network of cadres and secret dossiers tracking every citizen's loyalty.</>,
                  <><b>Exam Focus:</b> Evaluate how the state successfully utilized public participation and shaming to make ordinary citizens complicit in terror.</>
                ],
                narrationScript: "To maintain absolute compliance, the state engineered massive, highly public campaigns of terror and shaming. By forcing ordinary citizens to participate in public accusations and struggle meetings, the regime successfully destroyed the social trust required to form any collective political resistance.",
                visualPrompt: "A dark, wood-paneled archive room filled with floor-to-ceiling rows of old brown paper dossiers. A single, harsh bare bulb hangs from the ceiling, casting long, sharp shadows. Claustrophobic, high tension.",
                teacherNote: "Analyze the psychology of public denunciation. How does forcing citizens to accuse their neighbors or colleagues prevent the formation of opposition groups?"
              }
              ]
          }
        ]
      },
      {
        weekId: 2,
        title: "Week 2: Agriculture and Industry (1950-62)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "First Five-Year Plan Analysis",
            description: (
              <>
                Create a comparative chart showing the targets, successes, and limitations of the First Five-Year Plan versus the Great Leap Forward.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Past Paper Essay: Great Leap Forward",
            description: (
              <>
                <b>"How accurate is it to say that the Great Leap Forward was a total economic and human disaster for China?"</b> Write a comprehensive essay plan detailing agricultural failure, backyard furnaces, and the political atmosphere.
              </>
            ),
            link: "https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-2/",
            linkText: "Edexcel A-Level Past Papers",
          }
        ],
        periods: [
          {
            id: 1,
            title: "L1: Early Rural Collectivisation",
            duration: "45 min",
            objective: "Trace the transition of Chinese agriculture from peasant ownership to collective farming.",
            slides: [{
                id: 1,
                title: "From Land Reform to Mutual Aid Teams",
                points: [
                  <>Though land reform gave land to individual peasants, they lacked <span className="font-bold text-edexcel-dark">tools, seeds, and draft animals</span> to farm efficiently.</>,
                  <>To boost efficiency, the Party introduces <span className="bg-yellow-200 text-black px-1 font-bold">Mutual Aid Teams (MATs)</span>, pooling resources while respecting private ownership.</>,
                  <>By 1952, over <span className="underline decoration-2 text-edexcel-dark">40% of peasant households</span> are organized into MATs.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/CHINA_1949_PLA_in_Tiananmen.jpg/800px-CHINA_1949_PLA_in_Tiananmen.jpg",
                narrationScript: "Following land reform, the peasant dream was short-lived. Individual plots were too small to be efficient, and peasants lacked draft animals and tools. The CCP introduced a step-by-step collectivization. First, Mutual Aid Teams pooled tools and animals among a few families. Because private ownership was respected, these MATs were highly popular and boosted early food output.",
                visualPrompt: "A sunlit field in rural China. A group of cooperative peasants laughing and sharing a wooden wheelbarrow. In the background, water buffalo tilling lush green rice paddies. Warm, positive agricultural setting."
              },
              {
                id: 2,
                title: "Agricultural Producers' Cooperatives (APCs)",
                points: [
                  <>1953: The state forces a shift to <span className="font-bold text-edexcel-dark">APCs</span> (Agricultural Producers' Cooperatives), pooling land into larger units.</>,
                  <>Peasants receive dividends based on their land contribution, but <span className="underline decoration-2 text-[#C44D32]">state requisition pressure</span> increases.</>,
                  <>1955: Mao overrides moderate colleagues, ordering a rapid, forced <span className="bg-gray-200 text-black px-1 font-bold">collectivization of the entire countryside</span> by 1956.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                narrationScript: "By 1953, the Party pushed further, introducing Agricultural Producers' Cooperatives. Here, land was pooled into collective farms, and peasants received dividends. But in 1955, fearing a slow transition would create rural capitalists, Mao ignored his moderate colleagues. He ordered a massive, immediate forced collectivization. Within a year, ninety-six percent of peasants were swept into state-controlled collectives, ending private land ownership.",
                visualPrompt: "A wide panoramic shot of an expansive, unified wheat field without fences or boundaries, moving under a breeze. A large sign with red characters stands in the middle, representing the new collective boundary. Majestic but controlled."
              },
              {
                id: 3,
                title: "Economic Ideology vs. Pragmatic Reality",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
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
            title: "L2: Industrial Modernisation (1st Five-Year Plan)",
            duration: "45 min",
            objective: "Analyze the achievements and limitations of the Soviet-modeled First Five-Year Plan.",
            slides: [{
                id: 1,
                title: "The First Five-Year Plan (1953-57)",
                points: [
                  <>Mao adopts the <span className="font-bold text-edexcel-dark">Soviet model</span> of rapid heavy industrialization, prioritizing steel, coal, chemicals, and electricity.</>,
                  <>The plan is financed by high agricultural requisitions, effectively <span className="underline decoration-2 text-[#C44D32]">squeezing the peasantry</span> to pay for the cities.</>,
                  <>The results are a massive success: steel production rises from 1.3 million tons to <span className="bg-yellow-200 text-black px-1 font-bold">5.3 million tons</span> by 1957.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Liu_Shaoqi_and_Mao_1950s.jpg/800px-Liu_Shaoqi_and_Mao_1950s.jpg",
                narrationScript: "In 1953, Mao launched the First Five-Year Plan, following the Soviet model of heavy industry. The plan focused entirely on steel, coal, and chemicals, funded by requisitioning grain from the countryside to feed the cities. The industrial output was impressive—coal and steel production surged, new industrial cities arose in the northeast, and massive bridge projects spanned the Yangtze River.",
                visualPrompt: "A spectacular, active steel mill at night. Liquid orange metal flowing into molds, casting bright sparks. Towering machinery, high contrast industrial lighting, dramatic silhouette of a crane in the background."
              },
              {
                id: 2,
                title: "Sino-Soviet Cooperation",
                points: [
                  <>The Soviet Union provides vital technical aid, sending <span className="underline decoration-2 text-edexcel-dark">10,000 industrial experts</span> to train Chinese engineers.</>,
                  <>China is granted <span className="font-bold text-edexcel-dark">300 million USD in loans</span>, though this creates a heavy national debt to Moscow.</>,
                  <>The ideological price: China is bound to Soviet technical designs, creating tension that eventually led to the <span className="bg-gray-200 text-black px-1 font-black">Sino-Soviet Split</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Truman_Doctrine_Truman_signing.jpg/800px-Truman_Doctrine_Truman_signing.jpg",
                narrationScript: "This industrial miracle was heavily backed by Moscow. The Soviet Union sent ten thousand technical experts, provided detailed factory blueprints, and granted a three hundred million dollar loan. But this aid was not free. Mao resented the high interest rates and the arrogant attitude of Soviet advisors. The growing tension laid the seeds for the explosive Sino-Soviet Split.",
                visualPrompt: "A bright laboratory or engineering room. A Chinese engineer and a Soviet technician in white lab coats pointing at a large blue technical blueprint rolled out on a table. Clean, bright, industrial progress theme."
              },
              {
                id: 3,
                title: "Strategic Consolidation & Border Security",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>Military campaigns for <span className="font-bold text-edexcel-dark">Industrial Modernisation (1st Five-Year Plan)</span> served a dual purpose: securing geographic borders and enforcing political integration.</>,
                  <>The army functioned as a vast labor force for infrastructure development and a powerful tool for social propaganda.</>,
                  <><b>Exam Focus:</b> Examine how the regime successfully exploited external military threats to justify crushing internal political dissent.</>
                ],
                narrationScript: "The military operations surrounding Industrial Modernisation (1st Five-Year Plan) were crucial for both external security and domestic control. The army was utilized as a massive workforce to construct infrastructure and integrate remote borderlands, while serving as a powerful propaganda symbol of revolutionary discipline to deter any domestic opposition.",
                visualPrompt: "An epic, high-angle panoramic shot of a military column marching along a narrow, snow-dusted mountain trail. Cold, majestic lighting, capturing the raw scale and extreme difficulty of the terrain.",
                teacherNote: "Emphasize how external wars are historically utilized by regimes to foster national unity and brand internal political critics as traitors."
              }
              ]
          },
          {
            id: 3,
            title: "L3: The Communes Movement",
            duration: "45 min",
            objective: "Analyze the launch of the Great Leap Forward and the restructuring of rural life into People's Communes.",
            slides: [{
                id: 1,
                title: "The Great Leap Forward (1958)",
                points: [
                  <>Mao launches the <span className="font-bold text-edexcel-dark">Great Leap Forward</span>, aiming to overtake Great Britain in steel production within 15 years.</>,
                  <>Mao rejects the slow Soviet model, choosing to mobilize China's massive population to develop <span className="bg-yellow-200 text-black px-1 font-bold">agriculture and industry simultaneously</span>.</>,
                  <>He relies on revolutionary enthusiasm ('Red over Expert'), deliberately sidelining professional economists and <span className="underline decoration-2 text-[#C44D32]">technical experts</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/CHINA_1949_PLA_in_Tiananmen.jpg/800px-CHINA_1949_PLA_in_Tiananmen.jpg",
                narrationScript: "Impatient with the slow pace of economic growth, Mao launched the Great Leap Forward in 1958. He boasted that China would surpass Great Britain in steel production in fifteen years. He abandoned the cautious, expert-led Soviet planning. Instead, he relied on the sheer muscle and revolutionary willpower of China's six hundred million peasants, prioritizing political purity, 'Red', over technical expertise, 'Expert'.",
                visualPrompt: "A massive, energetic propaganda-style scene. Hundreds of peasants in red scarves and blue overalls marching forward with shovels and pickaxes, silhouetted against a brilliant yellow and orange rising sun. Highly stylized, dynamic graphic style."
              },
              {
                id: 2,
                title: "People's Communes",
                points: [
                  <>Peasants are organized into vast <a href="https://en.wikipedia.org/wiki/People%27s_commune" target="_blank" className="font-black underline text-[#C44D32]">People's Communes</a>, averaging 5,000 households each.</>,
                  <>All private property, private garden plots, and livestock are <span className="underline decoration-2 text-[#C44D32]">completely abolished</span>.</>,
                  <>Life is fully militarized: peasants sleep in barracks, eat in communal mess halls, and work in organized labor brigades.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Liu_Shaoqi_and_Mao_1950s.jpg/800px-Liu_Shaoqi_and_Mao_1950s.jpg",
                narrationScript: "The countryside was completely revolutionized. The Party merged collectives into massive People's Communes of twenty-five thousand people. In these communes, all private property was abolished. Private plots were seized, cooking pots were melted down, and families were forced to eat in communal mess halls. Life was militarized, with peasants marched to the fields in organized brigades to work grueling sixteen-hour days.",
                visualPrompt: "A sprawling communal dining hall. Thousands of identical wooden tables where families in simple blue clothing eat out of metal bowls. The room is vast, industrial, and highly structured. Stark lighting, high uniformity."
              },
              {
                id: 3,
                title: "Strategic Consolidation & Border Security",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>Military campaigns for <span className="font-bold text-edexcel-dark">The Communes Movement</span> served a dual purpose: securing geographic borders and enforcing political integration.</>,
                  <>The army functioned as a vast labor force for infrastructure development and a powerful tool for social propaganda.</>,
                  <><b>Exam Focus:</b> Examine how the regime successfully exploited external military threats to justify crushing internal political dissent.</>
                ],
                narrationScript: "The military operations surrounding The Communes Movement were crucial for both external security and domestic control. The army was utilized as a massive workforce to construct infrastructure and integrate remote borderlands, while serving as a powerful propaganda symbol of revolutionary discipline to deter any domestic opposition.",
                visualPrompt: "An epic, high-angle panoramic shot of a military column marching along a narrow, snow-dusted mountain trail. Cold, majestic lighting, capturing the raw scale and extreme difficulty of the terrain.",
                teacherNote: "Emphasize how external wars are historically utilized by regimes to foster national unity and brand internal political critics as traitors."
              }
              ]
          },
          {
            id: 4,
            title: "L4: The Industrial Fantasy",
            duration: "45 min",
            objective: "Trace the mechanisms of the Backyard Furnaces and the ecological and human failures of the campaigns.",
            slides: [{
                id: 1,
                title: "Backyard Furnaces Campaign",
                points: [
                  <>To meet impossible steel targets, Mao orders the creation of millions of <span className="font-bold text-edexcel-dark">Backyard Furnaces</span> in every village and schoolyard.</>,
                  <>Peasants melt down household cooking pots, door handles, and farming tools to produce <span className="underline decoration-2 text-[#C44D32]">brittle, useless pig iron</span>.</>,
                  <>The campaign severely distracts the workforce, leaving vast crops to <span className="bg-yellow-200 text-black px-1 font-bold">rot unharvested in the fields</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                narrationScript: "To boost steel output without modern mills, Mao ordered the creation of backyard steel furnaces. Every village and school built primitive clay kilns. Peasants were forced to melt down their cooking pots, door handles, and plowshares. The result was a total failure: the furnaces produced brittle, useless pig iron. Worse, millions of peasants were distracted, leaving agricultural crops to rot in the fields.",
                visualPrompt: "A muddy field filled with dozens of small, smoking, clay cylindrical kilns. Men, women, and children throwing metal pots and wooden chairs into the fiery mouths of the kilns. Plumes of black smoke fill the sky, casting a dark, industrial fog."
              },
              {
                id: 2,
                title: "Lysenkoism & Ecological Collapse",
                points: [
                  <>The government enforces fraudulent agricultural theories from Soviet biologist Trofim Lysenko (e.g., <span className="underline decoration-2 text-edexcel-dark">deep plowing and close planting</span>).</>,
                  <>The <b>Four Pests Campaign</b> targets sparrows, rats, flies, and mosquitoes; killing sparrows triggers a massive locust plague <span className="bg-yellow-200 text-black px-1 font-bold">destroying all crops</span>.</>,
                  <>Deforestation to fuel the backyard furnaces leads to massive soil erosion and <span className="bg-gray-200 text-black px-1 font-black">catastrophic flooding</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                narrationScript: "Science was replaced by political dogma. The Party enforced the fraudulent agricultural theories of Soviet scientist Trofim Lysenko, ordering close planting that suffocated crops. They launched the Four Pests Campaign, encouraging the public to slaughter sparrows. This ecological vandalism backfired—without sparrows, locust populations exploded, devouring crops across the nation, while massive deforestation caused devastating soil erosion.",
                visualPrompt: "A barren, deforested hillside. Gullies and cracks in the dry, eroded earth. A swarm of locusts flying across the sky. High-contrast, gritty, environmental crisis theme."
              },
              {
                id: 3,
                title: "Ideological Cleansing & Social Coercion",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>Mass campaigns during <span className="font-bold text-edexcel-dark">The Industrial Fantasy</span> were carefully designed to systematically identify, terrorize, and eliminate political opponents.</>,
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
            id: 5,
            title: "L5: Famine and Economic Retreat",
            duration: "45 min",
            objective: "Examine the causes of the Great Famine, the purge of Peng Dehuai, and the economic recovery under pragmatist leadership.",
            slides: [{
                id: 1,
                title: "The Great Famine (1959–61)",
                points: [
                  <>Terrified local officials inflate crop numbers; the state requisitions grain based on these lies, leaving the peasants <span className="font-bold text-edexcel-dark">literally starving</span>.</>,
                  <>The resulting famine is the deadliest in human history, causing an estimated <span className="underline decoration-2 text-[#C44D32]">30 to 50 million deaths</span>.</>,
                  <>At the <b>Lushan Conference (1959)</b>, Defense Minister Peng Dehuai told the truth about the famine; Mao reacted by purging him, <span className="bg-yellow-200 text-black px-1 font-bold">silencing all criticism</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                narrationScript: "A climate of absolute fear turned a bad harvest into the deadliest famine in human history. Local cadres, terrified of being branded rightists, lied about production figures. The state, believing these reports, requisitioned grain that peasants needed to survive. The result was thirty to fifty million deaths. At the Lushan Conference in 1959, Defense Minister Peng Dehuai bravely tried to warn Mao, but Mao purged him, silencing the entire Party leadership as millions died.",
                visualPrompt: "A desolate, empty dirt road winding through dry, cracked rural fields. A abandoned woven basket lying on its side. Dust blowing across the dry earth under a bleak, desaturated winter sky. High emotional gravity, somber, quiet."
              },
              {
                id: 2,
                title: "The Pragmatic Economic Retreat",
                points: [
                  <>1962: Mao is forced to temporarily retreat from frontline politics, leaving economic control to <span className="font-bold text-edexcel-dark">Liu Shaoqi and Deng Xiaoping</span>.</>,
                  <>They dismantle the communes, restore private plots, and introduce financial incentives, famously declaring: <span className="font-serif italic font-bold">"Black cat, white cat, as long as it catches mice, it is a good cat."</span></>,
                  <>The economy recovers rapidly, but Mao grows deeply paranoid about their growing <span className="bg-gray-200 text-black px-1 font-black">popularity and capitalist revisions</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                narrationScript: "Facing complete collapse, Mao was forced to step back. Pragmatic leaders Liu Shaoqi and Deng Xiaoping assumed economic control. They dismantled the communes, restored private plots, and reintroduced market incentives. Deng famously declared that the color of the cat did not matter, as long as it caught mice. The economy recovered rapidly. But in his sideline position, Mao watched with growing paranoia, convinced that these pragmatists were revisionists leading China back to capitalism.",
                visualPrompt: "Two men in simple grey Mao suits sitting in a sunlit garden, drinking tea. One is pointing to a document on the table, while the other nods in agreement. Bright, warm, peaceful atmosphere, contrasting with the prior darkness."
              },
              {
                id: 3,
                title: "Socio-Economic Aftershocks & Human Cost",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>The structural collapse during <span className="font-bold text-edexcel-dark">Famine and Economic Retreat</span> created widespread, severe devastation that completely rewrote the social order.</>,
                  <>Thrifty middle-class citizens and savers saw their lifetime assets wiped out, permanently alienating them from the regime's legitimacy.</>,
                  <><b>Exam Focus:</b> Analyze the profound psychological and political legacies of economic devastation in creating fertile ground for extremist alternatives.</>
                ],
                narrationScript: "The economic crises during Famine and Economic Retreat did not just damage financial metrics—they completely destroyed the social fabric of the nation. Savers and the middle class saw their life savings annihilated, causing deep-seated psychological trauma that permanently destroyed their faith in the legitimacy of the republic.",
                visualPrompt: "A somber, desaturated portrait of a family in a modest, cold room, looking down at a table with empty bowls and worthless paper notes. Harsh side-lighting, capturing deep emotional loss and quiet despair.",
                teacherNote: "Discuss the psychological impact of economic ruin. How does the loss of financial security translate into hostility against democratic institutions?"
              }
              ]
          }
        ]
      },
      {
        weekId: 3,
        title: "Week 3: The Cultural Revolution (1966–76)",
        assignments: [
          {
            id: 1,
            type: "basic",
            title: "Red Guards Mind Map",
            description: (
              <>
                Create a mind map detailing the motivations, actions, and ultimate suppression of the Red Guards during the Cultural Revolution.
              </>
            ),
          },
          {
            id: 2,
            type: "exam",
            title: "Past Paper Essay: Cultural Revolution",
            description: (
              <>
                <b>"To what extent was the Cultural Revolution launched primarily as an attempt by Mao to regain political power?"</b> Write a detailed bodily outline comparing power struggle against ideological renew.
              </>
            ),
            link: "https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-2/",
            linkText: "Edexcel A-Level Past Papers",
          }
        ],
        periods: [
          {
            id: 1,
            title: "L1: Mao's Side-lining and Political Aims",
            duration: "45 min",
            objective: "Analyze Mao's motivations for launching the Cultural Revolution to regain power and purge 'revisionists'.",
            slides: [{
                id: 1,
                title: "Mao's Fading Influence",
                points: [
                  <>Following the Great Leap Forward failure, Mao is sidelined while pragmatists <span className="font-bold text-edexcel-dark">Liu Shaoqi and Deng Xiaoping</span> manage the economy.</>,
                  <>Mao fears that their pragmatic policies are introducing 'capitalism' and creating a privileged, corrupt <span className="underline decoration-2 text-edexcel-dark">party bureaucracy</span>.</>,
                  <>He resolves to launch a mass movement to bypass the party structure and <span className="bg-yellow-200 text-black px-1 font-bold">directly purge his political rivals</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Cultural_Revolution_poster_1967.jpg/800px-Cultural_Revolution_poster_1967.jpg",
                narrationScript: "By 1966, Mao felt his legacy slipping away. Sidelined after the Great Leap Forward, he watched Liu Shaoqi and Deng Xiaoping rebuild the nation using market methods. Mao was convinced that these policies were rotting the revolution, creating a class of soft, privileged bureaucrats. He resolved to launch a massive purge, bypassing the Party apparatus entirely to mobilize the masses and destroy his rivals from below.",
                visualPrompt: "High-contrast portrait of Mao, older, looking pensive and stern. The lighting is low-key, with dramatic side shadows. The background is dark with faint silhouettes of red flags."
              },
              {
                id: 2,
                title: "The Little Red Book & Lin Biao",
                points: [
                  <>Defense Minister <span className="font-bold text-edexcel-dark">Lin Biao</span> compiles the <i>Quotations from Chairman Mao</i> (The Little Red Book).</>,
                  <>It is distributed to every soldier, student, and worker, transforming Mao into a <span className="underline decoration-2 text-[#C44D32]">semi-divine figure</span>.</>,
                  <>The PLA is transformed into a highly politicized force, serving as Mao's <span className="bg-gray-200 text-black px-1 font-black">absolute power base</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Deng_Xiaoping_1979.jpg/800px-Deng_Xiaoping_1979.jpg",
                narrationScript: "To prepare the ground, Mao relied on Defense Minister Lin Biao, who compiled the 'Quotations from Chairman Mao Zedong Thought', famously known as the Little Red Book. Distributed to millions of soldiers and students, it became a sacred text, turning Mao into a semi-divine figure. His word became the supreme truth, placing his authority far above the Communist Party itself.",
                visualPrompt: "A close-up of a hand raising a tiny, bright red vinyl booklet with a gold star in the center. The background is a massive sea of identical red books held high by a blurry, sunlit crowd. Dynamic, high action composition."
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">Mao</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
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
            title: "L2: Unleashing the Red Guards",
            duration: "45 min",
            objective: "Analyze the mobilization of the youth as Red Guards and the breakdown of social authority.",
            slides: [{
                id: 1,
                title: "Unlocking the Youth",
                points: [
                  <>May 1966: Mao urges the youth of China to rise up, proclaiming the revolutionary slogan: <span className="underline decoration-2 text-edexcel-dark">"To rebel is justified!"</span>.</>,
                  <>Students at Beijing University form the first units of the <span className="font-bold text-edexcel-dark">Red Guards</span>, wearing olive green uniforms and red armbands.</>,
                  <>Mao orders schools and universities to close, granting the youth <span className="bg-yellow-200 text-black px-1 font-bold">total freedom of travel and expression</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/John_Adams_1776_Detail.jpg/800px-John_Adams_1776_Detail.jpg",
                narrationScript: "In May 1966, Mao unlocked a monster. He declared that to rebel is justified, calling on the youth to rise up against authority. Schools and universities closed, and millions of teenagers formed the Red Guards. Wearing olive-green uniforms and red armbands, these youth were given free train passes and total legal immunity to travel across China, hunting down revisionists.",
                visualPrompt: "A group of energetic young teenagers, male and female, in olive green military shirts and red armbands, singing and shouting on an open train car. The train is moving through a rural landscape under bright sun. Cinematic, dynamic camera angle."
              },
              {
                id: 2,
                title: "The Tiananmen Mass Rallies",
                points: [
                  <>August 1966: Mao hosts the first of eight massive <span className="font-bold text-edexcel-dark">Red Guard Rallies</span> in Tiananmen Square.</>,
                  <>Over 1 million fanatical youth gather to catch a glimpse of the Chairman, weeping and waving the <span className="underline decoration-2 text-[#C44D32]">Little Red Book</span>.</>,
                  <>This turns the Red Guards into a state-sponsored paramilitary force operating <span className="bg-gray-200 text-black px-1 font-black">completely above the law</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Cultural_Revolution_poster_1967.jpg/800px-Cultural_Revolution_poster_1967.jpg",
                narrationScript: "In August 1966, the first of eight mass rallies took place in Tiananmen Square. Over a million fanatical teenagers gathered in a sea of red, weeping, screaming, and waving their Little Red Books as Mao stood above them. This mass devotion transformed the Red Guards into a fanatical, state-sanctioned paramilitary force that answered only to Mao, completely operating above the regular police and law.",
                visualPrompt: "A wide, epic cinematic shot of Tiananmen Square filled to the horizon with a massive crowd of youth holding red banners. Plumes of red dust and smoke catch the bright sunlight. Inspiring, historical scale."
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">Unleashing the Red Guards</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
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
            title: "L3: The Campaign Against the Four Olds",
            duration: "45 min",
            objective: "Examine the destruction of cultural heritage and the targeting of teachers during the campaign.",
            slides: [{
                id: 1,
                title: "Destroying the 'Four Olds'",
                points: [
                  <>August 1966: The Red Guards are ordered to destroy the 'Four Olds': <span className="underline decoration-2 text-[#C44D32]">old ideas, old culture, old customs, and old habits</span>.</>,
                  <>They loot ancient temples, destroy invaluable historical monuments, and burn <span className="font-bold text-edexcel-dark">millions of library books</span>.</>,
                  <>Traditional cultural symbols—from Western records to high heels—are violently banned as <span className="bg-yellow-200 text-black px-1 font-bold">bourgeois decadence</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                narrationScript: "Armed with Mao's blessing, the Red Guards targeted the 'Four Olds'—old ideas, culture, customs, and habits. They launched a campaign of cultural vandalism. They smashed ancient Buddhist statues, burned libraries, looted museums, and ransacked private homes. Anything associated with China's imperial past or Western influence was branded bourgeois and systematically destroyed.",
                visualPrompt: "Inside a historic Buddhist temple. A group of young Red Guards holding iron bars, smashing a large golden statue, with dust and plaster flying through the air. A bonfire of old books burns in the foreground. High action, high contrast, dramatic lighting."
              },
              {
                id: 2,
                title: "Terror in the Classroom",
                points: [
                  <>Authority figures—especially teachers, professors, and parents—are targeted as <span className="font-bold text-edexcel-dark">counter-revolutionaries</span>.</>,
                  <>They are forced to wear Dunce caps, undergo brutal <span className="underline decoration-2 text-[#C44D32]">public struggle meetings</span>, and suffer severe physical abuse.</>,
                  <>The traditional family structure is completely inverted: children are encouraged to <span className="bg-gray-200 text-black px-1 font-black">denounce their own parents</span> to the Party.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Napoleon_Bonaparte_portrait.jpg/800px-Napoleon_Bonaparte_portrait.jpg",
                narrationScript: "The terror entered the classroom. The very concept of respect for elders was destroyed. Students turned on their teachers. Professors were forced to wear dunce caps, kneel on broken glass, and endure hours of physical and mental abuse in struggle meetings. Many were beaten to death by their own students. The traditional family was shattered as children were encouraged to denounce their parents as class enemies.",
                visualPrompt: "A classroom. An elderly teacher with disheveled hair, standing bowed before a blackboard covered in angry red slogans. A young student in green stands on a desk pointing at him, while other students mock him. Somber, psychological drama, high emotional impact."
              },
              {
                id: 3,
                title: "Ideological Cleansing & Social Coercion",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chateau_de_Versailles_2005_007.jpg/800px-Chateau_de_Versailles_2005_007.jpg",
                points: [
                  <>Mass campaigns during <span className="font-bold text-edexcel-dark">The Campaign Against the Four Olds</span> were carefully designed to systematically identify, terrorize, and eliminate political opponents.</>,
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
            title: "L4: The Party Eaten Alive",
            duration: "45 min",
            objective: "Analyze the purges of Party leadership and the descent of the nation into factional civil war.",
            slides: [{
                id: 1,
                title: "Purging the Pragmatists",
                points: [
                  <>Mao uses the Red Guards to systematically purge the Party hierarchy, including <span className="font-bold text-edexcel-dark">Liu Shaoqi and Deng Xiaoping</span>.</>,
                  <>Liu is stripped of all titles, beaten, denied medical care, and dies in a lonely prison; Deng is sent to work in a <span className="underline decoration-2 text-edexcel-dark">tractor factory</span>.</>,
                  <>Roughly <span className="bg-yellow-200 text-black px-1 font-bold">70% of the Central Committee</span> is purged, replacing party administration with absolute loyalists.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                narrationScript: "Mao's primary goal was achieved: the destruction of his political rivals. The Red Guards targeted the highest levels of the Party. State President Liu Shaoqi was expelled, beaten, denied medical treatment, and died in a cold prison. Deng Xiaoping was stripped of his titles and exiled to work as a simple mechanic in a tractor factory. Fully seventy percent of the Party's central committee was purged, replacing administrators with radical loyalists.",
                visualPrompt: "A dark, empty cell. A simple wooden bench and a small window with iron bars. A single shaft of cold moonlight falls on the bare concrete floor. Extremely lonely, quiet, and somber, capturing the tragic end of Liu Shaoqi."
              },
              {
                id: 2,
                title: "Factional War & Armed Suppression",
                points: [
                  <>By 1967, different Red Guard factions are armed with stolen military weapons, plunging major cities into <span className="underline decoration-2 text-[#C44D32]">outright civil war</span>.</>,
                  <>Fearing a total collapse of the state, Mao orders the PLA to step in, violently <span className="font-bold text-edexcel-dark">suppressing the Red Guards</span>.</>,
                  <>To restore order, Mao launches the 'Up to the Mountains and Down to the Villages' campaign, sending <span className="bg-gray-200 text-black px-1 font-black">17 million urban youth</span> to the countryside.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                narrationScript: "By 1967, China was spiraling into anarchy. Different Red Guard factions, competing for revolutionary purity, stole military weapons and fought pitched battles in major cities. Fearing a total civil war, Mao turned on his creation. He ordered the PLA to crush the Red Guards, restoring order through force. To permanently disperse the radical youth, Mao sent seventeen million urban teenagers to the countryside, effectively ending the radical phase of the Cultural Revolution.",
                visualPrompt: "A line of trucks driving down a long, muddy road through rural valleys, filled with teenagers in green shirts. The teens look back at a distant, smoggy city skyline. High contrast, desaturated, reflective."
              },
              {
                id: 3,
                title: "Tactics of Rebellion & State Counter-Measures",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/United_States_Capitol_001.jpg/800px-United_States_Capitol_001.jpg",
                points: [
                  <>Popular insurrections during <span className="font-bold text-edexcel-dark">The Party Eaten Alive</span> relied on sudden mass mobilization but frequently suffered from fragmented leadership.</>,
                  <>The state responded with a calculated combination of absolute military force and strategic concessions to divide the opposition.</>,
                  <><b>Exam Focus:</b> Evaluate how the lack of coordination among different activist factions ultimately aided the state's efforts to suppress the movement.</>
                ],
                narrationScript: "Rebellions like those seen during The Party Eaten Alive were fueled by immense public grievances and rapid mass mobilization. However, without centralized coordination, they struggled against the highly organized military apparatus of the state. The government successfully combined violent suppression of radicals with minor concessions to pacify the moderate majority.",
                visualPrompt: "A gritty, smoky street scene at dusk. Silhouettes of desperate citizens standing on makeshift barricades holding flags, illuminated by the warm, dramatic glow of fires. Handheld camera style, high tension.",
                teacherNote: "Ask students to analyze why spontaneous grassroots movements often struggle to defeat organized state military forces without clear leadership."
              }
              ]
          },
          {
            id: 5,
            title: "L5: Fall of Lin Biao and Mao's Death",
            duration: "45 min",
            objective: "Trace the conspiracy of Lin Biao, the power struggle of the Gang of Four, and the end of the Maoist era in 1976.",
            slides: [{
                id: 1,
                title: "The Lin Biao Conspiracy (1971)",
                points: [
                  <>Lin Biao, officially named Mao's successor, grows paranoid about being purged and allegedly plans a coup (<b>Project 571</b>).</>,
                  <>Fearing exposure, Lin flees China in a plane; his aircraft <span className="underline decoration-2 text-[#C44D32]">crashes in Mongolia</span>, killing everyone on board.</>,
                  <>This event deeply shocks the public, permanently shattering their blind faith in the <span className="bg-yellow-200 text-black px-1 font-bold">infallibility of Mao's regime</span>.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Cultural_Revolution_poster_1967.jpg/800px-Cultural_Revolution_poster_1967.jpg",
                narrationScript: "In 1971, the regime suffered a shattering ideological blow. Defense Minister Lin Biao, Mao's designated successor, grew paranoid about his security. According to the state, Lin plotted an armed coup. Fearing exposure, he fled in a plane heading for the Soviet Union. The aircraft crashed in Mongolia, killing everyone. The revelation that the Chairman's most loyal general was a traitor deeply shook the Chinese public, shattering their blind faith in Mao's infallibility.",
                visualPrompt: "A wide, desaturated shot of a desolate, rocky grassland plain. In the distance, the burning metal fuselage of a crashed airplane, with dark smoke rising against a vast, cloudy gray sky. Solitary, somber, quiet."
              },
              {
                id: 2,
                title: "Mao's Death & The End of an Era (1976)",
                points: [
                  <>A bitter power struggle erupts between the radical <span className="font-bold text-edexcel-dark">Gang of Four</span> (led by Jiang Qing) and moderate pragmatists.</>,
                  <>September 1976: Mao dies, leaving a political vacuum; his successor, Hua Guofeng, quickly orders the <span className="underline decoration-2 text-[#C44D32]">arrest of the Gang of Four</span>.</>,
                  <>This marks the official end of the Cultural Revolution, paving the way for <span className="bg-gray-200 text-black px-1 font-black">Deng Xiaoping's ultimate return</span> and economic reforms.</>
                ],
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Deng_Xiaoping_1979.jpg/800px-Deng_Xiaoping_1979.jpg",
                narrationScript: "In September 1976, Adolf Mao Zedong died. A fierce power struggle erupted. His wife, Jiang Qing, and her radical allies—the Gang of Four—sought to continue the Cultural Revolution. But the nation was exhausted. Moderate leaders allied with the military, arresting the Gang of Four within weeks. This marked the official end of the Cultural Revolution, opening the door for Deng Xiaoping to return from exile and launch the historic economic reforms that would transform modern China.",
                visualPrompt: "A close-up of a large black-and-white portrait of Mao Zedong bordered by black silk ribbons, sitting on a table surrounded by burning white candles. In the background, a warm light suggests the dawn of a new day. Respectful, historic, calm."
              },
              {
                id: 3,
                title: "Exam Focus: Analyzing Causes & Consequences",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg/800px-Bundesarchiv_Bild_102-00512%2C_Berlin%2C_Reichstag.jpg",
                points: [
                  <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">Fall of Lin Biao and Mao</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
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
