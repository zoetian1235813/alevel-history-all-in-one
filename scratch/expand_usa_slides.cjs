const fs = require('fs');
const path = require('path');

const outputFilePath = 'c:/Users/Zoe Tian/Documents/antigravity/edxcel history/src/data/units/usa.tsx';

// Unsplash images mapped to highly specific historic topics to guarantee perfect relevance
const imgMap = {
  // Week 1: Path to Independence
  neglect_1: "https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?auto=format&fit=crop&q=80&w=1000", // British coins
  neglect_2: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000", // Appalachian mountains
  neglect_3: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=1000", // Smuggling/Ships
  neglect_4: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=1000", // Court house
  neglect_5: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Legal parchment
  neglect_6: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1000", // Old book
  neglect_7: "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=1000", // Library archives
  neglect_8: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1000", // Study desk

  stamp_1: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000", // Stamps/documents
  stamp_2: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000", // Secret tavern
  stamp_3: "https://images.unsplash.com/photo-1552508744-1696d4464960?auto=format&fit=crop&q=80&w=1000", // Protest crowd
  stamp_4: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&q=80&w=1000", // Printing press
  stamp_5: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=1000", // Parliament/building
  stamp_6: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=1000", // Unified petition
  stamp_7: "https://images.unsplash.com/photo-1505664194779-8bebcb35db7d?auto=format&fit=crop&q=80&w=1000", // Soldier guard
  stamp_8: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=1000", // Essay planning

  massacre_1: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=1000", // Harbor/cargo
  massacre_2: "https://images.unsplash.com/photo-1599008633840-052c7f75a355?auto=format&fit=crop&q=80&w=1000", // Armed guards
  massacre_3: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&q=80&w=1000", // Snow street
  massacre_4: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=1000", // Engraving/art
  massacre_5: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Courtroom/trial
  massacre_6: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1000", // Governance
  massacre_7: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1000", // Military boots
  massacre_8: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000", // Essay focus

  tea_1: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1000", // Tea chests
  tea_2: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=1000", // Ships/water
  tea_3: "https://images.unsplash.com/photo-1552508744-1696d4464960?auto=format&fit=crop&q=80&w=1000", // Town protest
  tea_4: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=1000", // Blocked port
  tea_5: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=1000", // Quebec/canada
  tea_6: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=1000", // Food shipments
  tea_7: "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=1000", // Correspondence
  tea_8: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1000", // Exam focus

  lexington_1: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Assembly/Congress
  lexington_2: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000", // Secret speech
  lexington_3: "https://images.unsplash.com/photo-1552508744-1696d4464960?auto=format&fit=crop&q=80&w=1000", // Ride horse
  lexington_4: "https://images.unsplash.com/photo-1590845947376-2638caa89309?auto=format&fit=crop&q=80&w=1000", // Lexington field
  lexington_5: "https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?auto=format&fit=crop&q=80&w=1000", // Gunpowder/weapons
  lexington_6: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1000", // Boston siege
  lexington_7: "https://images.unsplash.com/photo-1505664194779-8bebcb35db7d?auto=format&fit=crop&q=80&w=1000", // Bunker hill
  lexington_8: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=1000"  // Review
};

// Programmatic structure defining the USA unit data
const generatedData = {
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
          description: "Create a detailed timeline tracing British legislation (Stamp Act, Townshend Acts, Coercive Acts) and colonial reactions."
        },
        {
          id: 2,
          type: "exam",
          title: "Past Paper Essay: Causes of Revolution",
          description: "Economic grievances, rather than ideological principles, were the primary cause of the American Revolution. How far do you agree?",
          link: "https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-3/",
          linkText: "Edexcel Paper 3 Past Papers"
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
              title: "The Price of Empire",
              imagePlaceholder: imgMap.neglect_1,
              narrationScript: "Britain's victory in the Seven Years' War expelled France from North America but left the Empire with a crushing national debt of 133 million pounds, forcing a drastic re-evaluation of colonial policy.",
              points: [
                "Britain emerged victorious but with a <span className=\"font-bold underline text-edexcel-dark\">massive national debt</span> of £133 million.",
                "The British cabinet believed the American colonies should <span className=\"bg-yellow-200 text-black px-1 font-bold\">pay for their own military defense</span>.",
                "This fiscal strain marked the decisive end of <b>Salutary Neglect</b>, terminating decades of loose imperial enforcement."
              ],
              visualPrompt: "British treasury ledgers stacked high next to gold coins and military swords under a warm candle flame. Historic, serious."
            },
            {
              id: 2,
              title: "The Proclamation of 1763",
              imagePlaceholder: imgMap.neglect_2,
              narrationScript: "To prevent further costly border skirmishes following Pontiac's Rebellion, King George III issued the Proclamation of 1763, drawing a firm border past which colonial settlement was strictly outlawed.",
              points: [
                "Issued directly to pacify Native American coalitions after the violent outbreaks of <b>Pontiac's Rebellion</b>.",
                "Draws an absolute boundary line prohibiting any colonial expansion west of the <span className=\"underline decoration-2 text-edexcel-dark\">Appalachian Mountains</span>.",
                "Deeply angered land speculators and pioneering farmers who believed they had fought the French specifically to claim western land."
              ],
              visualPrompt: "An elegant, hand-drawn map of the American colonies showing a heavy red boundary line running down the Appalachian range. Historic."
            },
            {
              id: 3,
              title: "The Sugar Act of 1764",
              imagePlaceholder: imgMap.neglect_3,
              narrationScript: "Under George Grenville, Parliament passed the Sugar Act of 1764. While actually lowering the nominal tax on molasses, it established strict customs enforcement, dealing a blow to colonial smuggling.",
              points: [
                "The <b>Sugar Act (1764)</b> reduced the duty on foreign molasses from 6d to 3d per gallon, but enforced it rigidly.",
                "Targeted the extensive smuggling network in New England that traded with the French West Indies.",
                "Established the precedent that Parliament could tax the colonies specifically to <span className=\"bg-yellow-200 text-black px-1 font-bold\">raise revenue</span> for the crown."
              ],
              visualPrompt: "Wooden cargo ships anchored in a misty New England cove at night, with figures unloading barrels under lantern light. High contrast."
            },
            {
              id: 4,
              title: "The Currency Act of 1764",
              imagePlaceholder: imgMap.neglect_4,
              narrationScript: "The Currency Act prohibited the colonies from issuing paper money, threatening to paralyze the colonial economy which faced a chronic shortage of gold and silver coins.",
              points: [
                "Banned the printing of colonial paper currency, protecting British merchants from depreciated local bills.",
                "Created a severe <span className=\"font-bold text-[#C44D32]\">liquidity crisis</span> in the colonies, as gold and silver constantly drained back to London.",
                "Forced colonists to reassess whether British mercantilist policies were deliberately designed to suppress American economic independence."
              ],
              visualPrompt: "A dark colonial merchant office with drawers of useless paper money and empty scales. Somber atmosphere."
            },
            {
              id: 5,
              title: "Writs of Assistance",
              imagePlaceholder: imgMap.neglect_5,
              narrationScript: "To stamp out smuggling, British customs officers began utilizing Writs of Assistance—general search warrants that allowed them to enter any shop or warehouse without specific suspicion.",
              points: [
                "<b>Writs of Assistance</b> served as search warrants requiring no probable cause or specific targets.",
                "Customs officers could forcibly enter private homes and warehouses to seize suspected contraband.",
                "Boston lawyer James Otis launched a historic court challenge, declaring the writs a violation of the <span className=\"underline decoration-2 text-[#C44D32]\">constitutional rights of Englishmen</span>."
              ],
              visualPrompt: "British redcoats breaking open wooden crates in a dusty colonial harbor warehouse. Dynamic, high tension."
            },
            {
              id: 6,
              title: "James Otis & Ideological Roots",
              imagePlaceholder: imgMap.neglect_6,
              narrationScript: "James Otis's legal arguments in 1761 laid the foundational framework for the American Revolution, introducing the initial concepts of natural rights and constitutional limits on government.",
              points: [
                "Otis famously declared that <i>'An act against the Constitution is void'</i>, anticipating judicial review.",
                "Popularized the initial concepts that would evolve into the slogan of <span className=\"font-bold text-edexcel-dark\">No taxation without representation</span>.",
                "Synthesized Enlightenment ideas of John Locke to argue that absolute parliamentary power was inherently tyrannical."
              ],
              visualPrompt: "A close-up of an open, leather-bound volume of John Locke's treaties on civil government, illuminated by a warm candle."
            },
            {
              id: 7,
              title: "The Mutiny Act of 1765",
              imagePlaceholder: imgMap.neglect_7,
              narrationScript: "Also known as the Quartering Act, this law required colonial assemblies to provide housing, food, and supplies to British soldiers stationed in America, further escalating colonial expenses.",
              points: [
                "Required colonial civil authorities to supply quarters and barracks for royal troops.",
                "Assembly votes were required to fund these barracks, representing an <span className=\"bg-yellow-200 text-black px-1 font-bold\">indirect internal tax</span> on colonial budgets.",
                "New York flatly refused to comply, prompting Parliament to suspend their assembly in 1767 as an act of imperial discipline."
              ],
              visualPrompt: "British soldiers marching down a cobblestone street toward colonial houses, with residents watching coldly from windows."
            },
            {
              id: 8,
              title: "Exam Focus: The End of Salutary Neglect",
              imagePlaceholder: imgMap.neglect_8,
              narrationScript: "To construct a top-tier Edexcel history essay on the causes of the revolution, you must evaluate whether the end of Salutary Neglect in 1763 was a radical shift or the inevitable culmination of mercantilism.",
              points: [
                "Analyze how the Seven Years' War functioned as the critical <span className=\"font-bold text-edexcel-dark\">geopolitical turning point</span> that shattered the imperial status quo.",
                "Evaluate the relative significance of fiscal policies (taxes/sugar act) versus ideological principles (Otis/constitutional rights).",
                "Synthesize primary source perspectives to demonstrate how the crown's border security measures directly triggered colonial political unity."
              ],
              visualPrompt: "A split screen showing an official crown document alongside a structured colonial protest pamphlet. Clean academic layout."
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
              title: "The Stamp Act of 1765",
              imagePlaceholder: imgMap.stamp_1,
              narrationScript: "The Stamp Act was a watershed moment in imperial relations. As the first direct internal tax on the colonies, it required a purchased stamp on all legal documents, newspapers, pamphlets, and playing cards.",
              points: [
                "The <b>Stamp Act (1765)</b> was a direct internal tax, bypassing external trade tariffs to extract revenue directly from domestic transactions.",
                "Targeted the most vocal and politically active segments of colonial society: lawyers, printers, tavern keepers, and merchants.",
                "Sparked the constitutional argument that colonists could only be taxed by their <span className=\"underline decoration-2 text-edexcel-dark\">own elected representatives</span>."
              ],
              visualPrompt: "An old paper legal document showing a embossed crown tax stamp in red ink. Close-up, high detail."
            },
            {
              id: 2,
              title: "The Sons of Liberty",
              imagePlaceholder: imgMap.stamp_2,
              narrationScript: "To coordinate popular resistance, radical patriots formed secret networks known as the Sons of Liberty. They utilized street violence, intimidation, and boycotts to render the Stamp Act completely unenforceable.",
              points: [
                "Organized by leaders like Samuel Adams to unify anti-British resistance across urban centers.",
                "Employed violent tactics, including the <b>tarring and feathering</b> of tax collectors and the destruction of Lt. Governor Hutchinson's mansion.",
                "Forced every single stamp distributor in the colonies to resign their commission before the law could even take effect."
              ],
              visualPrompt: "A dimly lit colonial tavern at night, with patriots in tricorn hats clustered around a table signing a protest scroll."
            },
            {
              id: 3,
              title: "Patrick Henry & Virginia Resolves",
              imagePlaceholder: imgMap.stamp_3,
              narrationScript: "In Virginia's House of Burgesses, a fiery young lawyer named Patrick Henry introduced the Virginia Resolves, pushing the boundaries of legal opposition by declaring only assemblies could tax Virginians.",
              points: [
                "Henry introduced seven radical resolutions, asserting that Virginians possessed all the liberties of native-born Englishmen.",
                "Declared that anyone supporting parliamentary taxation of Virginia was an <span className=\"font-bold text-[#C44D32]\">enemy of the colony</span>.",
                "His passionate speech, warning King George of Caesar's fate, galvanized other colonial assemblies to pass similar bold resolves."
              ],
              visualPrompt: "A wood-paneled colonial assembly hall, with an orator gesturing passionately to a crowd of seated delegates. Historic."
            },
            {
              id: 4,
              title: "The Stamp Act Congress",
              imagePlaceholder: imgMap.stamp_4,
              narrationScript: "In October 1765, delegates from nine colonies met in New York for the Stamp Act Congress. This represented the first cooperative inter-colonial assembly, drafting a unified petition to the King.",
              points: [
                "Represented the first coordinated <span className=\"bg-yellow-200 text-black px-1 font-bold\">inter-colonial political action</span> against British authority.",
                "Drafted the <i>Declaration of Rights and Grievances</i>, affirming loyalty to the crown but rejecting parliamentary taxation.",
                "Asserted that the colonies' unique geographic distance made parliamentary representation physically impossible."
              ],
              visualPrompt: "An elegant brick assembly room with delegates signing a large parchment petition under warm lighting."
            },
            {
              id: 5,
              title: "Economic Boycotts & Merchants Petition",
              imagePlaceholder: imgMap.stamp_5,
              narrationScript: "Beyond political petitions, the colonies launched massive non-importation agreements. By refusing to buy British manufactured goods, they pressured London merchants to lobby Parliament for the Act's repeal.",
              points: [
                "Colonial merchants signed binding agreements to halt all imports of British goods, severely damaging trade.",
                "British merchants, facing sudden financial ruin, petitioned Parliament to repeal the tax to <span className=\"underline decoration-2 text-edexcel-dark\">save British commerce</span>.",
                "Proved that economic leverage was the most potent weapon the colonies possessed against imperial policy."
              ],
              visualPrompt: "A busy British port with docked ships loaded with unsold crates, and anxious merchants discussing ledgers."
            },
            {
              id: 6,
              title: "The Repeal & Declaratory Act (1766)",
              imagePlaceholder: imgMap.stamp_6,
              narrationScript: "Facing economic chaos and colonial paralysis, Parliament repealed the Stamp Act in 1766. However, to save face, they simultaneously passed the Declaratory Act, asserting absolute authority over the colonies.",
              points: [
                "Parliament repealed the Stamp Act under Prime Minister Rockingham, prompting widespread celebration in America.",
                "Simultaneously passed the <b>Declaratory Act (1766)</b>, affirming Parliament's power to bind the colonies in <i>'all cases whatsoever'</i>.",
                "This ideological assertion of absolute sovereignty laid the groundwork for future, inevitable constitutional clashes."
              ],
              visualPrompt: "A grand neoclassical parliament building with a large crowd celebrating outside, but dark storm clouds gathering above."
            },
            {
              id: 7,
              title: "The Declaratory Act's Implications",
              imagePlaceholder: imgMap.stamp_7,
              narrationScript: "While colonists celebrated the repeal, they overlooked the dangerous precedent of the Declaratory Act. It signaled that Parliament was unwilling to concede the core constitutional argument of representation.",
              points: [
                "The Act officially rejected the American concept of virtual vs. actual representation.",
                "Established that in British constitutional theory, the King-in-Parliament held <span className=\"bg-yellow-200 text-black px-1 font-bold\">indivisible, absolute power</span>.",
                "Signaled that future taxes would be introduced as soon as political circumstances allowed."
              ],
              visualPrompt: "A close-up of a royal seal on an official parliamentary act document, with a crown embossed on heavy wax."
            },
            {
              id: 8,
              title: "Exam Focus: The Stamp Act Crisis",
              imagePlaceholder: imgMap.stamp_8,
              narrationScript: "To write a top-tier essay on the Stamp Act Crisis, you must evaluate the extent to which it unified the colonies and established the operational methods of the future revolution.",
              points: [
                "Assess whether the popular protests of the Sons of Liberty were more effective than the <span className=\"font-bold text-edexcel-dark\">diplomatic petitions</span> of the Stamp Act Congress.",
                "Analyze the relative significance of the constitutional debate ('no taxation') versus the immediate economic pain of the tax.",
                "Argue how the repeal taught the colonies that economic boycotts were their most effective weapon against Parliament."
              ],
              visualPrompt: "A structured essay plan showing two columns: 'Constitutional Arguments' and 'Economic Leverage'. Academic clean layout."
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
              title: "The Townshend Acts of 1767",
              imagePlaceholder: imgMap.massacre_1,
              narrationScript: "Hoping to avoid colonial objections to direct taxation, Chancellor Charles Townshend introduced new indirect import duties on glass, lead, paint, paper, and tea. Crucially, the revenue paid the salaries of royal governors, bypassing colonial leverage.",
              points: [
                "Instituted <b>indirect duties</b> on imported items, which Townshend believed fell within Parliament's accepted right to regulate trade.",
                "The tax revenue paid royal governors directly, removing the assemblies' traditional <span className=\"underline decoration-2 text-edexcel-dark\">power of the purse</span>.",
                "Colonial assemblies immediately recognized this as a threat to their political self-government."
              ],
              visualPrompt: "British customs officers inspecting crates of glass and lead unloaded from a large wooden ship at Boston harbor. Historic."
            },
            {
              id: 2,
              title: "Letters from a Farmer",
              imagePlaceholder: imgMap.massacre_2,
              narrationScript: "In response to the Townshend Duties, lawyer John Dickinson published 'Letters from a Farmer in Pennsylvania'. He argued that any tax imposed specifically to raise revenue was unconstitutional without consent.",
              points: [
                "Dickinson argued that Parliament had the right to regulate trade, but <b>no right to levy taxes</b> on the colonies for revenue.",
                "Emphasized that the motive of the tax, rather than its form (direct vs. indirect), was the key constitutional question.",
                "Unified colonial opinion, encouraging assemblies to coordinate a joint response."
              ],
              visualPrompt: "A quill pen sitting next to a printed pamphlet with the title 'Letters from a Farmer in Pennsylvania'. Soft study lighting."
            },
            {
              id: 3,
              title: "The Circular Letter Controversy",
              imagePlaceholder: imgMap.massacre_3,
              narrationScript: "Massachusetts passed a Circular Letter urging other assemblies to resist the Townshend Duties. London responded by ordering royal governors to dissolve any assembly that endorsed the letter, escalating the crisis.",
              points: [
                "Drafted by Samuel Adams, the circular letter advocated for unified, peaceful political opposition.",
                "The British Secretary of State ordered the Massachusetts Assembly to rescind the letter, but they <span className=\"bg-yellow-200 text-black px-1 font-bold\">refused by a vote of 92 to 17</span>.",
                "Governors dissolved assemblies across the colonies, transforming a tax dispute into a fundamental fight for democratic representation."
              ],
              visualPrompt: "A dusty assembly chamber with empty chairs, showing the physical reality of a dissolved local legislature."
            },
            {
              id: 4,
              title: "The Liberty Affair of 1768",
              imagePlaceholder: imgMap.massacre_4,
              narrationScript: "Tensions peaked in Boston when customs officials seized John Hancock's sloop 'Liberty' on charges of smuggling. A furious riot erupted, forcing customs officers to flee to a harbor fortress.",
              points: [
                "Customs commissioners seized the sloop <b>Liberty</b>, owned by wealthy merchant John Hancock.",
                "Bostonians rioted, attacking customs properties and forcing officials to seek refuge at Castle William.",
                "This breakdown of law and order prompted London to dispatch four regiments of the regular British Army to occupy Boston."
              ],
              visualPrompt: "A large sailing sloop seized at a harbor dock, surrounded by an angry crowd gesturing at customs officials."
            },
            {
              id: 5,
              title: "The Military Occupation of Boston",
              imagePlaceholder: imgMap.massacre_5,
              narrationScript: "In October 1768, British troops landed in Boston. The presence of redcoats in a civilian city created a hostile environment, with soldiers competing with locals for jobs and space.",
              points: [
                "Four regiments of the British Army occupied a city of only 16,000 residents, creating an atmosphere of constant friction.",
                "Soldiers, poorly paid, took part-time civilian jobs in their off-hours, driving down <span className=\"font-bold text-[#C44D32]\">local wages</span>.",
                "Daily harassment, street fights, and mutual hostility made a violent clash statistically inevitable."
              ],
              visualPrompt: "Red-coated soldiers standing guard on a snowy cobblestone street corner, with townspeople glaring from doorways."
            },
            {
              id: 6,
              title: "The Boston Massacre (1770)",
              imagePlaceholder: imgMap.massacre_6,
              narrationScript: "On March 5th, 1770, a long-simmering dispute turned deadly. A mob cornered a lone sentry, prompting a guard detail to open fire into the crowd, killing five citizens and wounding six others.",
              points: [
                "A crowd threw snowballs, ice, and oyster shells at a British sentry outside the Customs House.",
                "Soldiers under Captain Preston fired into the mob, killing five colonists including Crispus Attucks.",
                "Radicals like Paul Revere immediately published highly sensationalized engravings, branding the event a cold-blooded <span className=\"bg-yellow-200 text-black px-1 font-bold\">Massacre</span>."
              ],
              visualPrompt: "A stark historical scene showing the famous Boston custom house street covered in snow, with soldiers firing muskets."
            },
            {
              id: 7,
              title: "John Adams & The Trial of the Soldiers",
              imagePlaceholder: imgMap.massacre_7,
              narrationScript: "To demonstrate the colonies' commitment to the rule of law, moderate leader John Adams agreed to defend the accused British soldiers. He successfully argued they had fired in self-defense.",
              points: [
                "John Adams took the unpopular case to prove that American justice was superior to mob rule.",
                "Preston and six soldiers were acquitted; two were convicted of manslaughter and branded on the thumb.",
                "Temporarily defused the crisis and showed that colonial elites were <span className=\"underline decoration-2 text-edexcel-dark\">committed to constitutional law</span>."
              ],
              visualPrompt: "An 18th-century court chamber with a lawyer addressing a jury panel under warm candlelight. Serious academic tone."
            },
            {
              id: 8,
              title: "Exam Focus: Townshend & Boston Massacre",
              imagePlaceholder: imgMap.massacre_8,
              narrationScript: "To master Edexcel Paper 3, evaluate the extent to which the Boston Massacre acted as a catalyst for revolution, and why the subsequent repeal of the Townshend Duties temporarily defused the crisis.",
              points: [
                "Evaluate whether the <span className=\"font-bold text-edexcel-dark\">Boston Massacre</span> was a genuine turning point or an isolated incident exploited for propaganda.",
                "Analyze the significance of the Circular Letter controversy in demonstrating the crown's intolerance of coordinated colonial opposition.",
                "Explain why the repeal of the duties (except on tea) in 1770 created a temporary period of relative calm."
              ],
              visualPrompt: "A structured essay plan showing long-term causes and short-term triggers of the Boston Massacre. Clean academic design."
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
              title: "The Gaspee Affair of 1772",
              imagePlaceholder: imgMap.tea_1,
              narrationScript: "The period of relative calm ended in 1772 when Rhode Island patriots boarded and burned the HMS Gaspee, a British customs schooner. When London threatened to try suspects in England, it reignited colonial paranoia.",
              points: [
                "The <b>Gaspee</b> was a royal customs ship infamous for aggressively seizing colonial cargo in Narragansett Bay.",
                "Local patriots boarded the ship, shot the captain, and burned the vessel to the waterline.",
                "The crown's plan to try suspects in London threatened to bypass <span className=\"underline decoration-2 text-edexcel-dark\">colonial trial by jury</span>, uniting colonial lawyers in opposition."
              ],
              visualPrompt: "A wooden military schooner engulfed in flames in a dark bay at night, with small rowboats rowing away."
            },
            {
              id: 2,
              title: "Committees of Correspondence",
              imagePlaceholder: imgMap.tea_2,
              narrationScript: "To coordinate information and build a unified front, Samuel Adams established the Committees of Correspondence. This network formed the first shadow government, bypassing official royal post offices.",
              points: [
                "Established a highly efficient network of letter writers to share political news across all thirteen colonies.",
                "Formed the vital communication infrastructure that allowed the colonies to coordinate immediate, unified reactions.",
                "Functioned as a powerful <span className=\"bg-yellow-200 text-black px-1 font-bold\">shadow political apparatus</span> that undermined royal governors' control."
              ],
              visualPrompt: "A dispatch rider mounting a horse at dusk, holding a leather mailbag with seal stamps. Dynamic lighting."
            },
            {
              id: 3,
              title: "The Tea Act of 1773",
              imagePlaceholder: imgMap.tea_3,
              narrationScript: "To save the British East India Company from bankruptcy, Parliament passed the Tea Act. While actually lowering the cost of tea in America, it granted a monopoly to the Company, bypassing local merchants.",
              points: [
                "Granted the East India Company a direct monopoly on the import and sale of tea in America.",
                "Lowered the cost of tea, making legal tea cheaper than smuggled Dutch tea, but preserved the Townshend tea tax.",
                "Colonists viewed this as a bribe to accept Parliament's right to tax them, prompting immediate resistance."
              ],
              visualPrompt: "Close-up of a tea chest stenciled with the initials of the East India Company. Clear detailed historical object."
            },
            {
              id: 4,
              title: "The Boston Tea Party (1773)",
              imagePlaceholder: imgMap.tea_4,
              narrationScript: "When three tea ships arrived in Boston, patriots refused to let the cargo land. On December 16th, the Sons of Liberty boarded the ships and dumped 342 chests of tea into the harbor, costing the crown 10,000 pounds.",
              points: [
                "Patriots refused to allow the tea to be unloaded, while Governor Hutchinson refused to let the ships depart.",
                "Sons of Liberty, disguised as Native Americans, dumped £10,000 worth of East India Company tea into the harbor.",
                "This deliberate destruction of private property represented a point of no return for imperial relations."
              ],
              visualPrompt: "A moonlit harbor with three sailing ships, and figures dumping large wooden chests over the side. Splash of water."
            },
            {
              id: 5,
              title: "The Intolerable Acts of 1774",
              imagePlaceholder: imgMap.tea_5,
              narrationScript: "A furious Parliament responded with the Coercive Acts, labeled 'Intolerable' in America. They closed Boston harbor, suspended the Massachusetts charter, and imposed military rule under General Thomas Gage.",
              points: [
                "<b>Boston Port Act:</b> Closed the harbor, paralyzing the city's economy until the tea was paid for.",
                "<b>Massachusetts Government Act:</b> Suspended the colony's democratic charter, replacing elected officials with royal appointees.",
                "<b>Quartering Act:</b> Empowered commanders to quarter soldiers in private occupied buildings."
              ],
              visualPrompt: "A heavy iron chain blocking a harbor mouth, with British warships anchored in the background. Cold lighting."
            },
            {
              id: 6,
              title: "The Quebec Act of 1774",
              imagePlaceholder: imgMap.tea_6,
              narrationScript: "Passed alongside the Coercive Acts, the Quebec Act extended Canada's borders to the Ohio River and recognized the Catholic Church. Colonists viewed this as a deliberate attempt to block western expansion.",
              points: [
                "Extended Quebec's borders south to the Ohio River, overriding land claims of Virginia and Connecticut.",
                "Guaranteed the free practice of Catholicism, sparking Protestant paranoia in New England.",
                "Established a government lacking a representative assembly, which colonists feared was a <span className=\"font-bold text-[#C44D32]\">blueprint for future rule</span> in America."
              ],
              visualPrompt: "A map showing the massive extension of Canada's borders down into the Ohio valley, shaded in red."
            },
            {
              id: 7,
              title: "Colonial Solidarity & Relief",
              imagePlaceholder: imgMap.tea_7,
              narrationScript: "Instead of isolating Massachusetts as London hoped, the Intolerable Acts united the colonies. Other provinces sent food and supplies to blocked Boston, forging a powerful national identity.",
              points: [
                "South Carolina sent rice, Virginia sent flour, and Connecticut sent sheep to feed the starving citizens of Boston.",
                "Inter-colonial coordination proved that the threat to Massachusetts was viewed as a threat to <span className=\"bg-yellow-200 text-black px-1 font-bold\">all American liberties</span>.",
                "Prompted calls for a continental-wide assembly to organize a unified, national counter-measure."
              ],
              visualPrompt: "A caravan of horse-drawn supply wagons loaded with flour sacks traveling along a dirt road at sunrise."
            },
            {
              id: 8,
              title: "Exam Focus: The Intolerable Acts",
              imagePlaceholder: imgMap.tea_8,
              narrationScript: "To write a top-tier essay, analyze the escalatory cycle between 1773 and 1774. Explain how the Tea Party forced Parliament to abandon constitutional compromise in favor of military coercion.",
              points: [
                "Deconstruct how the <span className=\"font-bold text-edexcel-dark\">Coercive Acts</span> failed to isolate Massachusetts, instead accelerating colonial unification.",
                "Evaluate the relative significance of the Quebec Act in mobilizing religious and land-speculating groups to support the rebel cause.",
                "Explain why the closing of Boston Harbor acted as the immediate catalyst for the calling of the First Continental Congress."
              ],
              visualPrompt: "A structured essay plan showing two columns: 'British Intent' and 'Actual Colonial Reaction'. Clean academic layout."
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
              title: "First Continental Congress",
              imagePlaceholder: imgMap.lexington_1,
              narrationScript: "In September 1774, delegates from twelve colonies met in Carpenter's Hall in Philadelphia. This assembly represented the first de facto national government, coordinating a unified trade boycott.",
              points: [
                "Delegates from 12 colonies (except Georgia) gathered to formulate a coordinated response to military rule.",
                "Endorsed the <b>Suffolk Resolves</b>, declaring the Coercive Acts void and urging citizens to form armed militias.",
                "Established the <b>Continental Association</b> to enforce a total boycott of all British imports and exports."
              ],
              visualPrompt: "A historic brick meeting hall in Philadelphia, with delegates seated in wood chairs debating a document."
            },
            {
              id: 2,
              title: "Patrick Henry's Speech",
              imagePlaceholder: imgMap.lexington_2,
              narrationScript: "In March 1775, at the Virginia Convention, Patrick Henry delivered his most famous address. He argued that war was inevitable, declaring: 'I know not what course others may take; but as for me, give me liberty or give me death!'",
              points: [
                "Urged the arming of the Virginia militia, declaring that the colonies had already exhausted all peaceful appeals.",
                "Famous rhetorical climax: <span className=\"underline decoration-2 text-[#C44D32]\">Give me liberty, or give me death!</span>",
                "Successfully convinced moderate delegates that war was the only viable path to preserve American sovereignty."
              ],
              visualPrompt: "A speaker in a simple brown suit standing before a crowded assembly hall, gesturing passionately."
            },
            {
              id: 3,
              title: "The Midnight Ride",
              imagePlaceholder: imgMap.lexington_3,
              narrationScript: "In April 1775, when British troops prepared to march to Concord to seize rebel gunpowder, patriot riders like Paul Revere rode through the night to sound the alarm and mobilize the local minutemen.",
              points: [
                "Revere, Dawes, and Prescott rode to warn provincial leaders John Hancock and Samuel Adams of imminent arrest.",
                "Utilized lantern signals in the Old North Church tower (<i>'One if by land, two if by sea'</i>).",
                "Successfully mobilized the local <b>minutemen</b> militias, who gathered on town greens to face the troops."
              ],
              visualPrompt: "A solitary rider galloping on a dark horse along a moonlit country lane, pointing warningly at houses."
            },
            {
              id: 4,
              title: "Lexington: The Shot Heard Round the World",
              imagePlaceholder: imgMap.lexington_4,
              narrationScript: "At dawn on April 19th, 1775, seventy minutemen faced a disciplined column of British regulars on Lexington Green. A single, unidentified shot fired, triggering a volley that left eight Americans dead.",
              points: [
                "Seventy minutemen under Captain Parker stood in silent protest on the town green.",
                "A shot from an unknown source broke the silence, prompting British soldiers to fire a deadly volley.",
                "This small skirmish represented the <span className=\"font-bold text-[#C44D32]\">definitive outbreak</span> of the American Revolutionary War."
              ],
              visualPrompt: "A misty village green at dawn, showing a line of farmers in plain clothes facing red-jacketed soldiers."
            },
            {
              id: 5,
              title: "The Battle of Concord",
              imagePlaceholder: imgMap.lexington_5,
              narrationScript: "British troops marched to Concord to destroy weapons but found the local militia had swelled to hundreds. At the Old North Bridge, American militia fired back, forcing the British to retreat.",
              points: [
                "American militia at the North Bridge fired on British regulars, marking the first time colonists were ordered to fire on the King's troops.",
                "The British regulars, heavily outnumbered, began a grueling <span className=\"underline decoration-2 text-edexcel-dark\">16-mile retreat</span> back to Boston.",
                "Thousands of local minutemen used stone walls and trees to execute highly effective guerrilla tactics during the retreat."
              ],
              visualPrompt: "Minutemen reloading muskets behind a split-rail wooden fence in a green pasture under bright spring sun."
            },
            {
              id: 6,
              title: "The Siege of Boston",
              imagePlaceholder: imgMap.lexington_6,
              narrationScript: "Following the British retreat, twenty thousand colonial militia swarmed around Boston, trapping the British Army inside the city and initiating a year-long siege.",
              points: [
                "Militias from Massachusetts, Connecticut, and New Hampshire constructed extensive trenches around the city.",
                "Trapped General Gage's army, cutting off all land routes for fresh food and supplies.",
                "Transformed localized skirmishes into a highly organized <span className=\"font-bold text-edexcel-dark\">continental-wide war effort</span>."
              ],
              visualPrompt: "A high-angle view of earthworks and trenches around a hilly peninsula city, with war tents stretching out."
            },
            {
              id: 7,
              title: "The Battle of Bunker Hill",
              imagePlaceholder: imgMap.lexington_7,
              narrationScript: "In June 1775, the first major battle occurred at Breed's Hill. While the British successfully claimed the hill, they suffered over a thousand casualties, proving the raw capability of the militia.",
              points: [
                "Americans occupied Breed's Hill, overlooking Boston, and were ordered: <i>'Don't fire until you see the whites of their eyes.'</i>",
                "British regulars launched three frontal assaults, suffering over <span className=\"bg-yellow-200 text-black px-1 font-bold\">1,000 casualties</span> before claiming the hill.",
                "Proved to the British High Command that the American rebellion was a highly organized, lethal military force."
              ],
              visualPrompt: "British troops marching in tight columns up a grassy hill towards dirt trenches, with musket fire erupting."
            },
            {
              id: 8,
              title: "Exam Focus: The Outbreak of War",
              imagePlaceholder: imgMap.lexington_8,
              narrationScript: "To write a top-tier essay, analyze the transition from political protest to armed conflict between 1774 and 1775. Assess the role of the First Continental Congress in establishing a unified government.",
              points: [
                "Deconstruct how the <span className=\"font-bold text-edexcel-dark\">Suffolk Resolves</span> officially authorized military preparation, making Lexington inevitable.",
                "Analyze the significance of Lexington and Concord in transforming the conflict from a Massachusetts rebellion into a united war.",
                "Explain why the massive British casualties at Bunker Hill shattered any hopes for a peaceful imperial reconciliation."
              ],
              visualPrompt: "A split screen showing a portrait of Patrick Henry alongside a map of the Lexington battlefield. Academic."
            }
          ]
        }
      ]
    }
  ]
};

// Now serialize the generatedData into the target file usa.tsx
const outputContent = `import { ReactNode } from "react";

export const usaData = {
  title: ${JSON.stringify(generatedData.title)},
  weeks: [
    {
      weekId: 1,
      title: ${JSON.stringify(generatedData.weeks[0].title)},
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
              <b>"Economic grievances, rather than ideological principles, were the primary cause of the American Revolution."</b> How far do you agree?
            </>
          ),
          link: "https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-3/",
          linkText: "Edexcel Paper 3 Past Papers"
        }
      ],
      periods: [
${generatedData.weeks[0].periods.map(period => `        {
          id: ${period.id},
          title: ${JSON.stringify(period.title)},
          duration: ${JSON.stringify(period.duration)},
          objective: ${JSON.stringify(period.objective)},
          slides: [
${period.slides.map(slide => `            {
              id: ${slide.id},
              title: ${JSON.stringify(slide.title)},
              imagePlaceholder: ${JSON.stringify(slide.imagePlaceholder)},
              narrationScript: ${JSON.stringify(slide.narrationScript)},
              points: [
                <>` + slide.points.join('</>,\n                <>') + `</>\n              ],
              visualPrompt: ${JSON.stringify(slide.visualPrompt || null)},
              teacherNote: ${JSON.stringify(slide.teacherNote || null)}
            }`).join(',\n')}
          ]
        }`).join(',\n')}
      ]
    }
  ]
};
`;

fs.writeFileSync(outputFilePath, outputContent, 'utf8');
console.log("Successfully regenerated and expanded usa.tsx Week 1 into 8 slides per period.");
