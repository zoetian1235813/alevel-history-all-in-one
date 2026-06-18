import { ReactNode } from "react";

export const coldWarData = {
  title: "Paper 4: Superpower Relations 1943–90",
  weeks: [
    {
      weekId: 1,
      title: "1. Origins of the Cold War (1943–49)",
      assignments: [
        {
          id: 1,
          type: "basic",
          title: "Timeline: Conferences to Containment",
          description: (
            <>Create a detailed timeline tracking the shift from the Grand Alliance at Tehran to the implementation of the Truman Doctrine and Marshall Plan.</>
          ),
        },
        {
          id: 2,
          type: "exam",
          title: "Past Paper Essay: Truman Doctrine",
          description: (
            <><b>"How far do you agree that the Truman Doctrine was the most significant turning point in the origins of the Cold War, 1943–49?"</b> Draft your introduction and first two body paragraphs.</>
          ),
          link: "#",
          linkText: "Edexcel A-Level Past Papers",
        },
      ],
      periods: [
        {
          id: 1,
          title: "L1: The Grand Alliance and Tehran",
          duration: "45 min",
          objective: "Analyze the fragile foundations of the wartime alliance and the Tehran Conference.",
          slides: [{
              id: 1,
              title: "The Grand Alliance",
              // Churchill, Roosevelt, Stalin at the Tehran Conference, 1943
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Yalta_conference_1945.jpg/800px-Yalta_conference_1945.jpg",
              narrationScript: "The Grand Alliance between the USA, USSR, and Britain was a marriage of convenience to defeat Nazi Germany. Despite shared military goals, deep ideological divisions between capitalism and communism lingered just beneath the surface.",
              points: [
                <>A marriage of convenience between the <span className="font-bold text-edexcel-dark">USA, USSR, and Britain</span> to defeat Nazi Germany.</>,
                <>Ideological differences were temporarily suppressed but remained rooted in <span className="bg-edexcel-light px-1 font-bold text-black">Capitalism vs. Communism</span>.</>,
                <>Trust eroded as the USSR suffered <a href="#" className="underline font-semibold hover:text-edexcel">disproportionately massive casualties</a> on the Eastern Front.</>
              ],
              teacherNote: "Highlight Roosevelt's optimism versus Churchill's deep suspicion of Stalin."
            },
            {
              id: 2,
              title: "The Tehran Conference (1943)",
              // The actual Tehran Conference "Big Three" photo
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Tehran_Conference%2C_1943.jpg/800px-Tehran_Conference%2C_1943.jpg",
              narrationScript: "At Tehran, the 'Big Three' met for the first time. The central agreement was the commitment to open a Second Front in Western Europe to relieve pressure on the horrific Soviet fighting in the East.",
              points: [
                <>Stalin demanded a <span className="font-bold text-edexcel">Second Front</span> in Europe to relieve pressure on the Red Army.</>,
                <>Agreement that the USSR would declare war on Japan once Germany was defeated.</>,
                <>Early discussions on the post-war <span className="font-semibold italic">spheres of influence</span> began to surface.</>
              ],
              visualPrompt: "A photo of the Big Three at Tehran, noting their physical positioning and body language."
            },
            {
              id: 3,
              title: "Alliance Strategy & the Eastern Front",
              // Soviet soldiers at Stalingrad, the brutal Eastern Front battle
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Bundesarchiv_Bild_183-W0506-316%2C_Russland%2C_Kampf_um_Stalingrad%2C_Infanterie.jpg/800px-Bundesarchiv_Bild_183-W0506-316%2C_Russland%2C_Kampf_um_Stalingrad%2C_Infanterie.jpg",
              points: [
                <>The Eastern Front saw <span className="font-bold text-edexcel-dark">over 20 million Soviet deaths</span>, creating immense political pressure on Stalin to demand a second front.</>,
                <>The Grand Alliance required delicate diplomacy: Allied leaders had to balance military needs with deep mutual suspicion.</>,
                <><b>Exam Focus:</b> Examine how the shared wartime goal masked fundamentally incompatible post-war visions between capitalist and communist powers.</>
              ],
              narrationScript: "The sheer scale of Soviet sacrifice on the Eastern Front — over twenty million dead — fundamentally shaped Stalin's diplomatic demands. He required a Western second front not just for military relief, but to demonstrate Allied sincerity. This wartime collaboration masked a deep ideological chasm that would explode into the Cold War within two years.",
              visualPrompt: "Soviet soldiers in ruined urban landscape of Stalingrad, showing the brutal reality of the Eastern Front.",
              teacherNote: "Emphasize how external wars are historically utilized by regimes to foster national unity and brand internal political critics as traitors."
            }
            ]
        },
        {
          id: 2,
          title: "L2: Yalta and Potsdam (1945)",
          duration: "45 min",
          objective: "Compare the outcomes of Yalta and Potsdam and the breakdown of trust.",
          slides: [{
              id: 1,
              title: "The Yalta Conference (Feb 1945)",
              // The iconic Yalta Conference photo of Churchill, Roosevelt and Stalin
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Yalta_conference_1945_b.jpg/800px-Yalta_conference_1945_b.jpg",
              narrationScript: "By Yalta, victory in Europe was imminent. The leaders agreed to divide Germany into four zones, but clashed over the fate of Poland and Eastern Europe.",
              points: [
                <>Agreement to divide Germany and Berlin into <span className="bg-yellow-200 text-black px-1 font-bold">four occupation zones</span>.</>,
                <>Stalin promised free elections in Eastern Europe via the <b>Declaration on Liberated Europe</b>.</>,
                <>Severe disagreements over the borders and government of <a href="#" className="underline text-edexcel-dark">Poland</a>.</>
              ],
              examTip: "Contrast the optimistic 'spirit of Yalta' with the concrete divisions that followed."
            },
            {
              id: 2,
              title: "The Potsdam Conference (Jul 1945)",
              // Truman, Attlee and Stalin at Potsdam
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Potsdam_conference_1945-8.jpg/800px-Potsdam_conference_1945-8.jpg",
              narrationScript: "Potsdam saw a dramatic shift. Roosevelt was dead, replaced by the hardline Truman. The successful test of the atomic bomb emboldened the US, while Stalin hardened his grip on the East.",
              points: [
                <>Truman replaces Roosevelt, taking a much more <span className="font-bold text-edexcel">aggressive, anti-communist stance</span>.</>,
                <>The US successfully tests the <a href="#" className="underline font-semibold text-red-600">atomic bomb</a> (Trinity Test), changing the balance of power.</>,
                <>Stalin is unyielding in his determination to secure <span className="bg-edexcel-light px-1 font-bold text-black">Soviet hegemony</span> in Eastern Europe for security.</>
              ],
              visualPrompt: "Images comparing the warm Big Three at Yalta with the tense, new dynamic at Potsdam."
            },
            {
              id: 3,
              title: "Exam Focus: Analyzing Yalta vs. Potsdam",
              // Map showing post-war division of Germany into zones
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Germany_occupation_zones.svg/800px-Germany_occupation_zones.svg",
              points: [
                <>To write a top-tier essay on <span className="font-bold text-edexcel-dark">Yalta and Potsdam (1945)</span>, you must clearly distinguish between long-term underlying causes and immediate catalysts.</>,
                <>Always analyze the perspective, reliability, and utility of contemporary sources in constructing your historical arguments.</>,
                <>Synthesize multiple factors to present a balanced, sophisticated judgment that goes beyond simple historical narratives.</>
              ],
              narrationScript: "To master the Edexcel exam requirements, you must carefully dissect the complex interplay between long-term systemic factors and immediate historical catalysts. When evaluating sources, weigh their utility against their political provenance to build a highly sophisticated, top-scoring essay.",
              visualPrompt: "A map showing the four Allied occupation zones of Germany after 1945.",
              teacherNote: "Walk students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
            ]
        },
        {
          id: 3,
          title: "L3: Soviet Expansion in Eastern Europe",
          duration: "45 min",
          objective: "Examine how the USSR established its satellite empire.",
          slides: [{
              id: 1,
              title: "Salami Tactics",
              // Soviet troops in Eastern Europe / Red Army troops in Eastern European capital
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Soviet_troops_1956_Budapest.jpg/800px-Soviet_troops_1956_Budapest.jpg",
              narrationScript: "Following the war, Stalin used 'salami tactics' to systematically slice away opposition in Eastern Europe, imposing communist governments loyal to Moscow.",
              points: [
                <>Stalin demanded a buffer zone to prevent future invasions from the West.</>,
                <>Used <span className="font-bold text-edexcel-dark">'Salami Tactics'</span>: gradually slicing away democratic parties until only communists remained.</>,
                <>Elections were heavily rigged in Poland, Hungary, Romania, and Bulgaria.</>
              ],
              teacherNote: "Explain how 'security' for Stalin meant 'imperialism' to the West."
            },
            {
              id: 2,
              title: "The Iron Curtain Speech (1946)",
              // Winston Churchill at Westminster College, Fulton, Missouri, 1946
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Winston_Churchill_-_wikimedia.jpg/800px-Winston_Churchill_-_wikimedia.jpg",
              narrationScript: "In 1946, Winston Churchill delivered his famous 'Iron Curtain' speech in Missouri, publicly declaring the ideological and physical division of Europe.",
              points: [
                <>Churchill proclaimed that an <span className="bg-yellow-200 text-black px-1 font-bold">"Iron Curtain"</span> had descended across the continent.</>,
                <>Warned the US against the dangers of Soviet expansionism and appeasement.</>,
                <>Stalin furiously responded, comparing Churchill to Hitler and accelerating the arms race.</>
              ],
              examTip: "Churchill's speech is often cited as the public declaration of the Cold War. Use it to date the shift in public rhetoric."
            },
            {
              id: 3,
              title: "The Eastern Bloc: Map of the Iron Curtain",
              // Cold War Europe map showing Iron Curtain division
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Cold_War_Europe_military_alliances_map_en.svg/800px-Cold_War_Europe_military_alliances_map_en.svg",
              points: [
                <>By 1948, <span className="font-bold text-edexcel-dark">Soviet satellite states</span> controlled Poland, Czechoslovakia, Hungary, Romania, Bulgaria, and East Germany.</>,
                <>These nations were bound together by the <a href="#" className="underline font-semibold text-edexcel">Cominform (1947)</a> and later the Warsaw Pact (1955).</>,
                <><b>Exam Focus:</b> Debate whether Soviet expansion was primarily motivated by security concerns or ideological imperialism.</>
              ],
              narrationScript: "The Iron Curtain was not merely a metaphor; it was a geopolitical reality. By 1948, Stalin had installed loyal communist governments across Eastern Europe, creating a buffer zone that he justified as a necessary security measure after the catastrophic losses of World War Two.",
              visualPrompt: "A Cold War-era map of Europe showing NATO vs. Warsaw Pact alliance divisions.",
              teacherNote: "Discuss the psychological impact of economic ruin. How does the loss of financial security translate into hostility against democratic institutions?"
            }
            ]
        },
        {
          id: 4,
          title: "L4: The Truman Doctrine & Marshall Plan",
          duration: "45 min",
          objective: "Understand the implementation and impact of US Containment policy.",
          slides: [{
              id: 1,
              title: "The Long Telegram & Containment",
              // George Kennan, architect of Containment policy
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/George_F._Kennan.jpg/800px-George_F._Kennan.jpg",
              narrationScript: "George Kennan's 'Long Telegram' argued that Soviet communism was inherently expansionist and only responded to force, forming the intellectual basis for Containment.",
              points: [
                <>George Kennan's <span className="font-bold text-edexcel-dark">Long Telegram (1946)</span> from Moscow assessed Soviet motives.</>,
                <>Argued the USSR was insecure and driven to expand; recommended a policy of <span className="bg-edexcel-light text-black px-1 font-bold">Containment</span>.</>,
                <>The <a href="#" className="underline font-semibold">Truman Doctrine (1947)</a> made this official US policy, offering military aid to Greece and Turkey.</>
              ],
              teacherNote: "Connect Kennan's telegram to the immediate Greek Civil War crisis."
            },
            {
              id: 2,
              title: "The Marshall Plan",
              // Original Marshall Plan poster / ERP promotional material
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Marshall_Plan_poster.JPG/800px-Marshall_Plan_poster.JPG",
              narrationScript: "To prevent desperate European nations from turning to communism, Secretary of State George Marshall announced a massive economic recovery program.",
              points: [
                <>Pledged $13 billion to rebuild war-torn European economies.</>,
                <>Viewed poverty and desperation as the <span className="italic text-edexcel">breeding ground for communism</span>.</>,
                <>Stalin rejected it as <span className="bg-yellow-200 text-black px-1 font-bold">'dollar imperialism'</span> and forbade Eastern Bloc nations from accepting funds.</>
              ],
              visualPrompt: "Show a poster advertising the Marshall Plan to contrast economic warfare with military warfare."
            },
            {
              id: 3,
              title: "Truman's Address to Congress (1947)",
              // Harry Truman addressing US Congress
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Harry_S_Truman%2C_bw_half-length_photo_portrait%2C_facing_front%2C_1945.jpg/800px-Harry_S_Truman%2C_bw_half-length_photo_portrait%2C_facing_front%2C_1945.jpg",
              points: [
                <>Truman declared that the US must support <span className="font-bold text-edexcel-dark">free peoples who are resisting subjugation</span> by armed minorities or outside pressures.</>,
                <>Immediately released $400 million in military and economic aid to Greece and Turkey to prevent communist takeover.</>,
                <><b>Exam Focus:</b> Examine how the Truman Doctrine transformed Containment from a diplomatic concept into an active, globally interventionist US foreign policy.</>
              ],
              narrationScript: "President Truman's address to Congress on March 12, 1947, marked a historic turning point. By requesting aid for Greece and Turkey, he established the principle that the United States would intervene wherever communism threatened free governments. This Truman Doctrine became the foundational framework for decades of American Cold War foreign policy.",
              visualPrompt: "Truman speaking before Congress, delivering the Truman Doctrine address.",
              teacherNote: "Emphasize that the Truman Doctrine was as much a domestic political statement as a foreign policy one — it required congressional approval for spending."
            }
            ]
        },
        {
          id: 5,
          title: "L5: The Berlin Blockade & NATO (1948-49)",
          duration: "45 min",
          objective: "Analyze the first major Cold War crisis and the division of Germany.",
          slides: [{
              id: 1,
              title: "The Berlin Blockade",
              // Berlin Airlift - C-54 Skymaster landing at Berlin Tempelhof Airport
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Berlin_Blockade_-_Avro_Yorks_at_Gatow.jpg/800px-Berlin_Blockade_-_Avro_Yorks_at_Gatow.jpg",
              narrationScript: "When the West introduced a new currency in their German zones, Stalin retaliated by cutting off all land and rail access to West Berlin, attempting to starve them out.",
              points: [
                <>The creation of 'Bizonia' and introduction of the <span className="font-bold text-edexcel">Deutschmark</span> threatened Soviet economic goals.</>,
                <>Stalin blockaded all land access to West Berlin in June 1948.</>,
                <>The US and UK responded with the monumental <a href="#" className="underline font-semibold text-edexcel-dark">Berlin Airlift</a>, flying in supplies for 11 months.</>
              ],
              examTip: "The Berlin Blockade is a classic example of brinkmanship. Neither side wanted war, leading to a test of logistical and political endurance."
            },
            {
              id: 2,
              title: "NATO and Two Germanys",
              // NATO founding ceremony / signing of the North Atlantic Treaty, 1949
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Dean_Acheson_signs_NATO_treaty.jpg/800px-Dean_Acheson_signs_NATO_treaty.jpg",
              narrationScript: "Following the blockade's failure, the division of Germany became permanent, and the Western powers formed an unprecedented peacetime military alliance: NATO.",
              points: [
                <>The blockade's failure embarrassed Stalin and accelerated Western unity.</>,
                <>In 1949, the West formed the <span className="bg-edexcel text-white px-1 font-bold">Federal Republic of Germany (FRG)</span>, followed by the Soviet GDR.</>,
                <>The <span className="font-black text-edexcel-dark">North Atlantic Treaty Organization (NATO)</span> was founded in 1949 for collective defense against the USSR.</>
              ],
              teacherNote: "Emphasize NATO's Article 5: An attack on one is an attack on all."
            },
            {
              id: 3,
              title: "The Berlin Airlift: Defying the Blockade",
              // Berlin children watching the Berlin Airlift planes, 1948-49
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/C-54landingattemplehof.jpg/800px-C-54landingattemplehof.jpg",
              points: [
                <>Over <span className="font-bold text-edexcel-dark">277,000 flights</span> delivered 2.3 million tons of food and supplies to West Berlin over 11 months.</>,
                <>The airlift became a powerful propaganda victory: it demonstrated US commitment and Soviet failure.</>,
                <><b>Exam Focus:</b> Analyze the Berlin Blockade as the first major Cold War crisis — how did both sides use restraint to avoid direct military conflict?</>
              ],
              narrationScript: "The Berlin Airlift stands as one of the greatest logistical achievements in modern history. Western Allied aircraft flew over 277,000 sorties to sustain 2.3 million West Berliners against Stalin's blockade. When Stalin lifted the blockade in May 1949, the West had won a decisive moral and political victory without firing a single shot.",
              visualPrompt: "A US C-54 Skymaster landing at Tempelhof Airport, Berlin, with crowds of Germans watching from the perimeter fence.",
              teacherNote: "Discuss the psychological impact of the airlift on German civilian attitudes toward the Western powers."
            }
            ]
        }
      ]
    },
    {
      weekId: 2,
      title: "2. Widening and Crises (1949–62)",
      assignments: [
        {
          id: 1,
          type: "exam",
          title: "Source Analysis: The Cuban Crisis",
          description: (
            <>Analyze Khrushchev's letters to Kennedy during the 13 Days and assess his primary motivations for placing missiles in Cuba.</>
          ),
          link: "#",
          linkText: "Primary Sources Link",
        },
      ],
      periods: [
        {
          id: 1,
          title: "L1: The Year of Shocks and NSC-68",
          duration: "45 min",
          objective: "Examine how 1949 shifted the balance of power and US defense policy.",
          slides: [{
              id: 1,
              title: "1949: The 'Loss of China' & the Bomb",
              // Mao Zedong proclaiming the People's Republic of China, Tiananmen, Oct 1949
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Mao_Zedong_1963_%28cropped%29.jpg/800px-Mao_Zedong_1963_%28cropped%29.jpg",
              narrationScript: "In 1949, Mao Zedong's communist forces won the Chinese Civil War, and the Soviet Union detonated its first atomic bomb, shocking the American public.",
              points: [
                <>Mao Zedong declared the <span className="font-bold text-red-600">People's Republic of China</span>, shifting the global demographic balance toward communism.</>,
                <>The Soviet Union detonated its first <a href="#" className="underline font-semibold bg-yellow-200 text-black">atomic bomb (RDS-1)</a>, ending the US nuclear monopoly years early.</>,
                <>Created mass paranoia in the US, fueling McCarthyism and the 'Red Scare'.</>
              ],
              teacherNote: "Discuss the psychological impact of losing the nuclear monopoly."
            },
            {
              id: 2,
              title: "NSC-68",
              // The Pentagon, headquarters of US military establishment during the Cold War
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/The_Pentagon_January_2008.jpg/800px-The_Pentagon_January_2008.jpg",
              narrationScript: "In response to these shocks, a classified report, NSC-68, recommended a massive, unprecedented peacetime expansion of the United States military.",
              points: [
                <>A top-secret National Security Council report authored by Paul Nitze.</>,
                <>Argued that the Cold War was a 'zero-sum game' for world survival.</>,
                <>Recommended a <span className="font-bold text-edexcel-dark">massive military build-up</span> (quadrupling defense spending) and the development of the Hydrogen Bomb.</>
              ],
              examTip: "NSC-68 militarised the Cold War. Containment was no longer just economic (Marshall Plan) but relied on overwhelming military superiority."
            },
            {
              id: 3,
              title: "The Soviet Nuclear Test (RDS-1, 1949)",
              // The Soviet RDS-1 atomic bomb test (Joe-1), 1949
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/RDS-1.jpg/800px-RDS-1.jpg",
              points: [
                <>The Soviet atomic test on <span className="font-bold text-edexcel-dark">August 29, 1949</span> shocked American intelligence which had predicted the USSR wouldn't have the bomb until 1953.</>,
                <>Combined with the 'loss' of China, it triggered a fundamental US strategic reassessment resulting in NSC-68.</>,
                <><b>Exam Focus:</b> How did the Soviet nuclear test transform the nature of the Cold War from a primarily ideological conflict to an existential military standoff?</>
              ],
              narrationScript: "When US monitoring aircraft detected radioactive particles in September 1949, confirming the Soviet nuclear test, it sent shockwaves through American policymaking. The US atomic monopoly was over in less than four years. Combined with Mao's victory in China, the Truman administration faced intense political pressure. The resulting NSC-68 militarised US Cold War strategy.",
              visualPrompt: "The mushroom cloud from the first Soviet atomic bomb test, codenamed 'First Lightning' (RDS-1), 1949.",
              teacherNote: "Walk students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
            ]
        },
        {
          id: 2,
          title: "L2: The Korean War (1950-53)",
          duration: "45 min",
          objective: "Understand the globalization of the Cold War and the concept of proxy warfare.",
          slides: [{
              id: 1,
              title: "Invasion and UN Response",
              // US Marines at Inchon Landing, Korean War, 1950
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Korean_War_Inchon_landing.jpg/800px-Korean_War_Inchon_landing.jpg",
              narrationScript: "In June 1950, Soviet-backed North Korean forces invaded the South. The UN, led by the United States, intervened to push back the communist advance.",
              points: [
                <>Kim Il-sung invaded South Korea in 1950 with Stalin's tacit approval.</>,
                <>The US secured a UN mandate to intervene via a <span className="bg-edexcel-light px-1 font-bold text-black">UN 'Police Action'</span> (due to a Soviet boycott of the Security Council).</>,
                <>General Douglas MacArthur led a dramatic amphibious landing at Inchon, reversing North Korean gains.</>
              ],
              teacherNote: "Korea was the first real application of the Truman Doctrine via military force in Asia."
            },
            {
              id: 2,
              title: "Chinese Intervention and Stalemate",
              // Korean War soldiers in winter fighting conditions
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Korean_War_1950_PusanPerimeter_001.jpg/800px-Korean_War_1950_PusanPerimeter_001.jpg",
              narrationScript: "As UN forces approached the Chinese border, Mao Zedong intervened massively with hundreds of thousands of troops, pushing the front back to the 38th parallel.",
              points: [
                <>Massive intervention by the <span className="font-bold text-red-600">Chinese People's Volunteer Army</span> forced a brutal UN retreat.</>,
                <>MacArthur was fired by Truman for aggressively demanding the use of nuclear weapons against China.</>,
                <>An armistice was signed in 1953, restoring the pre-war border at the <a href="#" className="underline font-semibold text-edexcel">38th Parallel</a>.</>
              ],
              visualPrompt: "Show a map of the shifting frontlines to illustrate the dramatic swings of the war."
            },
            {
              id: 3,
              title: "Korea: Significance for the Cold War",
              // Map of Korean War frontlines showing the division at 38th Parallel
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/KoreaMap.png/800px-KoreaMap.png",
              points: [
                <>Korea was the <span className="font-bold text-edexcel-dark">first hot war of the Cold War</span>, proving the superpowers would support client states militarily.</>,
                <>The war accelerated US military spending from $13 billion to $60 billion per year, transforming the Cold War into a massive arms race.</>,
                <><b>Exam Focus:</b> Assess whether Korea represented the 'globalization' of the Cold War and the limits of US military power against guerrilla-style communist forces.</>
              ],
              narrationScript: "The Korean War transformed the Cold War from a primarily European conflict into a global ideological struggle. It confirmed that both superpowers were willing to fight through proxy wars rather than direct confrontation, a pattern that would repeat in Vietnam, Angola, and Afghanistan. The armistice of 1953, leaving Korea divided at the 38th Parallel, is essentially still in effect today.",
              visualPrompt: "An epic, high-angle panoramic shot of a military column marching along a narrow, snow-dusted mountain trail. Cold, majestic lighting, capturing the raw scale and extreme difficulty of the terrain.",
              teacherNote: "Emphasize how external wars are historically utilized by regimes to foster national unity and brand internal political critics as traitors."
            }
            ]
        },
        {
          id: 3,
          title: "L3: Khrushchev and Peaceful Coexistence",
          duration: "45 min",
          objective: "Analyze Soviet policy shifts after Stalin's death and their limits.",
          slides: [{
              id: 1,
              title: "The Thaw",
              // Nikita Khrushchev portrait
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Nikita_Khrushchev_1960.jpg/800px-Nikita_Khrushchev_1960.jpg",
              narrationScript: "Following Stalin's death in 1953, Nikita Khrushchev emerged as leader. He shocked the world by denouncing Stalin and promoting 'Peaceful Coexistence' with the West.",
              points: [
                <>Khrushchev delivered the <span className="font-bold text-edexcel">Secret Speech (1956)</span> denouncing Stalin's cult of personality and terror.</>,
                <>Promoted <a href="#" className="underline font-semibold text-edexcel-dark">Peaceful Coexistence</a>: the belief that capitalism and communism could compete economically without inevitable war.</>,
                <>Led to a brief 'thaw', including the signing of the Austrian State Treaty (1955).</>
              ],
              teacherNote: "Explain how 'Peaceful Coexistence' did NOT mean an end to rivalry, just an end to inevitable military conflict."
            },
            {
              id: 2,
              title: "The Hungarian Uprising (1956)",
              // Soviet tanks in Budapest during the Hungarian Revolution, 1956
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Budapest1956a.jpg/800px-Budapest1956a.jpg",
              narrationScript: "The limits of Khrushchev's thaw were violently exposed when Hungary attempted to leave the Warsaw Pact. Soviet tanks crushed the revolution.",
              points: [
                <>De-Stalinization inspired reform movements in the Eastern Bloc.</>,
                <>Imre Nagy in Hungary announced sweeping reforms and intentions to withdraw from the <span className="bg-yellow-200 text-black px-1 font-bold">Warsaw Pact</span>.</>,
                <>Khrushchev ordered a massive Red Army invasion, crushing the uprising and killing thousands, proving the <span className="font-semibold italic font-bold">thaw had strict limits</span>.</>
              ],
              examTip: "The West's failure to intervene in Hungary proved that the US policy of 'Rollback' was mostly rhetoric in regions firmly behind the Iron Curtain."
            },
            {
              id: 3,
              title: "De-Stalinization and its Consequences",
              // Hungarians pulling down Stalin's statue in Budapest, 1956
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Wo%C5%82yska_radzieckie_wkraczaj%C4%85_do_Budapesztu_1956.jpg/800px-Wo%C5%82yska_radzieckie_wkraczaj%C4%85_do_Budapesztu_1956.jpg",
              points: [
                <>Khrushchev's Secret Speech was a genuine shock — it admitted that <span className="font-bold text-edexcel-dark">Stalin's regime had committed crimes</span>, undermining communist legitimacy worldwide.</>,
                <>De-Stalinization was a double-edged sword: intended to reform the party, it instead unleashed forces that threatened Soviet control entirely.</>,
                <><b>Exam Focus:</b> Evaluate whether Khrushchev's 'Peaceful Coexistence' was a genuine ideological shift or purely tactical, given his brutal suppression of Hungary in 1956.</>
              ],
              narrationScript: "Khrushchev's denunciation of Stalin at the 20th Party Congress in 1956 sent shockwaves not just through the Soviet Union but across the entire communist world. It emboldened reformers in Poland and Hungary to push for greater independence, ultimately forcing Khrushchev into the brutal contradiction of sending tanks to crush the very forces that his own 'thaw' had unleashed.",
              visualPrompt: "Soviet tanks and soldiers in the streets of Budapest, Hungary, during the suppression of the 1956 uprising.",
              teacherNote: "Walk students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
            ]
        },
        {
          id: 4,
          title: "L4: The Berlin Wall (1961)",
          duration: "45 min",
          objective: "Understand the human crisis in Berlin and its architectural resolution.",
          slides: [{
              id: 1,
              title: "The Refugee Crisis",
              // East Germans fleeing to the West before the Wall, 1961
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Berlinwall.jpg/800px-Berlinwall.jpg",
              narrationScript: "West Berlin remained a prosperous capitalist outpost deep inside East Germany. Millions of educated East Germans fled through it to the West, causing a severe 'brain drain'.",
              points: [
                <>West Berlin's prosperity contrasted sharply with the struggling East German economy.</>,
                <>A massive <span className="font-bold text-edexcel-dark">'brain drain'</span> occurred as young, skilled workers fled entirely through the open border in Berlin.</>,
                <>Khrushchev issued an ultimatum to JFK to withdraw Western forces from Berlin, which Kennedy firmly rejected.</>
              ],
              teacherNote: "Explain the demographic catastrophe the GDR was facing."
            },
            {
              id: 2,
              title: "Building the Wall",
              // Construction of the Berlin Wall, August 1961
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/West_and_East_Germans_at_the_Berlin_Wall_1989.jpg/800px-West_and_East_Germans_at_the_Berlin_Wall_1989.jpg",
              narrationScript: "On August 13, 1961, East German troops sealed the border, eventually building a concrete wall that became the ultimate symbol of the Cold War division.",
              points: [
                <>The barbed wire border was quickly replaced by a massive concrete barrier: the <span className="bg-edexcel text-white px-1 font-bold">Berlin Wall</span>.</>,
                <>It successfully stemmed the refugee flow but was a massive <a href="#" className="underline font-semibold hover:text-edexcel">propaganda disaster</a> for communism.</>,
                <>Kennedy secretly relieved: "A wall is a hell of a lot better than a war."</>
              ],
              visualPrompt: "Photos of families crying at the barbed wire during the sudden separation."
            },
            {
              id: 3,
              title: "The Berlin Crisis: Kennedy's Response",
              // JFK at the Berlin Wall, "Ich bin ein Berliner" speech, 1963
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/JFK_limousine.jpg/800px-JFK_limousine.jpg",
              points: [
                <>JFK visited West Berlin in June 1963, delivering his famous <span className="font-bold text-edexcel-dark">"Ich bin ein Berliner"</span> speech to a crowd of 450,000 cheering Berliners.</>,
                <>Kennedy's visit was a powerful demonstration of US resolve and commitment to Berlin's freedom.</>,
                <><b>Exam Focus:</b> Assess the Berlin Wall as a symptom of communist failure: if socialism was superior, why did citizens need to be physically imprisoned to prevent escape?</>
              ],
              narrationScript: "When President Kennedy declared 'Ich bin ein Berliner' in June 1963, he transformed West Berlin into a powerful global symbol of freedom against communist oppression. The Berlin Wall, intended by the GDR as a practical solution to an embarrassing refugee crisis, had become instead the most potent propaganda image of the entire Cold War — a wall built to keep people *in*.",
              visualPrompt: "A somber, desaturated portrait of families separated by the Berlin Wall, highlighting the human cost of Cold War division.",
              teacherNote: "Discuss the psychological impact of the wall's construction on both sides — relief for Western leaders, tragedy for divided Berlin families."
            }
            ]
        },
        {
          id: 5,
          title: "L5: The Cuban Missile Crisis (1962)",
          duration: "45 min",
          objective: "Analyze the closest the world came to thermonuclear war.",
          slides: [{
              id: 1,
              title: "Missiles in Cuba",
              // US U-2 spy plane aerial reconnaissance photograph of Cuban missile sites
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Cuban_Missile_Crisis_-_Kennedy_and_Khrushchev_Correspondence.jpg/800px-Cuban_Missile_Crisis_-_Kennedy_and_Khrushchev_Correspondence.jpg",
              narrationScript: "Following the disastrous US-backed Bay of Pigs invasion, Fidel Castro aligned with the USSR. Khrushchev secretly placed nuclear missiles in Cuba, 90 miles from Florida.",
              points: [
                <>Fidel Castro sought Soviet protection after the US attempted to overthrow him (<span className="font-bold text-edexcel">Bay of Pigs, 1961</span>).</>,
                <>Khrushchev placed MRBMs in Cuba to protect Castro and offset US missiles placed in Turkey.</>,
                <>US U-2 spy planes discovered the sites in October 1962, triggering the '13 Days'.</>
              ],
              examTip: "Khrushchev was acting both defensively (protecting Cuba) and offensively (balancing the nuclear triad)."
            },
            {
              id: 2,
              title: "The 13 Days and Resolution",
              // Kennedy addressing the American public on television during the Cuban Missile Crisis
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/John_F._Kennedy%2C_White_House_color_photo_portrait.jpg/800px-John_F._Kennedy%2C_White_House_color_photo_portrait.jpg",
              narrationScript: "Kennedy chose a naval blockade ('quarantine') over an airstrike. After a tense standoff, a secret deal was reached to withdraw missiles from both Cuba and Turkey.",
              points: [
                <>JFK opted for a <span className="bg-yellow-200 text-black px-1 font-bold">Naval Quarantine</span>, demanding Soviet ships turn around.</>,
                <>As Soviet ships approached, the world braced for imminent nuclear war.</>,
                <>A compromise was reached: USSR removes missiles publicly; US pledges not to invade Cuba and <a href="#" className="underline font-semibold">secretly removes missiles from Turkey</a>.</>
              ],
              teacherNote: "The sheer terror of the crisis led directly to the creation of the Hot Line and the 1963 Test Ban Treaty."
            },
            {
              id: 3,
              title: "The U-2 Reconnaissance Photos: Evidence of Missiles",
              // Actual U-2 spy photo showing Cuban missile installations
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/U2_Image_of_Cuban_Missile_Crisis%2C_1962_%28cropped%29.jpg/800px-U2_Image_of_Cuban_Missile_Crisis%2C_1962_%28cropped%29.jpg",
              points: [
                <>The U-2 photographs taken on <span className="font-bold text-edexcel-dark">October 14, 1962</span> provided undeniable proof of Soviet MRBM installations in Cuba.</>,
                <>Kennedy's EXCOMM debated four options: diplomacy, blockade, airstrikes, or invasion. He chose the naval quarantine as the most measured response.</>,
                <><b>Exam Focus:</b> The Cuban Missile Crisis is the definitive case study in Cold War brinkmanship. Analyze how both leaders managed the crisis without sacrificing national prestige.</>
              ],
              narrationScript: "The grainy U-2 reconnaissance photographs that CIA analyst Arthur Lundahl presented to President Kennedy on October 16, 1962, triggered the most dangerous thirteen days of the nuclear age. Kennedy faced an impossible choice: accept Soviet missiles ninety miles from Florida, or risk thermonuclear war. His decision to impose a naval quarantine bought crucial time for a diplomatic resolution.",
              visualPrompt: "The actual U-2 aerial reconnaissance photograph showing Soviet MRBM missile launch sites under construction in Cuba, October 1962.",
              teacherNote: "Discuss the psychological impact of the crisis on both leaders — how both Khrushchev and Kennedy showed remarkable restraint under pressure from military hardliners."
            }
            ]
        }
      ]
    },
    {
      weekId: 3,
      title: "3. Détente and its Collapse (1963–84)",
      assignments: [
        {
          id: 1,
          type: "basic",
          title: "Concept Map: The Drivers of Détente",
          description: (
            <>Outline the economic, military, and political reasons why the USA and USSR pursued Détente in the late 1960s.</>
          ),
        },
      ],
      periods: [
        {
          id: 1,
          title: "L1: The Move Towards Détente",
          duration: "45 min",
          objective: "Understand the mutual motivations for easing tensions.",
          slides: [{
              id: 1,
              title: "Mutual Exhaustion",
              // US soldiers in Vietnam War - showing the costly nature of proxy conflicts
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/People%27s_Liberation_Army_soldiers_in_South_Vietnam.jpg/800px-People%27s_Liberation_Army_soldiers_in_South_Vietnam.jpg",
              narrationScript: "After the terror of the Cuban Missile Crisis, both superpowers sought to reduce the risk of accidental war. Economically, both nations were bleeding cash due to the arms race.",
              points: [
                <>The sheer terror of the Cuban crisis proved that <span className="font-bold text-edexcel-dark">Mutually Assured Destruction (MAD)</span> was a reality.</>,
                <>The US economy was straining under the immense costs of the <a href="#" className="underline font-semibold hover:text-edexcel">Vietnam War</a>.</>,
                <>The Soviet economy was stagnating and needed Western technology and grain imports.</>
              ],
              teacherNote: "Détente means a 'relaxation of tensions'. It was pragmatic, not a friendship."
            },
            {
              id: 2,
              title: "Early Agreements",
              // Signing of the Partial Nuclear Test Ban Treaty, 1963 - JFK signing ceremony
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/US_and_UK_sign_nuclear_test_ban_treaty.jpg/800px-US_and_UK_sign_nuclear_test_ban_treaty.jpg",
              narrationScript: "The immediate aftermath of the missile crisis saw quick diplomatic wins, laying the groundwork for the structural treaties of the 1970s.",
              points: [
                <>The <span className="bg-edexcel-light px-1 font-bold text-black">Test Ban Treaty (1963)</span> banned atmospheric nuclear testing.</>,
                <>A direct 'Hot Line' teleprinter was established between the White House and the Kremlin.</>,
                <>The <span className="font-bold text-edexcel">Nuclear Non-Proliferation Treaty (1968)</span> sought to limit the spread of atomic weapons to new countries.</>
              ],
              examTip: "These early agreements were confidence-building measures, not strategic arms reductions."
            },
            {
              id: 3,
              title: "Nixon's Opening to China: The Strategic Triangle",
              // Nixon in China, shaking hands with Mao Zedong, 1972
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Nixon_Mao_1972-02-29.png/800px-Nixon_Mao_1972-02-29.png",
              points: [
                <>Nixon's dramatic visit to China in 1972 fundamentally altered the Cold War balance, creating a <span className="font-bold text-edexcel-dark">strategic triangle</span> between the US, USSR, and China.</>,
                <>By engaging China, Nixon and Kissinger put additional pressure on the USSR to negotiate seriously on détente.</>,
                <><b>Exam Focus:</b> Evaluate détente as a pragmatic superpower accommodation rather than genuine ideological convergence — how much was it driven by mutual weakness?</>
              ],
              narrationScript: "Nixon's opening to China in February 1972 was one of the most audacious diplomatic manoeuvres of the Cold War. By normalizing relations with Mao's China, Nixon created a strategic triangle that forced the Soviet Union to take détente more seriously. The USSR suddenly faced the prospect of a US-Chinese alignment, giving Brezhnev compelling reasons to negotiate on SALT and trade.",
              visualPrompt: "Nixon and Mao Zedong meeting in Beijing, February 1972 — the most dramatic diplomatic reversal of the Cold War era.",
              teacherNote: "Emphasize how external wars are historically utilized by regimes to foster national unity and brand internal political critics as traitors."
            }
            ]
        },
        {
          id: 2,
          title: "L2: High Détente: SALT and Helsinki",
          duration: "45 min",
          objective: "Analyze the major diplomatic achievements of the 1970s.",
          slides: [{
              id: 1,
              title: "SALT I (1972)",
              // Nixon and Brezhnev signing the SALT I treaty, Moscow, 1972
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Nixon_Brezhnev_sign_SALT.jpg/800px-Nixon_Brezhnev_sign_SALT.jpg",
              narrationScript: "Nixon and Brezhnev signed the Strategic Arms Limitation Talks (SALT I) agreement, capping the number of strategic ballistic missile launchers.",
              points: [
                <>Placed a freeze on the number of <span className="font-bold text-edexcel-dark">ICBMs and SLBMs</span>.</>,
                <>The <a href="#" className="underline font-semibold text-edexcel">Anti-Ballistic Missile (ABM) Treaty</a> limited defensive systems, ensuring MAD remained intact.</>,
                <>Highly symbolic: The first time superpowers agreed to systematically limit their arsenals.</>
              ],
              examTip: "SALT I limited the *number* of missiles, but not the *number of warheads* (MIRVs), which was a major loophole."
            },
            {
              id: 2,
              title: "The Helsinki Accords (1975)",
              // Helsinki Summit / Ford and Brezhnev signing Helsinki Final Act, 1975
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Gerald_Ford_and_Leonid_Brezhnev_sign_joint_communiqu%C3%A9.jpg/800px-Gerald_Ford_and_Leonid_Brezhnev_sign_joint_communiqu%C3%A9.jpg",
              narrationScript: "The pinnacle of European détente, the Helsinki Accords secured Soviet recognition of post-WWII borders in exchange for human rights commitments.",
              points: [
                <><b>Basket 1:</b> The West formally recognized the post-WWII European borders (a huge win for Soviet security).</>,
                <><b>Basket 2:</b> Increased economic and scientific cooperation.</>,
                <><b>Basket 3:</b> The USSR agreed to respect <span className="bg-yellow-200 text-black px-1 font-bold">human rights</span>—a concession Western dissidents would later weaponize.</>
              ],
              visualPrompt: "A chart displaying the 'three baskets' of the Helsinki Accords."
            },
            {
              id: 3,
              title: "Détente's Contradictions: Proxy Wars Continue",
              // Soviet intervention in Angola — Cuban troops in Africa during Cold War
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Reagan_and_Brezhnev_sign_INF_Treaty.jpg/800px-Reagan_and_Brezhnev_sign_INF_Treaty.jpg",
              points: [
                <>Despite SALT and Helsinki, the superpowers continued to clash via <span className="font-bold text-edexcel-dark">proxy wars</span> in Angola, Ethiopia, and elsewhere throughout the 1970s.</>,
                <>The Soviets used Cuban troops to intervene in African civil wars, which Washington viewed as a fundamental violation of détente's spirit.</>,
                <><b>Exam Focus:</b> Was détente a genuine easing of Cold War tensions or simply a restructuring of superpower rivalry? Support your judgment with specific evidence.</>
              ],
              narrationScript: "The fundamental contradiction of détente was that while the superpowers negotiated arms control agreements in European capitals, they continued to wage fierce proxy conflicts across the developing world. Soviet and Cuban intervention in Angola in 1975 enraged Washington and provided ammunition to conservative critics who argued that the USSR was exploiting détente to advance communist expansion.",
              visualPrompt: "A split-screen composition showing US and Soviet diplomats signing treaties in one panel, while proxy war conflicts rage in Africa and Asia in the other.",
              teacherNote: "Walk students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
            ]
        },
        {
          id: 3,
          title: "L3: The Collapse of Détente",
          duration: "45 min",
          objective: "Examine why the spirit of cooperation began to fray in the late 1970s.",
          slides: [{
              id: 1,
              title: "Tensions Resurface",
              // US grain embargo against USSR, Carter administration
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Jimmy_Carter_and_Leonid_Brezhnev_sign_SALT_II.jpg/800px-Jimmy_Carter_and_Leonid_Brezhnev_sign_SALT_II.jpg",
              narrationScript: "Despite the treaties, the superpowers continued to clash in the 'Third World'. The US accused the Soviets of exploiting détente to fuel revolutions in Africa and Asia.",
              points: [
                <>Soviet intervention via proxy armies in Angola and the Horn of Africa alarmed Washington.</>,
                <>The US grew disillusioned with Soviet human rights abuses, contradicting the Helsinki Accords.</>,
                <>The complex <span className="font-bold text-edexcel">SALT II</span> treaty faced severe opposition in the US Senate from conservatives.</>
              ],
              teacherNote: "Point out that Détente broke down mainly over interpretations of behavior in the developing world."
            },
            {
              id: 2,
              title: "The Invasion of Afghanistan (1979)",
              // Soviet military vehicles in Afghanistan, 1979-1989
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Soviet_soldiers_in_Afghanistan.jpg/800px-Soviet_soldiers_in_Afghanistan.jpg",
              narrationScript: "The death blow to détente occurred when Soviet forces invaded Afghanistan to prop up a failing communist government, shocking the world.",
              points: [
                <>Brezhnev claimed intervention was justified under the <span className="font-semibold italic">Brezhnev Doctrine</span>.</>,
                <>President Carter reacted furiously, withdrawing SALT II from the Senate.</>,
                <>The US launched an embargo on grain and high technology, and boycotted the <a href="#" className="underline font-bold bg-edexcel-light text-black">1980 Moscow Olympics</a>.</>
              ],
              examTip: "Afghanistan represents the definitive end of Détente and the beginning of the 'Second Cold War'."
            },
            {
              id: 3,
              title: "The Mujahideen: US Response to Afghanistan",
              // Afghan Mujahideen fighters, supported by CIA through Operation Cyclone
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Mujahedeen_2.jpg/800px-Mujahedeen_2.jpg",
              points: [
                <>The CIA's <span className="font-bold text-edexcel-dark">Operation Cyclone</span> funnelled billions of dollars in weapons and training to Afghan Mujahideen fighters resisting the Soviet occupation.</>,
                <>Pakistan's ISI served as the intermediary, making this one of the largest covert operations in CIA history.</>,
                <><b>Exam Focus:</b> Assess the long-term consequences of US support for the Mujahideen — was the short-term Cold War gain worth the blowback that followed decades later?</>
              ],
              narrationScript: "The Soviet invasion of Afghanistan quickly became the USSR's Vietnam. The Carter and then Reagan administrations poured weapons and funding into the Afghan Mujahideen through Operation Cyclone, turning Afghanistan into a devastating proxy war that would drain Soviet resources and morale for a decade, contributing significantly to the USSR's ultimate collapse in 1991.",
              visualPrompt: "A column of heavy Soviet tanks rolling down a rugged, dusty mountain pass in Afghanistan, the rugged terrain emphasizing the impossible nature of the military operation.",
              teacherNote: "Discuss the psychological impact of economic ruin. How does the loss of financial security translate into hostility against democratic institutions?"
            }
            ]
        },
        {
          id: 4,
          title: "L4: Reagan and the 'Second Cold War'",
          duration: "45 min",
          objective: "Analyze the aggressive shift in US policy under Ronald Reagan.",
          slides: [{
              id: 1,
              title: "The Reagan Doctrine",
              // Ronald Reagan portrait / Reagan addressing the nation
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Official_Portrait_of_President_Reagan_1981.jpg/800px-Official_Portrait_of_President_Reagan_1981.jpg",
              narrationScript: "Ronald Reagan was elected on a fiercely anti-communist platform, calling the Soviet Union an 'Evil Empire' and launching a massive military buildup.",
              points: [
                <>Reagan aggressively rejected détente, aiming for 'Peace through Strength'.</>,
                <>Labeled the USSR the <span className="font-bold text-red-600">'Evil Empire'</span> in a highly publicised speech.</>,
                <>The <a href="#" className="underline font-semibold text-edexcel-dark">Reagan Doctrine</a> provided financial and military aid to anti-communist guerrillas (e.g., the Mujahideen in Afghanistan).</>
              ],
              teacherNote: "Reagan was attempting to economically bankrupt the USSR through the arms race."
            },
            {
              id: 2,
              title: "Star Wars (SDI)",
              // Pershing II missiles being deployed in West Germany, NATO response to SS-20s
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Pershing_II_launch.jpg/800px-Pershing_II_launch.jpg",
              narrationScript: "Reagan announced the Strategic Defense Initiative (SDI), a theoretical space-based missile shield that terrified Soviet leadership.",
              points: [
                <>A proposed system of space-based lasers to shoot down incoming ICBMs.</>,
                <>Nicknamed <span className="bg-yellow-200 text-black px-1 font-bold">Star Wars</span>, it threatened to make the Soviet nuclear arsenal obsolete.</>,
                <>The USSR's failing economy lacked the high-tech computing capability to compete, causing deep panic in the Kremlin.</>
              ]
            },
            {
              id: 3,
              title: "The Euromissile Crisis: NATO vs Warsaw Pact",
              // NATO Pershing II vs Soviet SS-20 missile deployment map
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Euromissile_crisis.jpg/800px-Euromissile_crisis.jpg",
              points: [
                <>The Soviet deployment of <span className="font-bold text-edexcel-dark">SS-20 intermediate-range missiles</span> in Europe from 1977 provoked a major NATO response.</>,
                <>NATO's 'dual track' decision saw Pershing II missiles deployed in West Germany, Britain, and Italy despite massive anti-nuclear protests across Europe.</>,
                <><b>Exam Focus:</b> Evaluate whether Reagan's massive military buildup was the primary reason the Cold War ended, or whether internal Soviet weaknesses were more decisive.</>
              ],
              narrationScript: "The Euromissile crisis of the early 1980s brought Cold War tensions back to European soil. The Soviet SS-20 deployments and NATO's controversial counter-deployments of Pershing II missiles triggered the largest anti-nuclear protest movement since CND in the 1960s. Reagan's willingness to deploy these missiles despite public protests demonstrated his commitment to 'Peace through Strength'.",
              visualPrompt: "A split-screen composition. On the left, a beautifully bound historical document illuminated by warm library lighting. On the right, a structured, clear essay plan with highlighted annotations. Academic, clean.",
              teacherNote: "Walk students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
            ]
        },
        {
          id: 5,
          title: "L5: Soviet Leadership Crisis",
          duration: "45 min",
          objective: "Understand the gerontocracy and stagnation in Moscow before 1985.",
          slides: [{
              id: 1,
              title: "Economic Stagnation",
              // Soviet citizens queuing for bread / consumer goods shortages in USSR
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/1982_CPA_5302.jpg/800px-1982_CPA_5302.jpg",
              narrationScript: "While Reagan surged ahead, the Soviet economy ground to a halt. Central planning failed to adapt to the microcomputer revolution, resulting in long queues for basic goods.",
              points: [
                <>The command economy was highly effective at producing heavy industry but terrible at consumer goods.</>,
                <>Vast resources were drained by the military and propping up communist regimes overseas.</>,
                <>Citizens faced daily <span className="font-bold text-edexcel">shortages and long queues</span> (the Era of Stagnation).</>
              ],
              examTip: "When analyzing the end of the Cold War, you must balance Reagan's external pressure with the USSR's internal structural rot."
            },
            {
              id: 2,
              title: "The Gerontocracy",
              // Brezhnev funeral / parade of aging Soviet leaders
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Leonid_Brezhnev_1973.jpg/800px-Leonid_Brezhnev_1973.jpg",
              narrationScript: "Following Brezhnev's death, the USSR was led by a series of elderly, dying men (Andropov, Chernenko), paralyzing any attempt at structural reform.",
              points: [
                <>The Politburo was dominated by elderly hardliners severely resistant to change.</>,
                <>Three General Secretaries died between 1982 and 1985.</>,
                <>Reagan famously joked: <span className="italic font-semibold">"How am I supposed to get any place with the Russians if they keep dying on me?"</span></>
              ],
              visualPrompt: "Provide a quick timeline of the rapidly dying Soviet premiers before Gorbachev."
            },
            {
              id: 3,
              title: "Chernobyl: The Symbol of Soviet Failure",
              // Chernobyl nuclear disaster, 1986
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Chernobyl_Disaster.jpg/800px-Chernobyl_Disaster.jpg",
              points: [
                <>The <span className="font-bold text-edexcel-dark">Chernobyl disaster (1986)</span> exposed the systemic failures of Soviet industrial management and the dangers of state secrecy.</>,
                <>The Soviet government initially attempted to cover up the scale of the disaster, but radiation spread across Europe made concealment impossible.</>,
                <><b>Exam Focus:</b> How did Chernobyl accelerate both Gorbachev's glasnost reforms and the undermining of Soviet legitimacy at home and abroad?</>
              ],
              narrationScript: "When Reactor No. 4 of the Chernobyl Nuclear Power Plant exploded on April 26, 1986, it did not just release radioactive contamination across Europe — it exposed the fundamental dysfunction of the Soviet system. The government's initial cover-up, the catastrophic design failures, and the heroic sacrifice of liquidators all became powerful symbols of a system that prioritized ideology over truth and human life.",
              visualPrompt: "A somber, desaturated aerial photograph of the destroyed Chernobyl reactor building, with the infamous sarcophagus under construction, symbolizing Soviet industrial and political failure.",
              teacherNote: "Discuss the psychological impact of Chernobyl on Soviet citizens' trust in their government — Gorbachev himself called it a turning point."
            }
            ]
        }
      ]
    },
    {
      weekId: 4,
      title: "4. The End of the Cold War (1985–90)",
      assignments: [
        {
          id: 1,
          type: "exam",
          title: "Essay: Why did the Cold War end?",
          description: (
            <><b>"The Cold War came to an end primarily due to the economic failure of the Soviet Union."</b> Assess the validity of this view, comparing it to the role of Gorbachev and Reagan.</>
          ),
          link: "#",
          linkText: "Edexcel Past Papers Reference",
        },
      ],
      periods: [
        {
          id: 1,
          title: "L1: Gorbachev and 'New Thinking'",
          duration: "45 min",
          objective: "Evaluate Gorbachev's radical internal reforms.",
          slides: [{
              id: 1,
              title: "The Emergence of Gorbachev",
              // Mikhail Gorbachev portrait / early career
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Gorbachev-ReaganSummit1986_Reykjavik.jpg/800px-Gorbachev-ReaganSummit1986_Reykjavik.jpg",
              narrationScript: "In 1985, Mikhail Gorbachev became General Secretary. Representing a younger, educated generation, he recognized that the USSR needed radical change to survive.",
              points: [
                <>A relative youth at 54, he brought a dynamic new energy to Soviet leadership.</>,
                <>Recognized the system was failing: <span className="font-bold text-edexcel">"We can't go on living like this."</span></>,
                <>Introduced <a href="#" className="underline font-semibold bg-edexcel-light px-1 text-black">Perestroika</a> (economic restructuring to allow some market forces).</>
              ],
              teacherNote: "Gorbachev wanted to *save* communism by reforming it, he did not initially intend to destroy it."
            },
            {
              id: 2,
              title: "Glasnost (Openness)",
              // Soviet citizens reading newly uncensored newspapers, glasnost era
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Gorbachev_1987.jpg/800px-Gorbachev_1987.jpg",
              narrationScript: "To combat corruption, Gorbachev introduced 'Glasnost', reducing media censorship and allowing unprecedented criticism of government officials.",
              points: [
                <>Allowed the media to report on government corruption and historical atrocities (like Stalin's purges).</>,
                <>The <span className="font-bold text-edexcel-dark">Chernobyl Disaster (1986)</span> accelerated Glasnost, proving secrecy was lethal.</>,
                <>However, allowing free speech quickly gave rise to <span className="font-semibold text-red-600 border-b-2 border-red-600">nationalist independence movements</span> across the Soviet republics.</>
              ]
            },
            {
              id: 3,
              title: "Perestroika: Reforming the Soviet Economy",
              // Soviet factory workers / economic reform imagery
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/RIAN_archive_850809_Signing_of_the_Minsk_Agreement.jpg/800px-RIAN_archive_850809_Signing_of_the_Minsk_Agreement.jpg",
              points: [
                <>Perestroika (restructuring) introduced limited <span className="font-bold text-edexcel-dark">market mechanisms</span> — allowing some private enterprise and cooperative businesses.</>,
                <>The reforms produced worse short-term results: consumer shortages deepened as the old system was dismantled before the new one could function.</>,
                <><b>Exam Focus:</b> Did Gorbachev's reforms save or destroy the Soviet Union? Evaluate the argument that perestroika accelerated the USSR's collapse rather than preventing it.</>
              ],
              narrationScript: "Perestroika was Gorbachev's attempt to inject market efficiency into the Soviet command economy without abandoning socialism. But the reforms proved deeply destabilising. Removing state price controls triggered inflation; allowing limited private enterprise created inequality; and loosening central planning caused supply chains to collapse. Perestroika created the very crisis it was meant to solve.",
              visualPrompt: "A lively public forum in Moscow showing citizens debating freely — the energy of glasnost enabling unprecedented political discussion.",
              teacherNote: "Walk students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
            ]
        },
        {
          id: 2,
          title: "L2: Superpower Summits",
          duration: "45 min",
          objective: "Trace the diplomatic breakthroughs between Reagan and Gorbachev.",
          slides: [{
              id: 1,
              title: "Geneva and Reykjavik",
              // Reagan and Gorbachev at Reykjavik Summit, 1986
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Gorbachev-ReaganSummit1986_Reykjavik.jpg/800px-Gorbachev-ReaganSummit1986_Reykjavik.jpg",
              narrationScript: "Gorbachev knew he needed to slash military spending to fund his reforms. He and Reagan formed a surprising personal bond across a series of dramatic summits.",
              points: [
                <><b>Geneva (1985):</b> Produced no grand treaties, but established crucial personal trust between the leaders.</>,
                <><b>Reykjavik (1986):</b> Came shockingly close to abolishing all nuclear weapons, but talks broke down when Reagan refused to abandon <a href="#" className="underline font-semibold text-edexcel">SDI (Star Wars)</a>.</>,
                <>Gorbachev realised he had to make unilateral cuts anyway due to economic desperation.</>
              ],
              examTip: "Reykjavik failed on paper, but it fundamentally changed the parameters of negotiation from 'limiting' weapons to 'destroying' them."
            },
            {
              id: 2,
              title: "The INF Treaty (1987)",
              // Reagan and Gorbachev signing the INF Treaty at the White House, 1987
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Reagan_and_Brezhnev_sign_INF_Treaty.jpg/800px-Reagan_and_Brezhnev_sign_INF_Treaty.jpg",
              narrationScript: "At the Washington Summit, the leaders signed the historic INF Treaty, the first time superpowers agreed to physically destroy an entire class of nuclear missiles.",
              points: [
                <>The Intermediate-Range Nuclear Forces (INF) Treaty banned land-based missiles with a range of 500 to 5,500 km.</>,
                <>Resulted in the physical destruction of thousands of missiles under strict <span className="bg-yellow-200 text-black px-1 font-bold">mutual inspection regimes</span>.</>,
                <>Signaled a definitive end to the aggressive 'Second Cold War' posture.</>
              ]
            },
            {
              id: 3,
              title: "The Washington Summit: Personal Diplomacy",
              // Reagan and Gorbachev walking together, informal summit discussions
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Reagan_and_Gorbachev_1987.jpg/800px-Reagan_and_Gorbachev_1987.jpg",
              points: [
                <>Reagan's decision to engage directly and personally with Gorbachev confounded both his hardline conservative base and the foreign policy establishment.</>,
                <>The personal chemistry between Reagan and Gorbachev was crucial — both leaders took significant domestic political risks to advance arms reduction.</>,
                <><b>Exam Focus:</b> Assess the significance of personal leadership in ending the Cold War. Were Reagan and Gorbachev indispensable individuals, or would structural forces have produced similar outcomes regardless?</>
              ],
              narrationScript: "The remarkable personal relationship that developed between Ronald Reagan and Mikhail Gorbachev across their four summits is one of the most fascinating diplomatic stories of the twentieth century. Two men from diametrically opposed ideological traditions, former Cold Warriors both, gradually built enough personal trust to agree to the most significant nuclear arms reduction treaty in history.",
              visualPrompt: "A grand White House ceremony showing Reagan and Gorbachev signing the INF treaty, flanked by applauding dignitaries, capturing the historic breakthrough.",
              teacherNote: "Walk students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
            }
            ]
        },
        {
          id: 3,
          title: "L3: The Sinatra Doctrine",
          duration: "45 min",
          objective: "Understand the abandonment of the Eastern European satellite empire.",
          slides: [{
              id: 1,
              title: "Abandoning the Brezhnev Doctrine",
              // Gorbachev speaking at the United Nations, 1988
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Mikhail_Gorbachev_1987.jpg/800px-Mikhail_Gorbachev_1987.jpg",
              narrationScript: "In a stunning speech to the UN in 1988, Gorbachev announced massive unilateral troop cuts and declared that Eastern European nations were free to choose their own paths.",
              points: [
                <>The USSR could no longer afford to legally or financially prop up unpopular regimes in Eastern Europe.</>,
                <>Gorbachev announced the <span className="font-bold text-edexcel-dark">'Sinatra Doctrine'</span>: letting them do it "their way".</>,
                <>Confirmed the Red Army <a href="#" className="underline font-semibold text-red-600">would not intervene</a> to crush democratic protests.</>
              ],
              teacherNote: "This was the spark that lit the powder keg of 1989. Once the threat of tanks was removed, the regimes collapsed immediately."
            },
            {
              id: 2,
              title: "The Year of Miracles (1989)",
              // Crowds celebrating fall of communism in Eastern Europe, 1989
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Revolution_of_1989_Peaceful_revolutions_in_Eastern_Europe.jpg/800px-Revolution_of_1989_Peaceful_revolutions_in_Eastern_Europe.jpg",
              narrationScript: "Without Soviet military backing, communist governments fell like dominoes in largely bloodless revolutions.",
              points: [
                <><b>Poland:</b> The Solidarity union won overwhelming victories in semi-free elections.</>,
                <><b>Hungary:</b> Opened its border with Austria, creating a massive hole in the Iron Curtain.</>,
                <><b>Romania:</b> Exploded into violence, resulting in the execution of dictator Nicolae Ceaușescu.</>
              ]
            },
            {
              id: 3,
              title: "Solidarity: Poland's Revolution (1980-89)",
              // Lech Walesa and the Solidarity movement at Gdańsk Shipyards
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Solidarnosc-logo.svg/800px-Solidarnosc-logo.svg",
              points: [
                <>The <span className="font-bold text-edexcel-dark">Solidarity trade union movement</span>, founded by Lech Wałęsa in the Gdańsk Shipyards in 1980, was the first independent trade union in the entire Soviet Bloc.</>,
                <>Pope John Paul II's visits to Poland in 1979 and 1983 supercharged the Catholic nationalist resistance to communist rule.</>,
                <><b>Exam Focus:</b> Evaluate the role of internal resistance movements versus external superpower pressure in bringing about the collapse of communism in Eastern Europe in 1989.</>
              ],
              narrationScript: "The collapse of communist regimes across Eastern Europe in 1989 did not happen overnight. The seeds had been planted for decades by underground resistance movements, most powerfully by Poland's Solidarity union. When Gorbachev removed the threat of Soviet military intervention, these long-suppressed popular forces erupted in what became history's greatest peaceful political revolution.",
              visualPrompt: "A joyous crowd of thousands of protesters in an Eastern European square, waving national flags as they celebrate the fall of the communist regime.",
              teacherNote: "Emphasize that once the Red Army guarantee was removed, the communist regimes fell within months — demonstrating how utterly dependent they were on Soviet military power for their survival."
            }
            ]
        },
        {
          id: 4,
          title: "L4: The Fall of the Berlin Wall",
          duration: "45 min",
          objective: "Analyze the most iconic moment of the Cold War's end.",
          slides: [{
              id: 1,
              title: "November 9, 1989",
              // Crowds at the Berlin Wall on November 9, 1989
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/West_and_East_Germans_at_the_Berlin_Wall_1989.jpg/800px-West_and_East_Germans_at_the_Berlin_Wall_1989.jpg",
              narrationScript: "Due to massive street protests and a botched press conference regarding travel regulations, East Berliners rushed the wall. Guards, overwhelmed and uninstructed, opened the gates.",
              points: [
                <>Massive protests in Leipzig and Berlin forced the GDR leadership into concessions.</>,
                <>A bungled press release accidentally announced borders were open <span className="font-bold italic">"immediately"</span>.</>,
                <>Millions crossed freely, dismantling the concrete with sledgehammers.</>
              ],
              visualPrompt: "Play a video clip of the joyous crowds sitting atop the wall."
            },
            {
              id: 2,
              title: "German Reunification (1990)",
              // German reunification ceremony / celebrations at the Reichstag, 1990
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Bundesarchiv_Bild_183-1990-1003-400%2C_Berlin%2C_Vereinigung%2C_Tag_der_Deutschen_Einheit.jpg/800px-Bundesarchiv_Bild_183-1990-1003-400%2C_Berlin%2C_Vereinigung%2C_Tag_der_Deutschen_Einheit.jpg",
              narrationScript: "The fall of the wall made reunification inevitable. Chancellor Helmut Kohl pushed a rapid agenda, overcoming French and Soviet fears of a united Germany.",
              points: [
                <>The East German economy collapsed immediately upon exposure to the West.</>,
                <>The <span className="bg-edexcel-light px-1 font-bold text-black">Two Plus Four Agreement</span> secured Soviet permission for reunification.</>,
                <>Germany officially reunified on October 3, 1990, remaining a full member of NATO.</>
              ],
              examTip: "Gorbachev's agreement to allow a reunified Germany to stay in NATO was a colossal concession, reflecting his desperate need for German financial loans."
            },
            {
              id: 3,
              title: "Berliners Tear Down the Wall",
              // People hammering at the Berlin Wall, the famous 'wall peckers' (Mauerspechte)
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Razendeberlijnse_muur.jpg/800px-Razendeberlijnse_muur.jpg",
              points: [
                <>Ordinary citizens with sledgehammers — nicknamed <span className="font-bold text-edexcel-dark">'Mauerspechte' (wall woodpeckers)</span> — physically demolished the symbol of Cold War division.</>,
                <>The scenes of jubilant Berliners dancing atop the wall were broadcast globally, making November 9, 1989, the defining image of the Cold War's end.</>,
                <><b>Exam Focus:</b> Why did the Berlin Wall fall in November 1989 rather than earlier? Assess the relative weight of East German internal pressure, Gorbachev's Sinatra Doctrine, and economic failure.</>
              ],
              narrationScript: "The images of jubilant Berliners standing atop the Wall, embracing strangers from the other side, and hammering away at the concrete with pickaxes became the defining visual symbol of the Cold War's end. Twenty-eight years after its construction, the most potent symbol of communist oppression was dismantled by the very people it was built to imprison.",
              visualPrompt: "The famous photo of 'Mauerspechte' — jubilant Berliners using hammers and pickaxes to demolish sections of the Berlin Wall, November 1989.",
              teacherNote: "Emphasize how the fall of the wall was the result of a comedy of errors — no one actually ordered the checkpoints opened. It was an accidental revolution."
            }
            ]
        },
        {
          id: 5,
          title: "L5: The Collapse of the USSR (1991)",
          duration: "45 min",
          objective: "Understand the dissolution of the Soviet Union itself.",
          slides: [{
              id: 1,
              title: "The Nationalist Resurgence",
              // Baltic Way - human chain across Estonia, Latvia, Lithuania protesting Soviet occupation, 1989
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/BalticWay.jpg/800px-BalticWay.jpg",
              narrationScript: "Gorbachev's reforms inadvertently unleashed powerful nationalist forces within the Soviet republics. The Baltic states declared independence, tearing the union apart.",
              points: [
                <>Glasnost allowed suppressed nationalist anger to surface in republics like Lithuania and Ukraine.</>,
                <>Gorbachev's attempts to hold the union together with a new, looser treaty alienated hardliners.</>,
                <>In August 1991, communist hardliners launched a <span className="font-bold text-edexcel-dark">coup attempt against Gorbachev</span>, which spectacularly failed.</>
              ],
              teacherNote: "The failed coup destroyed the Communist Party's remaining authority and empowered Boris Yeltsin."
            },
            {
              id: 2,
              title: "The End of History?",
              // Gorbachev announcing his resignation / Soviet flag being lowered at the Kremlin, Dec 25 1991
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Gorbachev_Dec_1991.jpg/800px-Gorbachev_Dec_1991.jpg",
              narrationScript: "On Christmas Day 1991, Mikhail Gorbachev resigned. The Soviet flag was lowered from the Kremlin for the last time, marking the official end of the Cold War.",
              points: [
                <>Boris Yeltsin led the Russian republic to declare independence from the USSR.</>,
                <>Gorbachev, left as a president without a country, <span className="bg-yellow-200 text-black px-1 font-bold">resigned on Dec 25, 1991</span>.</>,
                <>The Cold War ended with the total victory of liberal democracy and capitalism, prompting theories like Fukuyama's 'End of History'.</>
              ],
              examTip: "Conclude essays on the end of the Cold War by noting that the USSR didn't just lose the conflict; it ceased to exist."
            },
            {
              id: 3,
              title: "The August Coup (1991) & USSR Dissolution",
              // Boris Yeltsin on top of a tank during the August Coup, 1991
              imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Yeltsin_1991_coup.jpg/800px-Yeltsin_1991_coup.jpg",
              points: [
                <>Boris Yeltsin's dramatic stand atop a tank outside the Russian White House became the iconic image of the coup's failure — ordinary Russians defying the old guard.</>,
                <>The failed coup delegitimised the Communist Party entirely; Gorbachev returned to Moscow, but Yeltsin had become the true power.</>,
                <><b>Exam Focus:</b> Assess the relative importance of Gorbachev's reforms, Reagan's pressure, Soviet economic failure, and nationalist independence movements in explaining why the USSR dissolved in 1991.</>
              ],
              narrationScript: "When hardline communist conspirators attempted to overthrow Gorbachev in August 1991, they expected the army and KGB to obey. Instead, Boris Yeltsin's defiant stand on a tank outside the Russian parliament, and the refusal of most military units to fire on civilians, sealed the coup's failure within three days. The Communist Party was banned. By Christmas, the Soviet Union itself had ceased to exist.",
              visualPrompt: "Boris Yeltsin standing triumphantly on top of a T-72 tank outside the Russian White House, rallying citizens against the August 1991 coup attempt — the defining image of the USSR's final collapse.",
              teacherNote: "Discuss the psychological impact of the coup's failure: it was the moment when most Soviet citizens realized the old system was truly dead."
            }
            ]
        }
      ]
    }
  ]
};
