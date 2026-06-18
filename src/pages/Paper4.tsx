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
"4A": {
    id: "4A",
    title: "The Making of Modern Europe, 1805\u201371",
    description: "Study the downfall of the Napoleonic Empire and the subsequent international relations in Europe up to 1871. Focus on the significant developments culminating in the unifications of Germany and Italy.",
    syllabus: [
      {
        id: 1,
        title: "1. The Restructuring of Europe",
        subtitle: "1805\u201315",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "1.1",
            title: "Napoleonic Europe and the Congress of Vienna",
            blocks: [
              { type: 'text', content: "The Napoleonic Wars (1805\u201315) redrew the map of Europe, and the Congress of Vienna (1814\u201315) established a new international order." },
              { type: 'list', items: [
                "The Napoleonic Empire at its height: French control over most of Europe, the Continental System, and the spread of the Napoleonic Code.",
                "Napoleon\u2019s defeat: The disastrous Russian campaign (1812), the War of Liberation (1813), and Waterloo (1815).",
                "The Congress of Vienna: Metternich\u2019s leadership, the principle of legitimacy, the balance of power, and the containment of France.",
                "The Concert of Europe: The Quadruple Alliance and the Congress System aiming to maintain peace and suppress revolution."
              ] },
              { type: 'keyTerm', term: "Congress of Vienna", definition: "The 1814\u201315 conference of European powers that redrew borders and established a conservative order based on legitimacy and balance of power." }
            ]
          },
          {
            id: "1.2",
            title: "The Age of Metternich",
            blocks: [
              { type: 'text', content: "The period 1815\u201348 saw the dominance of conservative forces suppressing liberal and nationalist movements." },
              { type: 'list', items: [
                "Metternich\u2019s Austria: The centre of European conservatism, opposing constitutional government and national self\u2011determination.",
                "The Carlsbad Decrees (1819): Repressive measures in the German Confederation against liberal and nationalist agitation.",
                "The Greek War of Independence (1821\u201332): A successful nationalist uprising against Ottoman rule, supported by Britain, France, and Russia.",
                "Revolutions of 1830: France (July Revolution), Belgium (independence), Poland (suppressed), and Italy (uprisings)."
              ] },
              { type: 'examTip', content: "The Congress of Vienna is a classic interpretation question: was it a far\u2011sighted peace settlement that kept Europe at peace for 99 years, or a reactionary system that suppressed legitimate national aspirations?" }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "2. The Revolutions of 1848 and Their Aftermath",
        subtitle: "1848\u201358",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "4A-2-1",
            year: "June 2024",
            question: "How far do you agree that the Revolutions of 1848 failed primarily because of divisions among the revolutionaries?",
            link: "/past-papers/paper-4/Option-4A/QP/June 2024 (IAL) QP 4A.pdf",
            writingGuide: [
              { title: "1. Introduction", instruction: "Define the Revolutions of 1848 and their pan\u2011European nature. State your thesis on why they failed.", hint: "Divisions between liberals, democrats, and nationalists were fatal, but so was the resilience of conservative forces and the army.", template: "This essay will argue that [insert your thesis statement here]." },
              { title: "2. The Case FOR: Divisions Among Revolutionaries", instruction: "Argue that internal divisions caused the revolutions to fail.", hint: "Liberals vs radicals, bourgeois vs workers, German vs Czech in Prague, Hungarian vs Croat ethnic tensions.", template: "On one hand, revolutionary divisions were critical..." },
              { title: "3. The Case AGAINST: Conservative Resilience", instruction: "Discuss the strength of the old regimes.", hint: "The army remained loyal (Austrian army, Prussian army), the monarchy retained its prestige, and conservatives used divide-and-rule tactics.", template: "However, the resilience of conservative institutions was equally important..." },
              { title: "4. Alternative Factor: Economic Collapse", instruction: "Evaluate the role of economic factors in the revolutions\u2019 failure.", hint: "The economic crisis (unemployment, food prices) that triggered the revolutions also undermined them as the middle class withdrew in fear of socialism.", template: "Economic crisis both sparked and doomed the revolutions..." },
              { title: "5. Conclusion", instruction: "Synthesise the factors.", hint: "Conclude that revolutionary divisions were the primary reason, but conservative resilience and economic panic were decisive contributing factors.", template: "In conclusion, while revolutionary disunity was the most significant factor..." }
            ]
          }
        ],
        sections: [
          {
            id: "2.1",
            title: "The Revolutions of 1848",
            blocks: [
              { type: 'text', content: "The Revolutions of 1848 swept across Europe, toppling governments from Paris to Vienna, but the new order collapsed almost as quickly as it had risen." },
              { type: 'list', items: [
                "France: The February Revolution overthrew Louis\u2011Philippe, establishing the Second Republic. Louis Napoleon (Napoleon III) was elected President, then Emperor.",
                "The Austrian Empire: Metternich fled Vienna. Uprisings in Vienna, Budapest, Prague, and northern Italy challenged Habsburg rule.",
                "Prussia and Germany: Frederick William IV was forced to grant a constitution. The Frankfurt Parliament attempted to create a unified German state.",
                "Italy: Uprisings in Milan, Venice, Rome, and Sicily against Austrian domination and local rulers."
              ] },
              { type: 'keyTerm', term: "Frankfurt Parliament", definition: "The 1848\u201349 all\u2011German national assembly that attempted to create a unified, liberal German state but failed and was dissolved." }
            ]
          },
          {
            id: "2.2",
            title: "The Conservative Reaction (1849\u201358)",
            blocks: [
              { type: 'text', content: "By 1849, the old powers had reasserted their authority, ushering in a decade of renewed conservatism." },
              { type: 'list', items: [
                "The counter\u2011revolution: Austrian and Prussian armies crushed the uprisings. The Frankfurt Parliament was dissolved; German Confederation restored.",
                "France: Louis Napoleon\u2019s coup d\u2019\u00e9tat (1851) established the Second Empire, combining authoritarian rule with popular plebiscites.",
                "The Crimean War (1854\u201356): Weakened Russia and Austria, creating opportunities for Piedmont (Cavour) and Prussia (Bismarck)."
              ] },
              { type: 'examTip', content: "1848 was the turning point that didn\u2019t turn. The failure of liberal nationalism shifted the initiative from popular movements to state\u2011led unification from above (Bismarck, Cavour)." }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "3. The Unifications of Italy and Germany",
        subtitle: "1858\u201371",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "3.1",
            title: "Italian Unification (Risorgimento)",
            blocks: [
              { type: 'text', content: "Italy was unified between 1859 and 1871 under the leadership of Piedmont\u2011Sardinia, combining diplomacy, war, and popular nationalism." },
              { type: 'list', items: [
                "Cavour\u2019s diplomacy: Prime Minister of Piedmont, he secured French support against Austria at Plombi\u00e8res (1858).",
                "The Wars of Unification: The Austro\u2011Franco\u2011Italian War (1859), Garibaldi\u2019s Expedition of the Thousand (1860) in the south, and the capture of Rome (1870).",
                "The role of nationalism: Mazzini\u2019s \u2018Young Italy\u2019 movement inspired popular support; Garibaldi\u2019s volunteer army symbolised national liberation.",
                "The completed unification: Victor Emmanuel II of Piedmont became King of Italy (1861); Venice (1866) and Rome (1870) were added."
              ] },
              { type: 'keyTerm', term: "Risorgimento", definition: "The 19th\u2011century Italian unification movement (literally \u2018resurgence\u2019), combining political, cultural, and military efforts to create a unified Italian nation." }
            ]
          },
          {
            id: "3.2",
            title: "German Unification",
            blocks: [
              { type: 'text', content: "German unification was achieved by Bismarck through a deliberate policy of \u2018iron and blood\u2019 \u2014 using Prussian military power to forge a unified German Empire." },
              { type: 'list', items: [
                "Bismarck\u2019s appointment (1862): As Prussian Minister President, he defied the Prussian parliament to fund army reform (the constitutional conflict).",
                "The wars of unification: The Danish War (1864), the Austro\u2011Prussian War (1866 \u2014 the Seven Weeks\u2019 War), and the Franco\u2011Prussian War (1870\u201371).",
                "The North German Confederation (1867): Prussia dominated a united north German state under Prussian leadership.",
                "The German Empire (1871): After the defeat of France, Bismarck proclaimed the German Empire at Versailles. The constitution created a federal state dominated by Prussia."
              ] },
              { type: 'examTip', content: "Compare and contrast Italian and German unification: Cavour\u2019s diplomacy vs. Bismarck\u2019s \u2018blood and iron\u2019; popular nationalism (Garibaldi) vs. state\u2011led war (Prussian army)." }
            ]
          }
        ]
      }
    ]
  },
"4B": {
    id: "4B",
    title: "The World in Crisis, 1879\u20131945",
    description: "Evaluate historical interpretations on the reasons for the outbreak of war in 1914. Explore international relations between 1914 and 1945, analysing the attempts to achieve peace and victory in conflict.",
    syllabus: [
      {
        id: 1,
        title: "1. The Origins of the First World War",
        subtitle: "1879\u20131914",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "1.1",
            title: "Alliances and Ententes",
            blocks: [
              { type: 'text', content: "The development of the alliance system between 1879 and 1914 divided Europe into two armed camps, creating the conditions for a general European war." },
              { type: 'list', items: [
                "Bismarck\u2019s alliance system: The Dual Alliance (1879) with Austria, the Triple Alliance (1882) with Italy, and the Reinsurance Treaty (1887) with Russia.",
                "The end of Bismarck\u2019s system (1890): Wilhelm II\u2019s dismissal of Bismarck led to the lapse of the Reinsurance Treaty and the Franco\u2011Russian Alliance (1894).",
                "The Entente Cordiale (1904): Britain and France settled colonial differences, responding to German naval expansion.",
                "The Triple Entente (1907): Britain, France, and Russia formed a loose alignment against the Central Powers."
              ] },
              { type: 'keyTerm', term: "Triple Entente", definition: "The alignment of Britain, France, and Russia formed between 1904 and 1907, which opposed the Triple Alliance of Germany, Austria\u2011Hungary, and Italy." }
            ]
          },
          {
            id: "1.2",
            title: "Crises and the Road to War",
            blocks: [
              { type: 'text', content: "A series of international crises in the decade before 1914 heightened tensions and hardened the alliance commitments." },
              { type: 'list', items: [
                "The Moroccan Crises (1905, 1911): German attempts to challenge French influence in Morocco backfired, strengthening Anglo\u2011French cooperation.",
                "The Bosnian Crisis (1908\u201309): Austria\u2019s annexation of Bosnia humiliated Russia and intensified Balkan rivalries.",
                "The Balkan Wars (1912\u201313): Serbia\u2019s victories alarmed Austria\u2011Hungary and created the conditions for the July Crisis.",
                "The arms race: Anglo\u2011German naval rivalry and the escalation of military budgets across Europe."
              ] },
              { type: 'examTip', content: "The July Crisis of 1914 is a central historical debate: was Germany primarily responsible (Fischer thesis), or were all major powers drawn into a war nobody wanted?" }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "2. Peacemaking and International Relations",
        subtitle: "1918\u201339",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "4B-2-1",
            year: "June 2024",
            question: "How far do you agree that the Treaty of Versailles was the main cause of the Second World War?",
            link: "/past-papers/paper-4/Option-4B/QP/June 2024 (IAL) QP 4B.pdf",
            writingGuide: [
              { title: "1. Introduction", instruction: "Define the Treaty of Versailles (1919) and its key terms. State your thesis on whether it caused WWII.", hint: "Versailles created grievances but the rise of Hitler and appeasement were also crucial factors.", template: "This essay will argue that [insert your thesis statement here]." },
              { title: "2. The Case FOR: Versailles as Cause", instruction: "Argue that Versailles directly caused WWII.", hint: "War guilt clause (Article 231), reparations, territorial losses, and the humiliation that fuelled German nationalism and Hitler\u2019s rise.", template: "On one hand, Versailles created the conditions for a resurgent German nationalism..." },
              { title: "3. The Case AGAINST: Appeasement", instruction: "Discuss the role of appeasement in causing WWII.", hint: "British/French failure to resist Hitler\u2019s early aggression (Rhineland 1936, Austria 1938, Munich 1938) encouraged further expansion.", template: "However, the policy of appeasement was equally responsible..." },
              { title: "4. Alternative Factor: The League of Nations\u2019 Failure", instruction: "Evaluate the failure of collective security.", hint: "The League lacked an army, the US never joined, and its members pursued national interests (Manchuria 1931, Abyssinia 1935).", template: "The League\u2019s failure to enforce collective security was also a major factor..." },
              { title: "5. Conclusion", instruction: "Synthesise the arguments.", hint: "Conclude that Versailles created the potential for war, but appeasement and the League\u2019s failure made it inevitable.", template: "In conclusion, while Versailles was a necessary condition..." }
            ]
          }
        ],
        sections: [
          {
            id: "2.1",
            title: "The Paris Peace Conference and the Peace Settlements",
            blocks: [
              { type: 'text', content: "The post\u2011WWI peace settlement aimed to create a stable international order but contained the seeds of future conflict." },
              { type: 'list', items: [
                "The Treaty of Versailles (1919): Germany lost territory, accepted war guilt, paid reparations (\u00a36.6 billion), and was militarily restricted.",
                "The other treaties: St Germain (Austria), Trianon (Hungary), Neuilly (Bulgaria), and S\u00e8vres (Turkey). The collapse of four empires.",
                "The League of Nations: Wilson\u2019s vision of collective security, hampered by the absence of the USA and the USSR."
              ] },
              { type: 'keyTerm', term: "Article 231", definition: "The \u2018war guilt clause\u2019 of the Treaty of Versailles, which required Germany to accept sole responsibility for causing WWI." }
            ]
          },
          {
            id: "2.2",
            title: "International Relations in the 1920s\u201330s",
            blocks: [
              { type: 'text', content: "The interwar period saw alternating phases of international cooperation and escalating aggression." },
              { type: 'list', items: [
                "The Locarno Era (1925\u201329): A period of reconciliation, German entry into the League, and the Kellogg\u2011Briand Pact (1928) outlawing war.",
                "The Great Depression (1929): Economic collapse destroyed international cooperation and fuelled aggressive nationalism in Japan, Germany, and Italy.",
                "Japanese aggression in Manchuria (1931): The League\u2019s weak response showed collective security was a bluff.",
                "Hitler\u2019s foreign policy: Rearmament (1935), reoccupation of the Rhineland (1936), Anschluss (1938), and the Munich Agreement.",
                "The Nazi\u2011Soviet Pact (1939): The shocking agreement that enabled Hitler to invade Poland."
              ] },
              { type: 'examTip', content: "Appeasement is one of the most debated policies in history. Was it a naive and cowardly policy that encouraged Hitler, or a pragmatic response to British weakness and public opinion?" }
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
            title: "Axis Expansion and Allied Response",
            blocks: [
              { type: 'text', content: "The Second World War was the most destructive conflict in human history, involving the mobilisation of entire societies." },
              { type: 'list', items: [
                "Blitzkrieg (1939\u201341): Germany\u2019s lightning warfare conquered Poland, France, the Low Countries, Yugoslavia, and Greece.",
                "Operation Barbarossa (June 1941): The German invasion of the USSR, opening the largest theatre of war with immense casualties.",
                "Pearl Harbor and US entry (Dec 1941): Japan\u2019s attack brought the USA into the war, transforming the Allied coalition.",
                "Turning points: Stalingrad (1943), El Alamein (1942), and the Battle of Midway (1942). D\u2011Day (June 1944) opened the Western Front."
              ] },
              { type: 'keyTerm', term: "Blitzkrieg", definition: "Literally \u2018lightning war\u2019, a German military tactic combining fast-moving tanks, aircraft, and infantry to achieve rapid breakthroughs." }
            ]
          },
          {
            id: "3.2",
            title: "Total War and the Holocaust",
            blocks: [
              { type: 'text', content: "WWII was a war of unprecedented destruction, including deliberate genocide and the use of atomic weapons." },
              { type: 'list', items: [
                "The Holocaust: The systematic murder of 6 million Jews, along with millions of Slavs, Roma, disabled people, and political opponents, in the Nazi camp system.",
                "Strategic bombing: The bombing of cities (Coventry, Hamburg, Dresden, Tokyo) aimed to break civilian morale. The atomic bombs on Hiroshima and Nagasaki (Aug 1945).",
                "The Grand Alliance: The cooperation of Britain, the USA, and the USSR, despite deep ideological differences, defeated the Axis powers.",
                "The Yalta and Potsdam Conferences: The post\u2011war division of Europe was negotiated, setting the stage for the Cold War."
              ] },
              { type: 'examTip', content: "The decision to use atomic weapons against Japan is a key historiographical debate: was it necessary to end the war quickly and save lives, or was it primarily a demonstration of power to the USSR?" }
            ]
          }
        ]
      }
    ]
  },
  "4C": {
    id: "4C",
    title: "The World Divided: Superpower Relations, 1943–90",
    description:
      "Assess differing interpretations on the outbreak and development of the Cold War. Track the shifting superpower relations through confrontation, détente, and the ultimate resolution of the conflict.",
    syllabus: [
      {
        id: 1,
        title: "1. The origins of the Cold War",
        subtitle: "1943–49",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "4C-1-1",
            year: "June 2024",
            question:
              "How far do you agree that the Truman Doctrine was the most significant turning point in the origins of the Cold War, 1943–49?",
            link: "/past-papers/paper-4/Option-4C/QP/June 2024 (IAL) QP 4C.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction:
                  "Define the timeframe (1943-49) and context (breakdown of the Grand Alliance). Identify the Truman Doctrine (1947) and propose your thesis: was it the main turning point, or were earlier/later events more significant?",
                hint: (
                  <>
                    <p className="mb-2">A strong thesis might argue that while the Truman Doctrine announced the ideological shift (containment), the actual division began earlier at Potsdam (1945), or was solidified later by the Berlin Blockade (1948).</p>
                    <p><strong>Historical details to consider:</strong> 1943, 1949, formalised the ideological policy of containment, earlier Post-War Conferences, the later Berlin Blockade.</p>
                  </>
                ),
                template: "Before the Truman Doctrine of 1947, the breakdown of the Grand Alliance had already established a climate of suspicion between [_________] and [_________]. While some historians argue that the Doctrine was the most significant turning point because it [_________________________________________________], alternative perspectives emphasise the importance of [_____________________________] or [_________________________]. This essay will argue that [insert your thesis statement here], as it laid the foundational division that defined the Cold War.",
                modelAnswer: "Before the Truman Doctrine of 1947, the breakdown of the Grand Alliance had already established a climate of suspicion between the United States and the Soviet Union. While some historians argue that the Doctrine was the most significant turning point because it formalised the ideological policy of containment, alternative perspectives emphasise the importance of the earlier Potsdam Conference or the later Berlin Blockade. This essay will argue that the Truman Doctrine was indeed the primary turning point because it committed the US to a permanent, globally interventionist foreign policy.",
              },
              {
                title: "2. The Truman Doctrine (1947)",
                instruction:
                  "Argue for the premise: how did the Truman Doctrine change relations?",
                hint: (
                  <>
                    <p className="mb-2">Mention the context (Greece and Turkey), the end of US isolationism, and the shift to the ideological policy of 'containment' against Soviet expansion.</p>
                    <p><strong>Historical details to consider:</strong> Greece and Turkey in 1947, US isolationism, containment, post-war pragmatism.</p>
                  </>
                ),
                template: "On one hand, there is strong evidence to suggest the Truman Doctrine was the decisive turning point. Responding to the crisis in [_______________________], President Truman requested $400 million in aid, definitively ending [_________________]. His declaration that the US must support 'free peoples' established the policy of [___________]. This was highly significant because it shifted superpower relations from [___________________] to an existential, ideological global struggle, providing the rationale for subsequent actions such as the Marshall Plan.",
                modelAnswer: "On one hand, there is strong evidence to suggest the Truman Doctrine was the decisive turning point. Responding to the crisis in Greece and Turkey, President Truman requested $400 million in aid, definitively ending US isolationism. His declaration that the US must support 'free peoples' established the policy of containment. This was highly significant because it shifted superpower relations from post-war pragmatism to an existential, ideological global struggle, providing the rationale for subsequent actions such as the Marshall Plan.",
              },
              {
                title:
                  "3. Alternative Turning Point: Post-War Conferences (1945)",
                instruction: "Evaluate earlier events like Yalta and Potsdam.",
                hint: (
                  <>
                    <p className="mb-2">Yalta showed cracks, but Potsdam (1945) with Truman and Stalin highlighted severe disagreements over Germany and Eastern Europe (aggravated by the atomic bomb).</p>
                    <p><strong>Historical details to consider:</strong> Yalta and particularly Potsdam in 1945, the fate of Germany and Polish borders, the atomic bomb.</p>
                  </>
                ),
                template: "However, it can be argued that relations had already broken down at the post-war conferences. Even before 1947, events at [_______________________________________] exposed irreconcilable differences over [_______________________________________]. The dynamic drastically worsened due to Truman's aggressive stance following the successful test of [_______________], and Stalin's insistence on establishing a Soviet sphere of influence. This suggests the true turning point occurred earlier, laying the foundation for mutual hostility.",
                modelAnswer: "However, it can be argued that relations had already broken down at the post-war conferences. Even before 1947, events at Yalta and particularly Potsdam in 1945 exposed irreconcilable differences over the fate of Germany and Polish borders. The dynamic drastically worsened due to Truman's aggressive stance following the successful test of the atomic bomb, and Stalin's insistence on establishing a Soviet sphere of influence. This suggests the true turning point occurred earlier, laying the foundation for mutual hostility.",
              },
              {
                title:
                  "4. Alternative Turning Point: The Berlin Blockade (1948–49)",
                instruction:
                  "Evaluate later events that solidified the physical divide.",
                hint: (
                  <>
                    <p className="mb-2">The Berlin Blockade was the first direct, physical confrontation, directly leading to the permanent division of Germany (FRG/GDR) and the formation of NATO (1949).</p>
                    <p><strong>Historical details to consider:</strong> blockade land access to West Berlin, the introduction of the Deutschmark, Berlin Airlift, NATO in 1949.</p>
                  </>
                ),
                template: "Alternatively, the Berlin Blockade of 1948–49 can be seen as the ultimate turning point in this period. While the Truman Doctrine created an ideological divide, Stalin's decision to [__________________________________] in response to [______________________________] represented the first physical confrontation. The crisis prompted the massive western response of the [_____________]. This resulted in the permanent division of Germany into the FRG and GDR and led directly to the formation of [____________], physically cementing the Cold War.",
                modelAnswer: "Alternatively, the Berlin Blockade of 1948–49 can be seen as the ultimate turning point in this period. While the Truman Doctrine created an ideological divide, Stalin's decision to blockade land access to West Berlin in response to the introduction of the Deutschmark represented the first physical confrontation. The crisis prompted the massive western response of the Berlin Airlift. This resulted in the permanent division of Germany into the FRG and GDR and led directly to the formation of NATO in 1949, physically cementing the Cold War.",
              },
              {
                title: "5. Conclusion",
                instruction:
                  "Synthesize by weighing the Truman Doctrine against the other factors.",
                hint: (
                  <>
                    <p className="mb-2">Conclude that the Truman Doctrine was the ideological turning point that made conflict inevitable, but the physical reality of the Cold War was solidified by the Berlin Blockade.</p>
                    <p><strong>Historical details to consider:</strong> formalising the United States' commitment to containment, the Potsdam Conference, Berlin Blockade.</p>
                  </>
                ),
                template: "In conclusion, while the Truman Doctrine was undeniably vital in [_________________________________________________], it was not necessarily the singular most significant turning point. The ideological fracturing had already begun at [______________________], and the physical division of Europe was only solidified following the [_______________]. Ultimately, [insert your main judgment], because [insert your final concluding thought].",
                modelAnswer: "In conclusion, while the Truman Doctrine was undeniably vital in formalising the United States' commitment to containment, it was not necessarily the singular most significant turning point. The ideological fracturing had already begun at the Potsdam Conference, and the physical division of Europe was only solidified following the Berlin Blockade. Ultimately, the Truman Doctrine remains the most critical turning point because the ideological declaration of containment made all subsequent conflicts, including the blockade, inevitable.",
              },
            ],
          },
        ],
        sections: [
          {
            id: "1.1",
            title: "Wartime Conferences: Tehran, Yalta, and Potsdam",
            blocks: [
              {
                type: "text",
                content:
                  "The transition from a marriage of convenience (the Grand Alliance) to deep ideological suspicion.",
              },
              {
                type: "list",
                items: [
                  "Tehran (1943) & Yalta (1945): Initial agreements on the post-war division of Germany, but underlying tensions regarding Poland's borders.",
                  "Potsdam (1945): Truman replaces Roosevelt, adopts a harder line; Stalin's 'salami tactics' in Eastern Europe become apparent.",
                  "The impact of the US atomic bomb on diplomatic relations.",
                ],
              },
              {
                type: "examTip",
                content:
                  "Always contrast the relatively cooperative atmosphere at Yalta with the much frostier dynamic at Potsdam a few months later.",
              },
            ],
          },
          {
            id: "1.2",
            title: "Ideological Confrontation: Iron Curtain to Containment",
            blocks: [
              {
                type: "text",
                content:
                  "The ideological dividing lines become formal state policies.",
              },
              {
                type: "list",
                items: [
                  "Churchill's 'Iron Curtain' speech (1946) drawing the rhetorical line in Europe.",
                  "The Long Telegram (Kennan, 1946) advising that the USSR was inherently expansionist.",
                  "The Truman Doctrine (1947): The official shift of US foreign policy towards 'containment'.",
                  "The Marshall Plan (1947): Economic dollar imperialism to prevent the spread of communism.",
                ],
              },
              {
                type: "keyTerm",
                term: "Containment",
                definition:
                  "The US foreign policy designed to prevent the geopolitical expansion of communism.",
              },
            ],
          },
          {
            id: "1.3",
            title: "The First Crisis: Berlin Blockade and Division",
            blocks: [
              {
                type: "text",
                content:
                  "Economic differences in Germany trigger the first direct crisis of the Cold War.",
              },
              {
                type: "list",
                items: [
                  "Bizonia/Trizonia and the introduction of the new currency (Deutschmark).",
                  "Stalin's Berlin Blockade (1948) aiming to force the West out of West Berlin.",
                  "The Berlin Airlift (1948-49): A massive logistical success for the West.",
                  "The resulting formal division of Germany (FRG vs. GDR) and creation of NATO (1949).",
                ],
              },
            ],
          },
        ],
      },
      {
        id: 2,
        title: "2. Widening of the Cold War",
        subtitle: "1949–62",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "4C-2-1",
            year: 'Jan 2024',
            question:
              "To what extent was the Cuban Missile Crisis (1962) the most dangerous confrontation of the Cold War in the years 1949–62?",
            link: "/past-papers/paper-4/Option-4C/QP/January 2024 (IAL) QP 4C.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction:
                  "Situate the events between 1949 and 1962, characterized by a shifting arms race and crises. Define the parameters of 'dangerous' (nuclear war). Form a thesis on the Cuban Missile Crisis vs. other flashpoints.",
                hint: (
                  <>
                    <p className="mb-2">A strong thesis would acknowledge the unprecedented nuclear threat of Cuba but might also evaluate the prolonged danger of the Korean War or the geopolitical risks of the Berlin Wall crisis.</p>
                    <p><strong>Historical details to consider:</strong> Mutual Assured Destruction (MAD), shifting from Europe to proxy wars, nuclear brinkmanship.</p>
                  </>
                ),
                template: "The period from 1949 to 1962 saw the Cold War widen significantly, defined by [__________________] and the spreading of conflict to [__________________]. The question asks whether the Cuban Missile Crisis of 1962 was the most dangerous confrontation of this period. While events such as [__________________] or [__________________] demonstrated intense localized conflict and high casualties, it can be argued that Cuba was indeed the peak of danger because [_________________________________________________]. This essay will argue that [insert your thesis statement here].",
              },
              {
                title: "2. The Danger of the Cuban Missile Crisis (1962)",
                instruction: "Focus on why it was uniquely dangerous.",
                hint: (
                  <>
                    <p className="mb-2">Focus on the direct superpower confrontation, the physical proximity of missiles, and the concept of Brinkmanship under Kennedy and Khrushchev.</p>
                    <p><strong>Historical details to consider:</strong> Soviet IRBMs in Cuba (90 miles from US), DEFCON 2, naval quarantine, tactical nuclear weapons, ExComm.</p>
                  </>
                ),
                template: "There is overwhelming evidence to suggest the Cuban Missile Crisis was the most dangerous confrontation. Ultimately, it was the closest the superpowers came to [_______________________]. The discovery of Soviet missiles only [_________________] from the US mainland forced President Kennedy to invoke a [___________________]. Unlike proxy wars, this crisis saw direct [___________________] between Washington and Moscow, culminating in the decision to raise military readiness to [__________]. The sheer immediacy and destructive potential of [____________________] made this a uniquely existential threat.",
              },
              {
                title: "3. Alternative Confrontation: The Korean War (1950-53)",
                instruction:
                  "Contrast Cuba with the global danger posed by the Korean War.",
                hint: (
                  <>
                    <p className="mb-2">The Korean War was a 'hot' war resulting in millions of deaths. It risked global escalation when China entered and MacArthur proposed using atomic bombs.</p>
                    <p><strong>Historical details to consider:</strong> UN coalition, direct clash with Chinese troops, massive casualties, threat of using nuclear weapons against China.</p>
                  </>
                ),
                template: "However, it can be argued that the Korean War (1950–1953) represented a tremendous, tangible danger. Unlike the brief standoff over Cuba, Korea was a prolonged '[__________]' that resulted in [______________________]. The danger of global escalation was severe; following the intervention of [__________________], UN forces faced a direct land war against a major communist power. Furthermore, General MacArthur's dismissal highlighted the very real danger that [____________________________________], suggesting the risk of nuclear deployment was arguably just as imminent, albeit in a theater war context.",
              },
              {
                title:
                  "4. Alternative Confrontation: The Berlin Crises (1958-61)",
                instruction: "Evaluate the ongoing tension around Berlin.",
                hint: (
                  <>
                    <p className="mb-2">Berlin was the geographic epicenter of the Cold War. Checkpoint Charlie standoff (1961) involved US and Soviet tanks facing each other just yards apart.</p>
                    <p><strong>Historical details to consider:</strong> Khrushchev's Berlin Ultimatum, the construction of the Berlin Wall (1961), direct tank standoff at Checkpoint Charlie causing global panic.</p>
                  </>
                ),
                template: "Alternatively, the continuous tension over Berlin, climaxing between 1958 and 1961, created an environment of acute danger. Berlin remained the [_______________________]. Following Khrushchev's [_______________________], tensions soared, eventually resulting in the sudden construction of [__________________] in 1961. The danger peaked physically during the standoff at [______________________], where [________________________________] faced each other with live ammunition. Any miscalculation here could have instantly triggered a conventional war in Europe, rapidly escalating to a global conflict.",
              },
              {
                title: "5. Conclusion",
                instruction: "Provide a summative evaluation.",
                hint: (
                  <>
                    <p className="mb-2">Conclude by distinguishing between the high human cost of Korea (actual danger) versus the potential global annihilation of Cuba (existential danger).</p>
                    <p><strong>Historical details to consider:</strong> Proxy war vs. direct confrontation, MAD forcing diplomacy (Hotline).</p>
                  </>
                ),
                template: "In conclusion, while the Korean War produced the highest [_________________] and the Berlin Crises presented the greatest risk to [_________________], the Cuban Missile Crisis remains the most profoundly dangerous confrontation. Korea and Berlin were localized conflicts that tested containment; Cuba was a direct, existential standoff that brought the world to the brink of [________________________]. Ultimately, [insert your main judgment], because the sheer speed and catastrophic potential of the nuclear standoff in 1962 eclipsed the conventional dangers seen elsewhere.",
              },
            ],
          },
        ],
        sections: [
          {
            id: "2.1",
            title: "Globalisation of the Cold War",
            blocks: [
              {
                type: "text",
                content:
                  "The conflict shifts from Europe to Asia, fundamentally altering US global strategy.",
              },
              {
                type: "list",
                items: [
                  "The 'loss of China' to Mao Zedong's Communists in 1949.",
                  "The Soviet atomic bomb test (1949) ending the US nuclear monopoly.",
                  "NSC-68 (1950): Recommending massive US military buildup.",
                  "The Korean War (1950-53): The first proxy 'hot war' of the Cold War.",
                ],
              },
              {
                type: "examTip",
                content:
                  "Recognize that 1949 is a crucial turning point year, shifting the US from primarily economic 'containment' (Marshall Plan) to extreme military readiness (NSC-68, NATO expansion).",
              },
            ],
          },
          {
            id: "2.2",
            title: "Peaceful Coexistence and Crises",
            blocks: [
              {
                type: "text",
                content:
                  "The post-Stalin era saw a mix of 'thaws' and intense, dangerous brinkmanship.",
              },
              {
                type: "list",
                items: [
                  "Khrushchev's 'Secret Speech' (1956) and the policy of Peaceful Coexistence.",
                  "The Hungarian Uprising (1956): Revealing the limits of Soviet tolerance in the Eastern Bloc.",
                  "The arms race and the space race (Sputnik 1957) heightening psychological tension.",
                  "The Berlin Wall (1961): A physical manifestation of a divided Europe.",
                ],
              },
              {
                type: "keyTerm",
                term: "Peaceful Coexistence",
                definition:
                  "Khrushchev's theory that the US and USSR could exist passively without descending into inevitable war, competing economically rather than militarily.",
              },
            ],
          },
          {
            id: "2.3",
            title: "The Brink of War: The Cuban Missile Crisis",
            blocks: [
              {
                type: "text",
                content:
                  "The peak of Cold War tension, bringing the world closest to thermonuclear war.",
              },
              {
                type: "list",
                items: [
                  "Castro's revolution and the failed US Bay of Pigs invasion (1961).",
                  "The discovery of Soviet nuclear missiles on Cuba (October 1962).",
                  "The 'Thirteen Days' crisis, Kennedy's naval quarantine.",
                  "Resolution: Public removal of Soviet missiles, secret removal of US missiles in Turkey, creation of the hotline.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: 3,
        title: "3. The global Cold War, détente and the Second Cold War",
        subtitle: "1962–85",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "4C-3-1",
            year: "June 2024",
            question:
              "How far was the collapse of détente in the late 1970s the result of the Soviet invasion of Afghanistan in 1979?",
            link: "/past-papers/paper-4/Option-4C/QP/June 2024 (IAL) QP 4C.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction:
                  "Define détente as the period of relaxed tensions in the 1970s. Outline the significance of the Soviet invasion of Afghanistan in 1979. State your thesis.",
                hint: (
                  <>
                    <p className="mb-2">A strong thesis should argue that the invasion of Afghanistan was the immediate catalyst and the official 'death blow' to détente, but its collapse was already underway due to deep-seated underlying tensions, including US-Soviet competition in the Third World and domestic political shifts in the US.</p>
                    <p><strong>Historical details to consider:</strong> SALT II treaty withdrawal, Carter Doctrine, grain embargo, 1980 Olympics boycott.</p>
                  </>
                ),
                template: "Détente in the 1970s represented a conscious effort by both superpowers to [______________________]. The question asks whether the Soviet invasion of Afghanistan in 1979 was the primary reason for the collapse of this relaxed state. While Afghanistan served as the [______________________] that formally ended détente, it can be argued that [insert your thesis statement here]. This essay will examine how Afghanistan acted alongside long-term geopolitical friction to destroy détente.",
              },
              {
                title: "2. The Soviet Invasion of Afghanistan (1979) as the Immediate Cause",
                instruction: "Analyze the direct impact of the Soviet invasion of Afghanistan on superpower relations.",
                hint: (
                  <>
                    <p className="mb-2">Focus on the swift reaction in Washington: President Carter withdrew the SALT II treaty from the Senate, declared the Carter Doctrine to protect the Persian Gulf, embargoed grain shipments, and boycotted the 1980 Moscow Olympics.</p>
                    <p><strong>Historical details to consider:</strong> Red Army intervention in Kabul, threat to oil shipping lanes, bipartisan outrage in the US, end of arms control negotiations.</p>
                  </>
                ),
                template: "The Soviet invasion of Afghanistan in December 1979 was undoubtedly a fatal blow. This aggressive action was seen in Washington as a direct expansionist threat toward [______________________]. In response, President Carter immediately withdrew the [______________________] from Senate ratification, signaling the end of formal arms limitation. The administration also announced the [______________________], declaring that any attempt to gain control of the Persian Gulf would be met with military force. The ensuing [______________________] of the 1980 Moscow Olympics symbolized the total destruction of superpower cooperation.",
              },
              {
                title: "3. Underlying Factor: US-Soviet Rivalry in the Third World",
                instruction: "Examine how proxy conflicts in Africa and the Middle East during the 1970s undermined détente before 1979.",
                hint: (
                  <>
                    <p className="mb-2">Discuss how Soviet involvement in Angola (1975) and the Horn of Africa (Ethiopia-Somalia, 1977-78) using Cuban troops convinced US policymakers that the USSR was exploiting détente to expand its influence.</p>
                    <p><strong>Historical details to consider:</strong> MPLA support in Angola, Soviet airlift to Ethiopia, accusation of détente being a 'one-way street'.</p>
                  </>
                ),
                template: "However, détente was already deeply unstable due to persistent Soviet expansionism in the Third World. Throughout the mid-1970s, the USSR utilized [______________________] troops to intervene in conflicts such as the [______________________] civil war (1975) and the Ogaden War between Ethiopia and Somalia. These interventions convinced US politicians that the Soviets were using détente as a [______________________] to expand their global influence, creating severe distrust long before the troops marched into Kabul.",
              },
              {
                title: "4. Underlying Factor: Domestic Politics & The Rise of the Right in the US",
                instruction: "Evaluate how domestic political shifts within the US weakened support for détente.",
                hint: (
                  <>
                    <p className="mb-2">Discuss the rising influence of neoconservatives and the political right, who argued that détente was a 'one-way street' favoring the USSR. This climate paved the way for Ronald Reagan's anti-communist campaign.</p>
                    <p><strong>Historical details to consider:</strong> Committee on the Present Danger, criticism of SALT agreements, inflation and post-Vietnam loss of prestige causing demand for a strong military stance.</p>
                  </>
                ),
                template: "Furthermore, domestic political changes in the United States severely undermined the feasibility of détente. By the late 1970s, a strong coalition of [______________________] and conservative politicians began criticizing détente as a 'one-way street' that benefited only [______________________]. Critics pointed to the Soviet nuclear build-up, arguing that the US was falling behind. This domestic shift meant that President Carter faced intense pressure to adopt a [______________________] foreign policy, laying the groundwork for Ronald Reagan's election.",
              },
              {
                title: "5. Conclusion",
                instruction: "Provide a summative evaluation.",
                hint: (
                  <>
                    <p className="mb-2">Conclude by distinguishing between the catalyst (Afghanistan) and the underlying causes (Third World proxy wars, domestic US politics, nuclear parity doubts) that made détente's collapse inevitable.</p>
                    <p><strong>Historical details to consider:</strong> Proxy war vs. direct invasion, collapse of geopolitical trust, transition to the Second Cold War.</p>
                  </>
                ),
                template: "In conclusion, while the Soviet invasion of Afghanistan was the critical [______________________] that officially ended the era, the collapse of détente was the product of deeper, pre-existing instabilities. Détente was already in a state of [______________________] due to Soviet proxy wars in Africa and the rise of [______________________] in US political circles. Ultimately, Afghanistan did not cause the collapse alone; rather, it [insert your final synthesis statement here], making the return to Cold War confrontation unavoidable.",
              },
            ],
          },
        ],
        sections: [
          {
            id: "3.1",
            title: "Détente in the 1970s",
            blocks: [
              {
                type: "text",
                content:
                  "A period of relaxed tensions and arms limitation treaties.",
              },
              {
                type: "list",
                items: [
                  "Motivations for détente: Economic pressures, Vietnam War fatigue, Sino-Soviet split.",
                  "SALT I (1972) and the ABM Treaty restricting nuclear defense systems.",
                  "The Helsinki Accords (1975): Recognizing European borders and human rights.",
                ],
              },
              {
                type: "keyTerm",
                term: "Détente",
                definition:
                  "The easing of hostility or strained relations, especially between countries.",
              },
            ],
          },
          {
            id: "3.2",
            title: "The Second Cold War",
            blocks: [
              {
                type: "text",
                content:
                  "The collapse of détente and the return to aggressive confrontation.",
              },
              {
                type: "list",
                items: [
                  "Soviet invasion of Afghanistan (1979) ending détente.",
                  "Election of Ronald Reagan (1980): The rhetoric of the 'Evil Empire'.",
                  "Massive US military buildup and the Strategic Defense Initiative ('Star Wars', 1983).",
                ],
              },
            ],
          },
        ],
      },
      {
        id: 4,
        title: "4. The end of the Cold War",
        subtitle: "1985–90",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "4C-4-1",
            year: "June 2023",
            question:
              "How far do you agree that Mikhail Gorbachev was primarily responsible for the end of the Cold War?",
            link: "/past-papers/paper-4/Option-4C/QP/June 2023 (IAL) QP 4C.pdf",
            writingGuide: [
              {
                title: "1. Introduction",
                instruction:
                  "Outline the rapid end of the Cold War (1985-1990). Identify the key debate: Was it Gorbachev's 'New Political Thinking', Reagan's aggressive pressure, or internal Soviet economic failure? State your thesis.",
                hint: (
                  <>
                    <p className="mb-2">Avoid simplistic 'Reagan won the Cold War' narratives. A sophisticated thesis argues that Soviet economic stagnation was the fundamental cause, forcing Gorbachev to make the crucial decisions that ultimately ended the conflict.</p>
                    <p><strong>Historical details to consider:</strong> Systemic economic failure, Glasnost, Perestroika, pressure from SDI (Star Wars).</p>
                  </>
                ),
                template: "The sudden and largely peaceful conclusion of the Cold War between 1985 and 1990 surprised many contemporaries. The question addresses whether the Soviet leader, Mikhail Gorbachev, was primarily responsible for this rapid collapse. While the robust foreign policy of [__________________] undoubtedly applied pressure, and systemic [__________________] created the underlying necessity for change, it can be argued that Gorbachev's specific implementation of [_________________________________________________] was the deciding human catalyst. This essay will argue that [insert your thesis statement here].",
              },
              {
                title: "2. The Role of Mikhail Gorbachev",
                instruction:
                  "Detail Gorbachev's specific policies and actions.",
                hint: (
                  <>
                    <p className="mb-2">Discuss 'New Political Thinking' (abandoning the Brezhnev Doctrine), his willingness to make unequal arms reductions (INF Treaty, 1987), and his refusal to use force when the Eastern Bloc collapsed in 1989 (Sinatra Doctrine).</p>
                    <p><strong>Historical details to consider:</strong> INF Treaty (1987), Sinatra Doctrine (1989), withdrawal from Afghanistan, ideological shift away from class struggle.</p>
                  </>
                ),
                template: "There is profound evidence that Gorbachev was the primary architect of the endgame. Upon taking power in 1985, his 'New Political Thinking' abandoned the traditional Marxist-Leninist view of inevitable [_____________________]. Crucially, Gorbachev was willing to make unprecedented concessions, such as the asymmetrical troop cuts and the signing of the [_________________] in 1987. Most importantly, his revocation of the [___________________]—colloquially known as the Sinatra Doctrine—meant that when the Eastern Bloc revolutions began in [_________], Soviet tanks did not roll in. Without Gorbachev's commitment to non-violence, the end of the Cold War would likely have been bathed in blood.",
              },
              {
                title: "3. Alternative Factor: Ronald Reagan's Pressure",
                instruction: "Evaluate the role of the US administration.",
                hint: (
                  <>
                    <p className="mb-2">Discuss how the massive US military buildup and SDI ('Star Wars') forced the Soviet Union to realize they could not compete economically, thus forcing them to negotiate.</p>
                    <p><strong>Historical details to consider:</strong> Strategic Defense Initiative (SDI), 'Evil Empire' speech (1983), massive increase in US defense spending, providing Stinger missiles to Mujahideen.</p>
                  </>
                ),
                template: "However, the 'Reagan Victory School' of historians argues that President Ronald Reagan's policies forced the Soviet Union into surrender. Reagan's strategy of 'peace through strength' involved a massive [_____________________], most notably the announcement of the [_____________________] in 1983. This threatened to render the Soviet nuclear deterrent obsolete. Proponents of this view argue that Reagan recognized the fragility of the Soviet economy and deliberately pushed an arms race that the USSR simply could not afford to [________________________]. Therefore, Gorbachev's concessions were not altruistic, but rather forced by American pressure.",
              },
              {
                title: "4. Alternative Factor: Soviet Economic Stagnation",
                instruction: "Examine the structural weaknesses of the USSR.",
                hint: (
                  <>
                    <p className="mb-2">The command economy was failing. Focus on the inability of the USSR to provide consumer goods, a lagging technological sector, and the financial drain of Afghanistan and the arms race.</p>
                    <p><strong>Historical details to consider:</strong> Command economy inefficiencies, financial drain of the war in Afghanistan, dropping global oil prices, failure to adapt to the microcomputer revolution.</p>
                  </>
                ),
                template: "Alternatively, taking a broader structuralist view, one could argue that systemic [_____________________] was the primary cause. By the 1980s, the Soviet command economy was stagnant; it could not produce sufficient consumer goods or keep pace with Western [_____________________]. The financial bleed of the war in [_____________________], combined with a catastrophic drop in global [_________________], functionally bankrupted the state. This structural crisis was the foundational reason why Gorbachev needed to implement [_____________________] and end the costly Cold War arms race. Thus, economics dictated policy.",
              },
              {
                title: "5. Conclusion",
                instruction:
                  "Synthesize by establishing causality between these factors.",
                hint: (
                  <>
                    <p className="mb-2">Conclude that while Reagan applied pressure and economic stagnation made the system unviable, it was ultimately Gorbachev's unique decision to reform rather than repress that allowed the Cold War to end peacefully.</p>
                    <p><strong>Historical details to consider:</strong> Convergence of internal failure, external pressure, and individual leadership.</p>
                  </>
                ),
                template: "In conclusion, the end of the Cold War was a complex matrix of internal rot and external pressure, but Gorbachev remains the primary catalyst. Soviet economic failure created a situation where reform was [_________________], and the policies of the Reagan administration undoubtedly accelerated the crisis. However, previous Soviet leaders had faced crises without ending the Cold War. It was ultimately Gorbachev's unprecedented ideological flexibility and his refusal to use [_________________] to hold onto Eastern Europe that allowed the conflict to collapse peacefully. Ultimately, [insert your main judgment], because without Gorbachev at the helm, the structural collapse of the Soviet Union could have resulted in a catastrophic, violent climax.",
              },
            ],
          },
        ],
        sections: [
          {
            id: "4.1",
            title: "Gorbachev and 'New Political Thinking'",
            blocks: [
              {
                type: "text",
                content:
                  "The arrival of a new, reform-minded Soviet leadership changes the global dynamic.",
              },
              {
                type: "list",
                items: [
                  "Gorbachev's domestic policies: Perestroika (restructuring) and Glasnost (openness).",
                  "The summit meetings with Reagan (Geneva, Reykjavik, Washington).",
                  "The INF Treaty (1987): The first agreement to eliminate an entire class of nuclear weapons.",
                ],
              },
              {
                type: "keyTerm",
                term: "Glasnost & Perestroika",
                definition:
                  "Gorbachev's policies of political openness (Glasnost) and economic restructuring (Perestroika) aimed at saving the ailing Soviet system.",
              },
            ],
          },
          {
            id: "4.2",
            title: "The Collapse of the Eastern Bloc and USSR",
            blocks: [
              {
                type: "text",
                content:
                  "The rapid and surprisingly peaceful unraveling of Soviet hegemony in Europe.",
              },
              {
                type: "list",
                items: [
                  "The abandonment of the Brezhnev Doctrine; Gorbachev refuses to use force to keep satellite states in line.",
                  "The wave of revolutions in 1989: Solidarity in Poland, the fall of the Berlin Wall.",
                  "The reunification of Germany (1990) and the formal dissolution of the Soviet Union (1991).",
                ],
              },
              {
                type: "examTip",
                content:
                  "When evaluating why the Cold War ended, prioritize the synergy between Soviet economic failure, Reagan's pressure, and Gorbachev's unprecedented willingness to reform and compromise.",
              },
            ],
          },
        ],
      },
    ],
  },
"4D": {
    id: "4D",
    title: "The Cold War and Hot War in Asia, 1945\u201390",
    description: "Interpret the origins, course, and impact of the Korean War. Understand the broader context of ideological rivalry and conflict in South-East Asia spanning from the end of WWII until 1990.",
    syllabus: [
      {
        id: 1,
        title: "1. The Origins of the Conflict in Asia",
        subtitle: "1945\u201350",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "1.1",
            title: "Post\u2011War Asia",
            blocks: [
              { type: 'text', content: "The end of WWII left a power vacuum in Asia, as European empires were weakened and nationalist movements surged." },
              { type: 'list', items: [
                "The end of empires: British withdrawal from India (1947), Dutch struggle to retain Indonesia, French determination to keep Indochina.",
                "The rise of communism: Mao Zedong\u2019s victory in the Chinese Civil War (1949) created the People\u2019s Republic of China, transforming the strategic landscape.",
                "The division of Korea: The 38th parallel was a temporary line drawn by the USA and USSR in 1945, but became a permanent division as the Cold War intensified.",
                "The US policy of containment: The Truman Doctrine (1947) and NSC\u201168 (1950) committed the USA to containing communist expansion worldwide."
              ] },
              { type: 'keyTerm', term: "Containment", definition: "The US Cold War policy of preventing the geographical spread of communism, first articulated in the Truman Doctrine (1947)." }
            ]
          },
          {
            id: "1.2",
            title: "The Chinese Civil War and Its Aftermath",
            blocks: [
              { type: 'text', content: "The Chinese Communist victory in 1949 was a decisive event that shaped the Cold War in Asia for decades." },
              { type: 'list', items: [
                "The Chinese Civil War (1945\u201349): The CCP under Mao defeated the GMD (Nationalists) under Chiang Kai\u2011shek after the collapse of US\u2011brokered peace talks.",
                "The PRC and the USSR: The Sino\u2011Soviet Treaty (1950) allied China with the Soviet Union, but tensions later emerged.",
                "The retreat to Taiwan: The Nationalist government fled to Taiwan, which continued to represent \u2018China\u2019 at the UN until 1971."
              ] },
              { type: 'examTip', content: "The \u2018loss of China\u2019 debate in US politics: conservatives blamed the Truman administration for \u2018losing\u2019 China to communism, fuelling McCarthyism." }
            ]
          }
        ]
      },
      {
        id: 2,
        title: "2. The Korean War",
        subtitle: "1950\u201353",
        hasNotes: true,
        hasSlides: true,
        pastPapers: [
          {
            id: "4D-2-1",
            year: "June 2024",
            question: "How far do you agree that the Korean War was primarily a civil conflict rather than a Cold War proxy war?",
            link: "/past-papers/paper-4/Option-4D/QP/June 2024 (IAL) QP 4D.pdf",
            writingGuide: [
              { title: "1. Introduction", instruction: "Define the two interpretations: civil war (internal Korean causes) vs. Cold War proxy (superpower intervention). State your thesis.", hint: "The war had deep internal roots (division in 1945, ideological conflict, border clashes) but became a proxy war due to superpower involvement.", template: "This essay will argue that [insert your thesis statement here]." },
              { title: "2. The Case FOR: Civil Conflict", instruction: "Argue that the war\u2019s origins were primarily internal.", hint: "Division at 38th parallel, competing governments (Kim Il Sung and Syngman Rhee), border clashes from 1948, and Korean desire for unification.", template: "On one hand, the war had deep internal Korean origins..." },
              { title: "3. The Case FOR: Cold War Proxy War", instruction: "Argue that the war was primarily a Cold War conflict.", hint: "USSR provided weapons and planning, China intervened massively, UN forces under US command, and the war globalised the Cold War.", template: "However, the scale of superpower involvement transformed it..." },
              { title: "4. The Impact of the War", instruction: "Evaluate the consequences of the war.", hint: "Massive casualties (2.5 million Koreans), permanent division of Korea, US commitment to containment, and the militarisation of the Cold War.", template: "The consequences of the war were far-reaching..." },
              { title: "5. Conclusion", instruction: "Synthesise the interpretations.", hint: "Conclude that the war began as a civil conflict but was inseparable from the Cold War context, making it fundamentally both.", template: "In conclusion, the war was simultaneously a civil conflict and a Cold War proxy..." }
            ]
          }
        ],
        sections: [
          {
            id: "2.1",
            title: "The Course of the Korean War",
            blocks: [
              { type: 'text', content: "The Korean War (1950\u201353) was a devastating conflict that killed millions and permanently divided the Korean peninsula." },
              { type: 'list', items: [
                "The North Korean invasion (June 1950): Kim Il Sung\u2019s army swept across the 38th parallel, capturing Seoul within days.",
                "The UN intervention: The UN Security Council (with the USSR boycotting) authorised a US\u2011led force to defend South Korea.",
                "Inchon landing (Sept 1950): MacArthur\u2019s brilliant amphibious operation turned the tide, pushing into North Korea.",
                "Chinese intervention (Nov 1950): Massive Chinese forces drove UN forces back, leading to a bloody stalemate around the 38th parallel.",
                "Armistice (July 1953): A ceasefire was signed at Panmunjom, but no peace treaty was ever concluded."
              ] },
              { type: 'keyTerm', term: "38th Parallel", definition: "The line dividing North and South Korea, established as a temporary military boundary in 1945, which became a permanent Cold War dividing line." }
            ]
          },
          {
            id: "2.2",
            title: "The Impact of the Korean War",
            blocks: [
              { type: 'text', content: "The Korean War had profound consequences for the Cold War in Asia and beyond." },
              { type: 'list', items: [
                "Human cost: 2.5 million Korean civilians killed, millions displaced, and the destruction of most of the peninsula\u2019s infrastructure.",
                "Militarisation of the Cold War: US defence spending quadrupled, NATO strengthened, and the USA began rearming West Germany and Japan.",
                "US commitment to Asia: The USA signed defence treaties with Japan, South Korea, Taiwan, Australia (ANZUS), and Thailand.",
                "The rise of McCarthyism: The war fuelled anti\u2011communist hysteria in the USA, with Senator McCarthy accusing the State Department of communist infiltration."
              ] },
              { type: 'examTip', content: "The Korean War is the \u2018forgotten war\u2019 in Western memory but had huge consequences: it globalised the Cold War, militarised the US economy, and permanently divided Korea." }
            ]
          }
        ]
      },
      {
        id: 3,
        title: "3. The Vietnam War and South-East Asia",
        subtitle: "1954\u201375",
        hasNotes: true,
        hasSlides: true,
        sections: [
          {
            id: "3.1",
            title: "The Vietnam War",
            blocks: [
              { type: 'text', content: "The Vietnam War was the longest and most controversial Cold War conflict, ending in the first military defeat in US history." },
              { type: 'list', items: [
                "The French Indochina War (1946\u201354): Ho Chi Minh\u2019s communist Viet Minh fought French colonial rule. Dien Bien Phu (1954) ended French involvement.",
                "The Geneva Accords (1954): Vietnam was temporarily divided at the 17th parallel, with elections planned for 1956.",
                "US escalation: The Gulf of Tonkin incident (1964) led to massive US bombing campaigns (Rolling Thunder) and the deployment of over 500,000 troops.",
                "The Tet Offensive (1968): A massive communist attack that was a military failure but a psychological victory, turning US public opinion against the war.",
                "Vietnamisation and defeat: Nixon\u2019s policy of withdrawing US troops while supporting the South Vietnamese army failed. Saigon fell in April 1975."
              ] },
              { type: 'keyTerm', term: "Domino Theory", definition: "The Cold War belief that if one country fell to communism, neighbouring countries would follow like falling dominoes, used to justify US intervention in Vietnam." }
            ]
          },
          {
            id: "3.2",
            title: "Cambodia and the End of the Cold War in Asia",
            blocks: [
              { type: 'text', content: "The Vietnam War spread to neighbouring Cambodia and Laos, with devastating consequences." },
              { type: 'list', items: [
                "The Cambodian Genocide (1975\u201379): The Khmer Rouge under Pol Pot killed an estimated 2 million Cambodians in the \u2018Killing Fields\u2019.",
                "The Sino\u2011Vietnamese War (1979): China invaded Vietnam in retaliation for Vietnam\u2019s invasion of Cambodia.",
                "The end of the Cold War in Asia: US\u2011China rapprochement (Nixon\u2019s 1972 visit), the end of the Vietnam War, and the collapse of the USSR changed the strategic landscape."
              ] },
              { type: 'examTip', content: "The Vietnam War is a central case study in the limits of superpower influence: the world\u2019s most powerful military was defeated by a nationalist guerrilla movement. Consider how this shaped US foreign policy after 1975." }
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


export default function Paper4() {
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
                        <FileText className="w-3 h-3" /> Unit 4 Option {option.id}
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
                        layoutId={`activeIndicatorInt-${option.id}`}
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
                                    activeOption === "4C"
                                      ? "coldWar"
                                      : activeOption === "4A"
                                        ? "france"
                                        : "coldWar",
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
          Unit 4: International Study with Historical Interpretations
        </p>
        <h1 className="text-[clamp(3rem,6vw,90px)] leading-[0.85] font-black tracking-tighter uppercase max-w-4xl">
          INTERNATIONAL & <br />{" "}
          <span className="italic text-[#C44D32]">INTERPRETATIONS</span>
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed pt-6 font-sans font-light text-gray-700">
          Unit 4 focuses on the interpretation of historical events alongside a
          detailed study of a broad historical period. You will evaluate
          contrasting interpretations and demonstrate deep contextual
          understanding.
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
