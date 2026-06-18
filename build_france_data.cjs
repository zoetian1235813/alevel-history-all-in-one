const fs = require('fs');

const p1 = [
  {
    title: "The Ancien Régime: An Overview",
    img: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Antoine-Fran%C3%A7ois_Callet_-_Louis_XVI%2C_roi_de_France_et_de_Navarre_%281754-1793%29%2C_rev%C3%AAtu_du_grand_costume_royal_en_1779_-_Google_Art_Project.jpg",
    points: [
      "France prior to 1789 was governed by the <b>Ancien Régime</b> (Old Order), characterized by an absolute monarchy and a rigid social hierarchy.",
      "In this system, birth dictated one's social status, wealth, and legal rights.",
      "The regime was structurally incapable of reform because its institutions were deeply interdependent."
    ],
    narration: "Welcome to the late 18th century. France is ruled by the Ancien Régime, the Old Order. It is a world where your destiny, wealth, and legal rights are entirely dictated by the bloodline you are born into. This rigid structure, deeply dependent on an absolute monarchy and archaic social hierarchies, was incredibly resistant to change.",
    visual: "Cinematic zoom out starting from a wax-sealed document to a wide, breathtaking shot of the sprawling palace of Versailles. The sky above is intensely beautiful yet slightly ominous, painted in dramatic sunset hues. 4K, photorealistic, historical accuracy."
  },
  {
    title: "Divine Right Monarchy",
    img: "https://images.unsplash.com/photo-1541088731326-805c6dce88fb?q=80&w=2670&auto=format&fit=crop",
    points: [
      "The French King theoretically wielded <b>absolute power</b> over the nation.",
      "They believed in the <i>Divine Right of Kings</i>, an ideology stating that the monarch is appointed by and answers only to God.",
      "There was no written constitution; the King's word was literally the law."
    ],
    narration: "At the very apex of this structure sat the King. Ruling by the Divine Right, he was considered God's earthly representative. He needed no parliament's approval, no supreme court's ruling. There was no constitution constraining him. His spoken word quite literally manifested as the supreme law of the land.",
    visual: "Low-angle shot looking up at a towering, ornate golden throne. A solitary silhouette of a king sits upon it, back-lit by dazzling rays of divine-looking sunlight streaming through a massive stained-glass window. Ethereal, awe-inspiring, moody shadows."
  },
  {
    title: "King Louis XVI",
    img: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Louis_XVI_of_France_in_1779_by_Antoine-Fran%C3%A7ois_Callet.jpg",
    points: [
      "Ascending to the throne in 1774 at the young age of 19, Louis XVI was fundamentally unprepared for leadership.",
      "He was known to be indecisive, easily swayed by court factions, and preferred his hobbies (like locksmithing) to politics.",
      "His inability to firmly enforce reforms was a critical factor in the nation's eventual collapse."
    ],
    narration: "In 1774, the crown fell onto the head of the 19-year-old Louis XVI. A man who preferred the precise, quiet geometry of locksmithing over the treacherous, loud halls of politics. Indecisive and easily manipulated by his courtiers, he possessed absolute power but lacked the absolute will required to use it effectively.",
    visual: "A close up of a young man with powdered hair, visibly sweating and stressed, trying to construct a tiny, complex, metallic lock in a lavish but dark study. The focus is sharp on his hesitant hands. The atmosphere reflects extreme pressure. Cinematic macro photography."
  },
  {
    title: "Marie Antoinette",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Marie_Antoinette_Adult.jpg/501px-Marie_Antoinette_Adult.jpg",
    points: [
      "Louis XVI's wife, <b>Marie Antoinette</b>, was an Austrian Archduchess, creating immediate suspicion given the historic Franco-Austrian rivalry.",
      "She became a focal point for public hatred, earning the nickname <i>Madame Déficit</i> due to her lavish spending on court entertainment and fashion.",
      "While extravagant, her spending was only a tiny fraction of the national debt, yet she functioned as a highly effective scapegoat."
    ],
    narration: "By his side was Queen Marie Antoinette. Born in Austria—France's historic rival—she was viewed with immediate suspicion. Her extravagant lifestyle and towering, jewel-encrusted hairstyles became the ultimate symbol of royal disconnect. The starving public branded her 'Madame Deficit', transforming her into the perfect scapegoat for a nation going bankrupt.",
    visual: "A fast-paced, lavish montage. Expensive silk fabrics being cut, dazzling diamond necklaces gleaming under candlelight, and towering, absurdly intricate wigs. The scene abruptly cuts to a cold, dark, empty street outside. High contrast, dramatic juxtaposition."
  },
  {
    title: "Life at Versailles",
    img: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Ch%C3%A2teau_de_Versailles_1722_Pierre_Denis_Martin.jpg",
    points: [
      "The royal court was based at the magnificent <b>Palace of Versailles</b>, situated 12 miles outside Paris.",
      "This physical distance mirrored the psychological distance between the King and the harsh realities of his poverty-stricken subjects.",
      "Versailles housed roughly 10,000 people, functioning as a gilded cage that distracted the nobility with endless social rituals."
    ],
    narration: "The heart of this empire wasn't in the bustling streets of Paris, but at Versailles, a sprawling, opulent palace twelve miles away. This massive complex functioned as a gilded cage. It housed thousands of nobles, deliberately keeping them distracted with endless, obsessive social rituals, isolating the monarchy from the harsh realities of French life.",
    visual: "A continuous Steadicam shot moving down the sparkling Hall of Mirrors at Versailles. Countless nobles in brightly colored silk garments bow and curtsy in a choreographed, almost mechanical manner. The grand mirrors reflect endless wealth. Dreamlike, surreal, hyper-detailed."
  },
  {
    title: "Limits to Absolutism",
    img: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2712&auto=format&fit=crop",
    points: [
      "Despite theoretical absolute power, the King's actual authority was limited by a labyrinth of overlapping jurisdictions and ancient laws.",
      "<b>Intendants</b>: Royal agents in the provinces who supposedly enforced the King's will but often faced massive local resistance.",
      "Different regions possessed distinct legal systems, languages, and taxation rules."
    ],
    narration: "However, the absolute power of the monarch was heavily illusory. The reality of France was a chaotic labyrinth of overlapping local jurisdictions, ancient laws, and fiercely guarded regional privileges. Royal agents sent to the provinces constantly found their orders paralyzed by immense local resistance and bureaucratic gridlock.",
    visual: "A visual metaphor. A massive, towering wall built out of thousands of chaotic, mismatched, ancient law books and rolled-up parchments. The King's tiny wax seal sits at the bottom, struggling to hold the structure together. Moody, stylized lighting."
  },
  {
    title: "The Parlements",
    img: "https://images.unsplash.com/photo-1505664159858-86d11aadd2ad?auto=format&fit=crop&q=80&w=2670",
    points: [
      "The most significant check on royal power were the <b>Parlements</b>. These were not democratic parliaments, but high courts of justice.",
      "The <i>Parlement of Paris</i> was the most powerful, processing royal edicts before they became law.",
      "If they disapproved of a new law (often taxes that hit noble wealth), they could issue a 'remonstrance', effectively blocking the King's will."
    ],
    narration: "The fiercest barrier to the King's power was the 'Parlement'. Do not mistake this for a democratic body—these were high courts of justice entirely controlled by elite nobles. If the King attempted to pass a law they disliked—especially laws attempting to tax their wealth—they could simply refuse to register it, effectively paralyzing the royal decree.",
    visual: "A dark, wood-paneled courtroom. Highly distinguished men in heavy red judicial robes sit at a high bench, looking down with stern, unyielding expressions. One of them aggressively stamps 'REJECTED' on a royal decree bearing the King's golden crest. Tight focal length, intense."
  },
  {
    title: "The First Estate: The Clergy",
    img: "https://images.unsplash.com/photo-1601369324683-af26760a9fde?auto=format&fit=crop&q=80&w=2670",
    points: [
      "The Catholic Church formed the <b>First Estate</b>, accounting for just 0.5% of the population yet exerting massive societal control.",
      "They owned approximately 10% of all land in France, extracting immense wealth through rents and agricultural output.",
      "Crucially, the Church paid <b>no direct taxes</b> to the state, instead offering a 'voluntary' gift (the don gratuit) every five years."
    ],
    narration: "Now, let us examine the rigid social pyramid, starting at the top. The First Estate was the Catholic Church. Comprising merely half a percent of the population, they wielded immense spiritual and financial control over the entire nation. They owned vast swathes of land, yet, astonishingly, they paid absolutely zero direct taxes to the struggling state.",
    visual: "A wide, sweeping shot over lush, vast farmlands converging onto a colossal, incredibly wealthy gothic cathedral. Gold crosses gleam in the sun. The contrast between the wealthy church estate and the muddy, struggling farms around it is stark. Cinematic drone style."
  },
  {
    title: "The Second Estate: The Nobility",
    img: "https://images.unsplash.com/photo-1549444390-e46de8d128b9?auto=format&fit=crop&q=80&w=2670",
    points: [
      "The <b>Second Estate</b> represented about 1.5% of the population but dominated the political and military landscape.",
      "They monopolized the highest positions in government, the army, and the church administration.",
      "Like the clergy, nobles were entirely exempt from the <i>taille</i> (the primary land tax) and the <i>corvée</i> (forced labor on roads)."
    ],
    narration: "Just below the clergy sat the Second Estate: the Nobility. Though only one point five percent of the population, they fiercely monopolized every high-ranking position in the military and the government. And, just like the church, they fiercely protected their ancient privilege: absolute exemption from the nation's heaviest taxes.",
    visual: "A portrait style shot of a sneering, arrogant aristocratic military officer covered in golden medals and elaborate military regalia. He is holding a glass of wine, looking directly down at the camera. Harsh, directional lighting, deep shadows."
  },
  {
    title: "The Third Estate: The Masses",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Troisordres.jpg/800px-Troisordres.jpg",
    points: [
      "The <b>Third Estate</b> was massive and diverse, encompassing 98% of the population: from wealthy bankers to destitute peasants.",
      "The growing <i>Bourgeoisie</i> (middle class) possessed wealth and education but were bitterly furious at being denied political power.",
      "The vast majority were poor rural peasants who bore the brutal, crushing weight of all state taxes and feudal dues."
    ],
    narration: "Holding up this immense, gilded structure was the Third Estate. Ninety-eight percent of the nation. It included wealthy merchants furious at their lack of political power, and millions of starving peasants who bore the crushing, brutal weight of the entire nation's taxation structure. It was an explosive pressure cooker, only waiting for a spark.",
    visual: "A dynamic, heavy, low-angle shot. The visual of a massive stone slab completely crushing a diverse crowd of desperate people—from well-dressed merchants to starving farmers. Above the slab, the boots of clergy and nobles walk comfortably. Graphic, high-contrast historical realism."
  }
];

const p2 = [
  {
    title: "The Underlying Economic Flaws",
    img: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?q=80&w=2574&auto=format&fit=crop",
    points: [
      "France’s taxation system was heavily regressive, meaning it disproportionately burdened the poor rather than the wealthy.",
      "Key indirect taxes included the <b>Gabelle</b> (a highly resented salt tax) and various internal customs barriers.",
      "Tax farming (privatized tax collection) led to extreme corruption and inefficiency, depriving the Crown of full revenues."
    ],
    narration: "Beneath the glittering façade of Versailles, the French economy was rotting. The taxation system was brutally regressive. The poorest citizens paid the most, while the wealthiest paid almost nothing. Infamous taxes like the Gabelle, a tax on salt, drove peasants to starvation. Worse, tax collection was privatized; corrupt collectors skimmed off massive profits before the money ever reached the King.",
    visual: "A grim market scene. A destitute peasant is forced to hand over his last coins for a small sack of salt to a wealthy, well-fed tax collector surrounded by guards. Somber, desaturated colors."
  },
  {
    title: "Cost of the American Revolution",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Surrender_of_Lord_Cornwallis.jpg/800px-Surrender_of_Lord_Cornwallis.jpg",
    points: [
      "Driven by a desire for revenge against Great Britain after the Seven Years' War, France heavily bankrolled the American Revolution.",
      "France provided vital military aid, naval support, and over 1 billion livres to the American colonies.",
      "This geopolitical victory was a financial catastrophe, pushing France from heavy debt into outright insolvency."
    ],
    narration: "Seeking revenge against the British, France eagerly backed the American Revolution. The French provided fleets, soldiers, and poured over a billion livres into the American colonies. It was a massive geopolitical victory, but a catastrophic financial suicide. The American War pushed France from manageable debt into absolute, terrifying insolvency.",
    visual: "A split-screen or dual concept shot. On the left, grand battleships firing cannons off the coast of Yorktown. On the right, a massive ledger aggressively plunging into negative red ink. Fast-paced, dramatic."
  },
  {
    title: "The Exploding National Debt",
    img: "https://images.unsplash.com/photo-1607519655823-74fc21cde2f5?q=80&w=2672&auto=format&fit=crop",
    points: [
      "By 1788, the national debt had skyrocketed out of control.",
      "Over <b>50%</b> of the state’s revenue went purely towards paying interest on mounting loans.",
      "Only 25% was spent on the military, 19% on civil administration, and 6% on the flamboyant royal court."
    ],
    narration: "By seventeen eighty-eight, the numbers were apocalyptic. Over half of the entire national income was devoured just to pay the interest on their loans. The extravagant spending of the royal court, while infuriating to the public, was only six percent of the budget. The real monster was the debt, spiraling violently out of control.",
    visual: "A chaotic, spiraling graph drawn entirely in blood-red ink over old parchment, soaring upwards aggressively until the paper tears and starts burning at the edges. Intense, fast-paced."
  },
  {
    title: "Necker’s Compte Rendu (1781)",
    img: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Jacques_Necker.jpg",
    points: [
      "Jacques Necker, a Swiss Protestant banker appointed as finance minister, sought to boost public confidence.",
      "He published the <b>Compte Rendu au Roi</b>, ostensibly making royal finances public for the first time.",
      "Necker falsely claimed a surplus by systematically hiding the massive costs of the American war."
    ],
    narration: "Enter Jacques Necker, a Swiss banker brought in to save the economy. In a radical move, he published the kingdom's finances for the world to see in the Compte Rendu. To boost public confidence, Necker brazenly lied, hiding the massive war debts and falsely claiming a budget surplus. It was a PR masterpiece that set a catastrophic time bomb.",
    visual: "A highly stylized, shadowy shot of Necker confidently smiling and holding up a ledger that seemingly shines with golden light. Behind his back, however, we see the ledger is literally on fire. Metaphorical, dramatic."
  },
  {
    title: "Calonne’s Desperate Plan (1786)",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Charles_Alexandre_de_Calonne.jpg/800px-Charles_Alexandre_de_Calonne.jpg",
    points: [
      "Charles Alexandre de Calonne uncovered the horrifying truth of the deficit: over 112 million livres.",
      "He proposed a radical <b>universal land tax</b> that would apply equally to all landowners, including the nobles and clergy.",
      "Knowing the Parlements would reject it, Calonne persuaded the King to bypass them and summon an Assembly of Notables."
    ],
    narration: "When the truth inevitably emerged, Finance Minister Calonne faced a terrifying reality: an unpayable deficit. Desperate, he proposed the unthinkable: a universal land tax that would finally force the powerful nobles and the church to pay. Knowing the corrupt Parlements would block it, he persuaded the King to bypass them entirely.",
    visual: "A tense confrontation across an ornate desk. Calonne, looking pale and terrified, slides a document covered in massive numbers towards the King, whose face is hidden in shadow. Highly dramatic lighting."
  },
  {
    title: "The Assembly of Notables (1787)",
    img: "https://upload.wikimedia.org/wikipedia/commons/e/ec/Assemblee_des_notables_1787.jpg",
    points: [
      "The King hand-picked 144 elite 'Notables' (princes, prelates, and high nobles) expecting them to rubber-stamp the new tax.",
      "Instead, the Notables fiercely resisted the loss of their ancient privileges.",
      "They argued only a national representative body—the Estates-General—had the authority to approve such sweeping new taxes."
    ],
    narration: "The King commanded one hundred and forty-four of the highest nobles and clergy to gather, expecting them to blindly approve his new tax on their wealth. Instead, they vehemently refused. Fiercely protecting their ancient privileges, they told the absolute monarch no, and demanded a national body—the Estates-General—be called.",
    visual: "A wide, grand hall filled with elite aristocrats in powdered wigs. They are visibly agitated, standing and shouting in protest at a royal minister standing on a podium. A palpable sense of elite rebellion."
  },
  {
    title: "The Aristocratic Revolt",
    img: "https://images.unsplash.com/photo-1596720516584-6f913d81b8be?q=80&w=2671&auto=format&fit=crop",
    points: [
      "Following the Notables' refusal, the conflict shifted back to the Parlements.",
      "The Parlement of Paris continuously blocked royal edicts, leading Louis XVI to forcefully exile them to Troyes.",
      "This heavy-handed royal action sparked localized noble rebellions and civil unrest across provinces."
    ],
    narration: "This resistance spiraled into the Aristocratic Revolt. The highest judges in the land refused to register the King's taxes. When an enraged Louis the sixteenth forcibly exiled them from Paris, it backfired violently. Nobles and commoners alike rioted in the provinces, paralyzing royal authority across the crumbling nation.",
    visual: "A fast-paced montage. Royal guards forcefully locking the heavy wooden doors of a courthouse. Cut to a furious mob throwing stones at a royal carriage in a cobblestone square. Chaotic, shaky camera."
  },
  {
    title: "The Devastation of Nature (1788)",
    img: "https://images.unsplash.com/photo-1425082661705-1834bfd11db3?q=80&w=2670&auto=format&fit=crop",
    points: [
      "As political gridlock dragged on, nature dealt a devastating blow to France.",
      "In July 1788, a massive <b>hailstorm</b> wiped out crops across the Paris basin.",
      "This was followed by one of the harshest winters on record, freezing rivers and stopping mills from grinding flour."
    ],
    narration: "While the elites argued over taxes, nature delivered a fatal blow. A catastrophic hailstorm in the summer of 1788 wiped out the crops around Paris. It was immediately followed by a brutally deep winter that froze the rivers, stopping the mills from grinding grain into flour. The bread supply effectively collapsed.",
    visual: "A bleak, devastating shot of an immense, dark thundercloud roaring across golden wheat fields, followed immediately by heavy, violent impacts of hail destroying the crops. Cold, metallic color grading."
  },
  {
    title: "The Bread Crisis",
    img: "https://images.unsplash.com/photo-1549591461-1cba102dc805?q=80&w=2670&auto=format&fit=crop",
    points: [
      "Bread was the absolute staple of the French diet, especially for the poor.",
      "Because of the failed harvest, the price of a loaf of bread absolutely skyrocketed.",
      "By 1789, an urban worker in Paris was spending up to 88% of their daily wage just to buy enough bread to survive."
    ],
    narration: "For the poor of France, bread wasn't just part of a meal—it was their absolute lifeline. As harvests failed, the price of bread exploded. By seventeen eighty-nine, an urban worker was spending up to eighty-eight percent of their daily wage just for a single loaf. Hunger rapidly morphed into terrifying, violent desperation.",
    visual: "A desperate, hungry hand clutching a small, hard, burnt loaf of bread. In the background out of focus, angry crowds are shouting outside a closed bakery. Very shallow depth of field, emotionally intense."
  },
  {
    title: "The King Capitulates",
    img: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?q=80&w=2692&auto=format&fit=crop",
    points: [
      "Bankrupt and facing massive societal unrest, the government of Lomenie de Brienne collapsed.",
      "In August 1788, the Crown officially suspended payments, effectively declaring bankruptcy.",
      "Left with no other option, Louis XVI caved to the demands and called the <b>Estates-General</b> for May 1789."
    ],
    narration: "The pressure cooker finally burst. In August seventeen eighty-eight, the royal treasury was declared officially empty. Facing a violently starving population, a rebellious nobility, and total bankruptcy, the absolute monarch surrendered. Louis the sixteenth formally summoned the Estates-General. He had opened Pandora's box.",
    visual: "A tight shot on Louis XVI’s face. He looks utterly defeated, pale and trembling slightly. His heavy golden signet ring slowly drops a seal of hot red wax onto a massive, ancient-looking document. Cinematic."
  }
];

const p3 = [
  {
    title: "Bankruptcy Declared",
    img: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=2574&auto=format&fit=crop",
    points: [
      "In August 1788, the French state officially announced it could no longer meet its financial obligations.",
      "Brienne resigned, and the highly popular Jacques Necker was hastily recalled to restore public confidence.",
      "Necker’s primary mandate was to keep the economy afloat just long enough for the Estates-General to convene."
    ],
    narration: "August seventeen eighty-88. The impossible happened. The glorious French state officially declared bankruptcy. Panic swept the nation. To calm the terrifying situation, the King frantically recalled Jacques Necker, the popular former finance minister. His task was impossible: stop the nation from burning down before the Estates-General could meet.",
    visual: "A fast montage of a massive, heavy iron vault door swinging open to reveal nothing but empty wooden shelves. Suddenly an angry mob's reflection is seen in the polished metal. Dark, high contrast."
  },
  {
    title: "What is the Estates-General?",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Estatesgeneral.jpg/800px-Estatesgeneral.jpg",
    points: [
      "The Estates-General was an ancient, feudal assembly comprising representatives from the Three Estates.",
      "It had not been summoned in 175 years—the last time was in 1614.",
      "Its sudden revival created immense confusion over entirely forgotten procedures and voting rights."
    ],
    narration: "But what exactly was the Estates-General? It was an ancient, deeply feudal assembly representing the three classes of society. It was so completely obsolete that it hadn't been called in one hundred and seventy-five years. No one actively in government had any idea how it was supposed to properly function.",
    visual: "A very old, dusty, cobweb-covered book titled 'Estates-General 1614' being blown clean, kicking up a massive cloud of dust into a shaft of sunlight. Dramatic, cinematic macro shot."
  },
  {
    title: "The Crisis of Voting",
    img: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2712&auto=format&fit=crop",
    points: [
      "Historically, the Estates-General voted <b>by order</b>: each Estate got exactly one collective vote.",
      "This system fundamentally rigged the process, as the First and Second Estates (Clergy and Nobility) could always simply outvote the Third Estate 2 to 1.",
      "The Third Estate demanded <b>voting by head</b>, where each representative's individual vote counted."
    ],
    narration: "Immediately, a bitter argument erupted over mathematics. Historically, the assembly voted 'by order'—one vote for the Clergy, one for the Nobility, one for the Commoners. This meant the tiny elites could effortlessly outvote the massive population two to one. The furious Third Estate demanded 'voting by head', where every individual representative counted equally.",
    visual: "A highly stylized visual. Three scales. Two scales labeled '1%' and '2%' are heavily weighted down with gold, violently lifting up a massive scale holding '97%' of the people. Intense visual metaphor."
  },
  {
    title: "Doubling the Third",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Jacques_Necker.png/800px-Jacques_Necker.png",
    points: [
      "Yielding to immense public pressure, Necker convinced the King to 'double the Third Estate'.",
      "They were granted 600 deputies, matching the combined 300 of the Clergy and 300 of the Nobility.",
      "However, the King tragically refused to decide <i>how</i> they would vote, leaving the explosive issue unresolved."
    ],
    narration: "Terrified of a public explosion, Necker convinced the King to grant a concession: the Third Estate would have double the representatives, six hundred men. However, the King made a fatal, cowardly mistake. He refused to declare whether the assembly would actually vote 'by head'. He doubled their voice, but kept them gagged.",
    visual: "A massive crowd of six hundred dark Silhouettes standing on one side of a grand hall, glaring angrily at three hundred bright, gilded silhouettes on the other side. A deep, dark chasm separates them. Moody."
  },
  {
    title: "The Pamphlet War",
    img: "https://images.unsplash.com/photo-1605553026362-793db5f8f533?q=80&w=2670&auto=format&fit=crop",
    points: [
      "Between late 1788 and early 1789, censorship effectively collapsed in France.",
      "A tidal wave of thousands of radical political pamphlets flooded Paris and the provinces.",
      "This explosion of unfiltered print media rapidly radicalized public opinion and solidified hostility against aristocratic privilege."
    ],
    narration: "As censorship utterly collapsed, France experienced a massive explosion of underground media. Thousands of radical, fiercely aggressive political pamphlets flooded the streets, coffee houses, and salons. This rapid, uncontrollable flow of information rapidly radicalized the public, transforming vague hunger into highly focused political rage against the aristocracy.",
    visual: "A fast, aggressive montage of a heavy iron printing press rhythmically slamming down, churning out hundreds of papers that fly aggressively toward the camera lens. Fast-paced, dynamic, intense."
  },
  {
    title: "What is the Third Estate?",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Emmanuel_Joseph_Siey%C3%A8s.jpg/800px-Emmanuel_Joseph_Siey%C3%A8s.jpg",
    points: [
      "In January 1789, the clergyman <b>Abbé Sieyès</b> published his explosive pamphlet, 'What is the Third Estate?'",
      "He argued: <i>What is the Third Estate? Everything. What has it been? Nothing. What does it demand? To become something.</i>",
      "The text brilliantly articulated the growing revolutionary belief that the people <i>were</i> the nation."
    ],
    narration: "The most explosive spark came from an unlikely source: a clergyman named Abbé Sieyès. His pamphlet bluntly asked: What is the Third Estate? His answer: Everything. What has it been until now? Nothing. What does it want to be? Something. He brilliantly articulated a terrifying new reality: the commoners didn't just support the nation. They WERE the nation.",
    visual: "A dark, moody close up. A quill violently scratching the words 'EVERYTHING' onto a heavy piece of paper. The ink glows slightly as it sets in. Cinematic, high contrast."
  },
  {
    title: "Cahiers de Doléances",
    img: "https://images.unsplash.com/photo-1544716278-e513176f20b5?q=80&w=2669&auto=format&fit=crop",
    points: [
      "The King ordered all communities to draft *Cahiers de Doléances* (Books of Grievances) to inform the assembly.",
      "Almost universally, they demanded a written constitution, regular meetings of the assembly, and the abolition of aristocratic tax exemptions.",
      "However, initially, they remained deeply and fiercely loyal to the King, blaming his ministers instead."
    ],
    narration: "To prepare for the meeting, the King asked his people to write down their grievances in the Cahiers de Doléances. Across thousands of villages, the demands were shockingly consistent: end tax exemptions, write a constitution, limit absolute power. Yet, remarkably, these books overflowed with desperate love and fierce loyalty for the King himself.",
    visual: "A montage of rough, calloused hands of peasants, the clean hands of merchants, and the gloved hands of nobles all dipping quills into ink and writing furiously in thick leather-bound books. Wide societal scope."
  },
  {
    title: "The Elections",
    img: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=2669&auto=format&fit=crop",
    points: [
      "Elections were held across France in the spring of 1789.",
      "The Third Estate's deputies were almost entirely educated bourgeois men—lawyers, officials, and wealthy merchants.",
      "Not a single peasant or urban worker was elected to represent the 98% of the population."
    ],
    narration: "Elections were held in the hungry spring of seventeen eighty-nine. While the Third Estate represented ninety-eight percent of the population, their elected deputies were exclusively wealthy, highly educated lawyers and merchants. Not a single poor peasant or starving urban worker was actually elected to represent their own class.",
    visual: "A tight shot of a group of well-dressed, stern-looking lawyers and wealthy merchants in dark 18th-century coats adjusting their cravats, preparing to enter a grand hall. In the background, blurry and ignored, peasants watch them leave."
  },
  {
    title: "A Tense Gathering",
    img: "https://upload.wikimedia.org/wikipedia/commons/e/ec/Assemblee_des_notables_1787.jpg",
    points: [
      "The deputies arrived at Versailles in late April 1789.",
      "They were immediately subjected to deeply humiliating court etiquette that reinforced their lower social status.",
      "The Third Estate had to wear plain black cloth, while the nobility marched in cloth of gold and plumed hats."
    ],
    narration: "When the twelve hundred deputies finally arrived at Versailles, the tension was suffocating. The royal court immediately subjected the Third Estate to humiliating, archaic etiquette. While the nobles paraded proudly in glittering gold and massive plumed hats, the commoners were forced by law to wear somber, plain black cloth. The insult was deeply felt.",
    visual: "A stark visual contrast. A sweeping pan starting on a group of nobles dressed in blinding, dazzling, and absurdly colorful silks. The camera pans across to land on a solid wall of men dressed uniformly in grim, serious black coats."
  },
  {
    title: "The Stage is Set",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Estatesgeneral.jpg/800px-Estatesgeneral.jpg",
    points: [
      "On May 5, 1789, the Estates-General officially opened in a grand hall at Versailles.",
      "The King’s opening speech was boring and disappointing, offering no grand vision for reform.",
      "Necker spoke for three hours entirely about numbers, completely ignoring the explosive political crisis of voting."
    ],
    narration: "On May fifth, seventeen eighty-nine, the Estates-General officially opened. Hopes were astronomically high. But when the King spoke, he offered only vague platitudes. Then, Necker bored the assembly for three hours with endless financial equations, completely aggressively ignoring the massive, radioactive elephant in the room: how would they actually vote? Disappointment rapidly mutated into rage.",
    visual: "A massive, incredibly ornate hall. A small figure speaks at a podium. In the vast audience, men in black coats begin shifting uncomfortably, crossing their arms, their faces darkening with anger and disappointment. Cinematic tension."
  }
];

const p4 = [
  {
    title: "The Opening of the Estates-General (May 1789)",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Estatesgeneral.jpg/800px-Estatesgeneral.jpg",
    points: [
      "The Estates-General opened with overwhelming expectation, but quickly devolved into paralyzing gridlock.",
      "The core dispute exploded immediately over <b>credential verification</b>: whether the estates should meet and verify their elected members together or separately.",
      "Meeting separately would permanently lock in the 'voting by order' system, which the Third Estate fiercely rejected."
    ],
    narration: "The moment the Estates-General opened, the entire process paralyzed. The government ordered the three estates to go into separate rooms to verify their credentials. But the Third Estate realized a trap. If they separated now, they would be forced to vote by order later, ensuring their permanent defeat. They flatly refused to leave the main hall.",
    visual: "A massive, chaotic indoor crowd scene. Men in dark coats stand their ground like a solid wall, stubbornly refusing to move, while royal ushers frantically try to direct them to side doors. Tense, defiant."
  },
  {
    title: "The Month of Stalemate",
    img: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2712&auto=format&fit=crop",
    points: [
      "For over five grueling weeks, absolutely nothing happened. The entire government of France froze.",
      "The Third Estate refused to conduct any official political business until the Clergy and Nobility joined them in a single, unified chamber.",
      "As famine raged outside in the streets of Paris, the deputies sat locked in a vicious staring contest."
    ],
    narration: "For five agonizing weeks, the entire government of France froze in a terrifying staring contest. The Third Estate refused to do anything until the elites joined them. While they argued over seating arrangements and protocol in the luxury of Versailles, just twelve miles away in Paris, the bread lines were sparking violent, bloody riots.",
    visual: "A split screen. On the left, men in black coats stubbornly sitting in silent protest inside a luxurious palace hall. On the right, a chaotic, violent mob smashing the windows of a Parisian bakery. Extreme contrast."
  },
  {
    title: "The Breakthrough (June 10)",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Emmanuel_Joseph_Siey%C3%A8s.jpg/800px-Emmanuel_Joseph_Siey%C3%A8s.jpg",
    points: [
      "The stalemate was violently broken by Abbé Sieyès, a radical deputy of the Third Estate.",
      "On June 10, he proposed inviting the other estates to join them one final time.",
      "If they refused, the Third Estate boldly declared it would simply proceed to run the nation without them."
    ],
    narration: "The paralyzing stalemate was finally shattered by Abbé Sieyès. He stepped forward and proposed a deeply radical, terrifying gamble. They would invite the elites to join them one absolutely final time. And if they refused? The Third Estate would simply proceed to verify the credentials alone and seize control of the nation's destiny.",
    visual: "A tight, intense close-up of a man slamming his fist down on a wooden table, looking up with fierce, unblinking determination. The camera subtly pushes in to emphasize the point of no return."
  },
  {
    title: "Declaration of the National Assembly",
    img: "https://upload.wikimedia.org/wikipedia/commons/e/ec/Assemblee_des_notables_1787.jpg",
    points: [
      "On June 17, 1789, the Third Estate made the most revolutionary, illegal move of the era.",
      "By a vote of 490 to 90, they declared themselves the <b>National Assembly</b>.",
      "In a single breathtaking act, they claimed they alone represented the sovereign will of the French people, stripping the King of absolute power."
    ],
    narration: "On June seventeenth, they committed an act of supreme, illegal rebellion. By an overwhelming vote, the commoners aggressively declared themselves the National Assembly. It was a breathtaking, terrifying moment. With a single vote, they stripped the absolute power from the King of France, claiming that sovereignty now belonged exclusively to the people.",
    visual: "A massive crowd of men erupting into wild, chaotic cheering. Papers are thrown into the air enthusiastically. The camera looks up towards a grand chandelier shaking from the deafening noise. Epic, revolutionary atmosphere."
  },
  {
    title: "The Clergy Defects",
    img: "https://images.unsplash.com/photo-1601369324683-af26760a9fde?auto=format&fit=crop&q=80&w=2670",
    points: [
      "The bold declaration terrified the royal court but deeply inspired the lower clergy.",
      "Many parish priests, who shared the extreme poverty and frustrations of the peasants, began to defect.",
      "On June 19, the First Estate dramatically voted by a narrow margin to officially join the newly formed National Assembly."
    ],
    narration: "The sheer boldness of the act sent shockwaves through Versailles. It was terrifying, yet incredibly inspiring. Many parish priests, who lived in grinding poverty alongside the peasants, could no longer ignore their conscience. On June nineteenth, the First Estate narrowly voted to defect, abandoning the nobility, and walking into the hall of the National Assembly.",
    visual: "A somber, dramatic shot. A line of men in simple, dark clerical robes slowly walking across a marble floor, stepping away from heavily jeweled bishops to stand beside the commoners in black. Symbolic lighting."
  },
  {
    title: "The Locked Doors (June 20)",
    img: "https://images.unsplash.com/photo-1549444390-e46de8d128b9?auto=format&fit=crop&q=80&w=2670",
    points: [
      "Enraged by the rebellion, Louis XVI decided to brutally crush the National Assembly.",
      "He ordered the main meeting hall locked and heavily guarded by armed soldiers under the pretext of 'repairs'.",
      "Arriving in the pouring rain, the deputies were stunned to find themselves violently barred from their own chamber."
    ],
    narration: "The King was absolutely furious. Advised by hardcore hardliners, he decided to coldly crush the rebellion. On the morning of June twentieth, the deputies arrived in the pouring rain only to find the massive doors of their hall chained, locked, and heavily guarded by armed royal soldiers. They were violently locked out of their own government.",
    visual: "A dark, moody shot in heavy rain. A line of nervous, heavily armed royal soldiers pointing their bayonets aggressively toward a massive, shocked crowd of drenched deputies. Tense, frightening."
  },
  {
    title: "The Tennis Court Oath",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Le_Serment_du_Jeu_de_paume.jpg/800px-Le_Serment_du_Jeu_de_paume.jpg",
    points: [
      "Refusing to back down, the furious deputies searched desperately for a place to meet.",
      "They stormed into a nearby indoor Royal Tennis Court (Jeu de Paume).",
      "There, they swore a sacred oath <b>never to separate until they had written a constitution for France.</b>"
    ],
    narration: "Instead of fleeing, the enraged deputies marched through the storm. They found the only building large enough to hold them: the King's indoor tennis court. There, they raised their hands in defiance. They swore a sacred, unbreakable oath: they would never, ever separate, no matter what the King did, until they had forced a constitution upon France.",
    visual: "A highly cinematic recreation of the famous painting. Hundreds of men in a massive, totally empty indoor court, reaching their hands forcefully toward a single man standing on a table holding a document. Lightning flashes outside the high windows."
  },
  {
    title: "The Royal Session (June 23)",
    img: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Louis_XVI_of_France_in_1779_by_Antoine-Fran%C3%A7ois_Callet.jpg",
    points: [
      "Three days later, the King summoned all deputies to a 'Royal Session'.",
      "He aggressively declared all actions of the National Assembly entirely illegal and void.",
      "He commanded them to immediately disperse and return to their three separate chambers."
    ],
    narration: "Three days later, the King struck back. He summoned everyone to a deeply intimidating Royal Session. Surrounded by armed troops, Louis the Sixteenth aggressively declared the National Assembly entirely illegal, void, and dead. He gave a sharp, absolute command: immediately disperse, leave this hall, and return to your three separate, isolated chambers.",
    visual: "A low-angle shot of the King looking furious and powerful on his elevated throne, surrounded by intimidating, silent soldiers. He points sharply toward the doors. Highly intense vibe."
  },
  {
    title: "Mirabeau’s Defiance",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Honor%C3%A9_Gabriel_Riqueti_de_Mirabeau.jpg/800px-Honor%C3%A9_Gabriel_Riqueti_de_Mirabeau.jpg",
    points: [
      "When the King left, the nobility and higher clergy obediently followed, but the Third Estate remained seated in total defiance.",
      "A royal official approached, demanding they obey the King's direct order to clear the hall.",
      "Honoré Mirabeau famously roared: <i>'We are here by the will of the people, and we shall only leave at the point of bayonets!'</i>"
    ],
    narration: "The King left. The nobles followed. The National Assembly remained frozen in their seats, totally defiant. When a visibly nervous royal official ordered them to leave, the massive, booming voice of Honoré Mirabeau echoed across the hall. He roared: 'Go tell your master we are here by the will of the people, and we shall only be removed by the point of bayonet!'",
    visual: "A dramatic profile shot of a massive, imposing man (Mirabeau) pointing his finger aggressively at a small, terrified royal official who shrinks backward. Inspiring, powerful historical drama."
  },
  {
    title: "The King Yields",
    img: "https://images.unsplash.com/photo-1541088731326-805c6dce88fb?q=80&w=2670&auto=format&fit=crop",
    points: [
      "Faced with their unbelievable refusal to move, the royal official retreated.",
      "When informed of the massive defiance, a defeated Louis XVI reportedly muttered: 'Oh well, let them stay.'",
      "Four days later, the King formally ordered the remaining nobles and clergy to join the National Assembly, marking his total political defeat."
    ],
    narration: "The terrified official retreated. When told of the unbelievably aggressive defiance, Louis the Sixteenth's absolute willpower completely broke. He reportedly muttered, 'Oh well, let them stay.' Four days later, completely defeated, he officially ordered the remaining nobles to surrender and join the National Assembly. The Revolution had achieved a bloodless victory. But the blood was coming.",
    visual: "A tight shot on Louis XVI crumbling slightly into his chair, looking extremely tired and weak. The shadows in the room seem to grow longer, swallowing the golden majesty of Versailles. Ominous tone."
  }
];

const p5 = [
  {
    title: "Troops Gather Around Paris",
    img: "https://images.unsplash.com/photo-1601222409581-2fc5e7ac42ec?q=80&w=2670&auto=format&fit=crop",
    points: [
      "Despite yielding politically, the King prepared a massive military response.",
      "Throughout early July 1789, roughly 30,000 heavily armed royal troops—many foreign mercenaries—encircled Paris.",
      "Parisians were terrified that the King planned to violently dissolve the Assembly and massacre the screaming, starving mobs."
    ],
    narration: "The political victory was utterly terrifying because the King had a backup plan. In early July, roughly thirty thousand heavily armed royal soldiers—many of them ruthless foreign mercenaries—quietly began encircling Paris. The city descended into extreme, suffocating paranoia. They were absolutely convinced the King was preparing to massacre them all and violently dissolve the National Assembly.",
    visual: "A chilling montage. Endless lines of heavily armed soldiers marching quietly in the dark. The cold glint of bayonets under moonlight. A map of Paris with dark arrows aggressively surrounding it. Tense, scary."
  },
  {
    title: "Dismissal of Jacques Necker (July 11)",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Jacques_Necker.png/800px-Jacques_Necker.png",
    points: [
      "On July 11, under immense pressure from hardcore royalists, the King fired Jacques Necker.",
      "Necker was fiercely beloved by the people as the only man capable of lowering the crushing price of bread.",
      "His sudden dismissal was viewed as the unmistakable signal that the royal military assault on the city was about to begin."
    ],
    narration: "The final spark fell on July eleventh. Pressured by hardcore conservative nobles, the King fired Jacques Necker. Necker was adored by the furious public; he was seen as their last, desperate hope for affordable bread. When the news hit Paris, it was viewed as the unmistakable, final signal. The King's brutal military assault was beginning.",
    visual: "A quick, jarring shot of a letter sealed in wax being aggressively slammed onto a desk. Immediately followed by a massive, violent shockwave spreading aggressively through a dark, hyper-dense crowd in Paris."
  },
  {
    title: "Camille Desmoulins' Call to Arms",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Camille_Desmoulins.jpg/800px-Camille_Desmoulins.jpg",
    points: [
      "On July 12, angry crowds flooded the Palais-Royal seeking direction.",
      "A young, passionate journalist named Camille Desmoulins leaped onto a café table, a pistol in each hand.",
      "He passionately screamed: 'To arms, citizens! The dismissal of Necker is the death knell of the patriots!'"
    ],
    narration: "Total chaos erupted. On July twelfth, massive, panicking crowds flooded the gardens of the Palais-Royal. A young, fiercely passionate journalist named Camille Desmoulins leaped onto a café table. Holding a pistol in each hand, he screamed: 'To arms, citizens! The dismissal of Necker is our death knell! Tonight they will slaughter us! To arms!'",
    visual: "Deep inside a frenzied, smoky Parisian courtyard. A surprisingly wild-eyed young man jumps onto an elegant table, kicking over wine glasses. He raises two heavy pistols aggressively to the sky, screaming. Frantic camera movement."
  },
  {
    title: "The Search for Weapons: Les Invalides",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/H%C3%B4tel_des_Invalides_-_Paris.jpg/800px-H%C3%B4tel_des_Invalides_-_Paris.jpg",
    points: [
      "Knowing they had to defend themselves against the King's army, the furious mob scoured Paris for weapons.",
      "On the morning of July 14, tens of thousands violently stormed Les Invalides, a military hospital and armory.",
      "They successfully looted over 30,000 muskets and several cannons, but crucially, they found almost no gunpowder."
    ],
    narration: "Driven by pure, absolute terror, the mob realized they had to fight. They needed guns. On the fateful morning of July fourteenth, tens of thousands of raging Parisians violently stormed Les Invalides, a massive military armory. They looted over thirty thousand muskets. But they immediately realized a fatal problem. They had thirty thousand guns, but practically zero gunpowder.",
    visual: "A massive wave of angry citizens breaking rapidly through heavy iron gates, dragging out massive crates of wooden rifles. A man holds a rifle up, pulls the trigger aggressively, and nothing happens. He screams in frustration."
  },
  {
    title: "The Bastille: Symbol of Tyranny",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Prise_de_la_Bastille.jpg/800px-Prise_de_la_Bastille.jpg",
    points: [
      "To find the gunpowder to load their muskets, the screaming mob turned entirely to the <b>Bastille</b>.",
      "The Bastille was a massive, terrifying medieval fortress and prison dominating the eastern skyline of Paris.",
      "It housed an immense cache of 250 massive barrels of gunpowder, heavily guarded by royal forces."
    ],
    narration: "They knew exactly where the gunpowder was. Stored inside the deepest vaults of the most terrifying building in Paris: the Bastille. A dark, massive, eight-towered medieval fortress. For centuries, it was the absolute symbol of the King's brutal, dictatorial power. Now, holding two hundred and fifty barrels of gunpowder, it became their absolute, final target.",
    visual: "An extremely wide, intimidating low-angle shot of the Bastille. Massive, impossibly tall dark stone walls dominating the miserable Parisian skyline. The sky is dark, brooding, and terrifyingly heavy."
  },
  {
    title: "The Siege of the Bastille (July 14)",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Prise_de_la_Bastille_%281789%29.jpg/800px-Prise_de_la_Bastille_%281789%29.jpg",
    points: [
      "On the afternoon of July 14, the massive, chaotic crowd violently surrounded the formidable fortress.",
      "The governor of the Bastille, Marquis de Launay, desperately attempted to negotiate to stop a bloodbath.",
      "Misunderstandings and intense paranoia led to shots being aggressively fired, triggering an incredibly bloody, chaotic assault."
    ],
    narration: "By afternoon, a massive sea of armed, totally desperate citizens surrounded the fortress. The terrified governor, de Launay, desperately tried to negotiate. But paranoia ruled. In the chaos, someone fired. Instantly, the negotiation violently collapsed into a brutal, terrifying bloodbath. Cannons roared, and soldiers fired heavily directly into the screaming, surging mob.",
    visual: "Intense, chaotic battle scene. Huge plumes of thick white gunsmoke. Flashes of brutal musket fire from high stone windows cutting aggressively into a terrified but fiercely determined mob below. Cinematic war violence."
  },
  {
    title: "The Fall and its Brutality",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/H_F%C3%B4tel_des_Invalides_-_Paris.jpg/800px-H_F%C3%B4tel_des_Invalides_-_Paris.jpg",
    points: [
      "After hours of incredibly brutal combat and nearly 100 rebel deaths, mutinous royal guards arrived with cannons to assist the crowd.",
      "De Launay brutally surrendered the fortress but was immediately seized upon by the violently enraged mob outside.",
      "He was brutally murdered in the street, his head hacked off, placed on a heavy pike, and paraded aggressively through Paris."
    ],
    narration: "After brutal combat and nearly a hundred deaths, mutinous royal guards arrived with massive heavy cannons to aggressively blow down the main gates. De Launay finally surrendered. But the mob was driven by absolute bloodlust. They dragged him violently into the street, brutally beat him to death, hacked off his head, shoved it onto a massive pike, and paraded it through the screaming city.",
    visual: "A horrific, chaotic, terrifying shot of a massive severed head held high on a bloody wooden pike. It sways aggressively above a terrifyingly frenzied crowd holding flaming torches in the dark streets."
  },
  {
    title: "Is it a Revolt?",
    img: "https://images.unsplash.com/photo-1541088731326-805c6dce88fb?q=80&w=2670&auto=format&fit=crop",
    points: [
      "Late that night at Versailles, the King was brutally awoken by his closest advisor, the Duc de Liancourt.",
      "The King, deeply confused, asked: <i>'Is it a revolt?'</i>",
      "Liancourt famously gave the terrifyingly historic reply: <i>'No, Sire, it is a revolution.'</i>"
    ],
    narration: "Late that night at Versailles, the King slept deeply, unaware his world had shattered. His closest advisor burst violently into his bedchamber to deliver the horrifying news. Startled and intensely confused, Louis asked: 'Is it a revolt?' The advisor looked at the terrified monarch and gave a spine-chilling answer: 'No, Sire. It is a revolution.'",
    visual: "A dark, incredibly intimate bedroom scene. The King sits up in a massive, luxurious bed, his face deeply pale in the candlelight. The advisor stands before him, totally exhausted and terrified. Intense historical drama."
  },
  {
    title: "Creation of the National Guard",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Marquis_de_Lafayette_1.jpg/800px-Marquis_de_Lafayette_1.jpg",
    points: [
      "Fearing massive anarchy and extreme mob violence, the wealthy bourgeoisie in Paris rapidly sought control.",
      "They quickly established a heavily armed city militia known as the <b>National Guard</b> to maintain severe public order.",
      "Command was aggressively handed to the Marquis de Lafayette, a wildly popular hero of the American Revolution."
    ],
    narration: "The fall of the Bastille meant total victory, but also absolute terrifying anarchy. Terrified of the bloodthirsty mob, the wealthy middle class scrambled furiously to regain control. They rapidly created a massive new armed militia: the National Guard. To command it, they chose the ultimate hero of two worlds: the enormously popular Marquis de Lafayette.",
    visual: "A dynamic, heroic low-angle shot of Lafayette atop a massive white horse, drawing an incredibly shiny sword. Behind him, thousands of newly armed citizens attempt to march in disciplined, aggressive formation. Bright, hopeful lighting."
  },
  {
    title: "The Great Fear",
    img: "https://images.unsplash.com/photo-1596720516584-6f913d81b8be?q=80&w=2671&auto=format&fit=crop",
    points: [
      "The violent news from Paris aggressively sparked massive, terrifying rumors across rural French communities.",
      "Peasants believed heavily armed bands of aristocratic mercenaries were marching furiously out to brutally destroy their crops.",
      "In a massive preemptive strike, peasants violently attacked incredibly ancient châteaux, heavily burning feudal records and violently establishing the revolution across the country."
    ],
    narration: "The violent shockwave exploded aggressively outwards into the countryside. A terrifying paranoia known as the Great Fear totally infected the massive peasant population. Convinced heavily armed aristocrats were coming to forcefully slaughter them, millions of peasants struck violently first. They aggressively stormed the ancient castles, burning the deeply hated feudal documents. The revolution was no longer contained to Paris. It had brutally consumed all of France.",
    visual: "An incredible, sweeping helicopter/drone shot over a gorgeous European countryside at night. But dotting the vast dark landscape are dozens of massive, intense fires burning wildly as ancient castles are violently put to the torch."
  }
];

const generateSlide = (id, title, img, points, narration, visual) => {
  const pointsStr = points.map(p => `                  <> ${p} </>,`).join("\n");
  return `
              {
                id: ${id},
                title: ${JSON.stringify(title)},
                imagePlaceholder: ${JSON.stringify(img)},
                points: [
${pointsStr}
                ],
                narrationScript: ${JSON.stringify(narration)},
                visualPrompt: ${JSON.stringify(visual)},
              },`;
};

const buildPeriod = (periodId, periodTitle, objective, slideDataArray) => {
  let code = `
        {
          id: ${periodId},
          title: "${periodTitle}",
          duration: "45 min",
          objective: "${objective}",
          slides: [`;
  
  slideDataArray.forEach((s, idx) => {
    code += generateSlide(idx+1, s.title, s.img, s.points, s.narration, s.visual);
  });
  
  code += `
          ]
        },`;
  return code;
};

let periodsCode = "";
periodsCode += buildPeriod(1, "L1: Absolutism & Society", "Analyze the structure of French society and government in 1774 in depth.", p1);
periodsCode += buildPeriod(2, "L2: Financial Crisis & Reforms", "Examine the catastrophic financial state of the Crown and the Aristocratic Revolt.", p2);
periodsCode += buildPeriod(3, "L3: Estates-General & The Pamphlet War", "Explore the calling of the Estates-General and the explosion of radical thought.", p3);
periodsCode += buildPeriod(4, "L4: National Assembly & Tennis Court Oath", "Trace the political breakdown of the Estates-General into a revolutionary assembly.", p4);
periodsCode += buildPeriod(5, "L5: Storming of the Bastille", "Analyze the eruption of spectacular violence and the collapse of royal military authority.", p5);

const fileContent = `
import React from 'react';

// Common helper for links
export const TLink = ({ children, href, className }: { children: React.ReactNode, href?: string, className?: string }) => (
  <a href={href || "#"} className={className || "font-bold text-[#C44D32] hover:underline"}>
    {children}
  </a>
);

export const franceExpandedData = {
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
          description: "Draw a visual concept map showing the relationship, privileges, and burdens of the Three Estates.",
          link: "https://www.mindmup.com/",
          linkText: "MindMup"
        }
      ],
      periods: [
${periodsCode}
      ]
    }
  ]
};
`;

fs.writeFileSync('src/data/france_expanded.tsx', fileContent);
