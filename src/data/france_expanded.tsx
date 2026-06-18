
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

        {
          id: 1,
          title: "L1: Absolutism & Society",
          duration: "45 min",
          objective: "Analyze the structure of French society and government in 1774 in depth.",
          slides: [
              {
                id: 1,
                title: "The Ancien Régime: An Overview",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Pierre-Denis_Martin_-_Vue_du_ch%C3%A2teau_de_Versailles_depuis_la_Place_d%27Armes_-_Google_Art_Project.jpg/800px-Pierre-Denis_Martin_-_Vue_du_ch%C3%A2teau_de_Versailles_depuis_la_Place_d%27Armes_-_Google_Art_Project.jpg",
                points: [
                  <> France prior to 1789 was governed by the <b>Ancien Régime</b> (Old Order), characterized by an absolute monarchy and a rigid social hierarchy. </>,
                  <> In this system, birth dictated one's social status, wealth, and legal rights. </>,
                  <> The regime was structurally incapable of reform because its institutions were deeply interdependent. </>,
                ],
                narrationScript: "Welcome to the late 18th century. France is ruled by the Ancien Régime, the Old Order. It is a world where your destiny, wealth, and legal rights are entirely dictated by the bloodline you are born into. This rigid structure, deeply dependent on an absolute monarchy and archaic social hierarchies, was incredibly resistant to change.",
                visualPrompt: "Cinematic zoom out starting from a wax-sealed document to a wide, breathtaking shot of the sprawling palace of Versailles. The sky above is intensely beautiful yet slightly ominous, painted in dramatic sunset hues. 4K, photorealistic, historical accuracy.",
              },
              {
                id: 2,
                title: "Divine Right Monarchy",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Louis_XIV_of_France.jpg/800px-Louis_XIV_of_France.jpg",
                points: [
                  <> The French King theoretically wielded <b>absolute power</b> over the nation. </>,
                  <> They believed in the <i>Divine Right of Kings</i>, an ideology stating that the monarch is appointed by and answers only to God. </>,
                  <> There was no written constitution; the King's word was literally the law. </>,
                ],
                narrationScript: "At the very apex of this structure sat the King. Ruling by the Divine Right, he was considered God's earthly representative. He needed no parliament's approval, no supreme court's ruling. There was no constitution constraining him. His spoken word quite literally manifested as the supreme law of the land.",
                visualPrompt: "Low-angle shot looking up at a towering, ornate golden throne. A solitary silhouette of a king sits upon it, back-lit by dazzling rays of divine-looking sunlight streaming through a massive stained-glass window. Ethereal, awe-inspiring, moody shadows.",
              },
              {
                id: 3,
                title: "King Louis XVI",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Louis16-1775.jpg/800px-Louis16-1775.jpg",
                points: [
                  <> Ascending to the throne in 1774 at the young age of 19, Louis XVI was fundamentally unprepared for leadership. </>,
                  <> He was known to be indecisive, easily swayed by court factions, and preferred his hobbies (like locksmithing) to politics. </>,
                  <> His inability to firmly enforce reforms was a critical factor in the nation's eventual collapse. </>,
                ],
                narrationScript: "In 1774, the crown fell onto the head of the 19-year-old Louis XVI. A man who preferred the precise, quiet geometry of locksmithing over the treacherous, loud halls of politics. Indecisive and easily manipulated by his courtiers, he possessed absolute power but lacked the absolute will required to use it effectively.",
                visualPrompt: "A close up of a young man with powdered hair, visibly sweating and stressed, trying to construct a tiny, complex, metallic lock in a lavish but dark study. The focus is sharp on his hesitant hands. The atmosphere reflects extreme pressure. Cinematic macro photography.",
              },
              {
                id: 4,
                title: "Marie Antoinette",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Marie-Antoinette%2C_1783.jpg/800px-Marie-Antoinette%2C_1783.jpg",
                points: [
                  <> Louis XVI's wife, <b>Marie Antoinette</b>, was an Austrian Archduchess, creating immediate suspicion given the historic Franco-Austrian rivalry. </>,
                  <> She became a focal point for public hatred, earning the nickname <i>Madame Déficit</i> due to her lavish spending on court entertainment and fashion. </>,
                  <> While extravagant, her spending was only a tiny fraction of the national debt, yet she functioned as a highly effective scapegoat. </>,
                ],
                narrationScript: "By his side was Queen Marie Antoinette. Born in Austria—France's historic rival—she was viewed with immediate suspicion. Her extravagant lifestyle and towering, jewel-encrusted hairstyles became the ultimate symbol of royal disconnect. The starving public branded her 'Madame Deficit', transforming her into the perfect scapegoat for a nation going bankrupt.",
                visualPrompt: "A fast-paced, lavish montage. Expensive silk fabrics being cut, dazzling diamond necklaces gleaming under candlelight, and towering, absurdly intricate wigs. The scene abruptly cuts to a cold, dark, empty street outside. High contrast, dramatic juxtaposition.",
              },
              {
                id: 5,
                title: "Life at Versailles",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Chateau_Versailles_Galerie_des_Glaces.jpg/800px-Chateau_Versailles_Galerie_des_Glaces.jpg",
                points: [
                  <> The royal court was based at the magnificent <b>Palace of Versailles</b>, situated 12 miles outside Paris. </>,
                  <> This physical distance mirrored the psychological distance between the King and the harsh realities of his poverty-stricken subjects. </>,
                  <> Versailles housed roughly 10,000 people, functioning as a gilded cage that distracted the nobility with endless social rituals. </>,
                ],
                narrationScript: "The heart of this empire wasn't in the bustling streets of Paris, but at Versailles, a sprawling, opulent palace twelve miles away. This massive complex functioned as a gilded cage. It housed thousands of nobles, deliberately keeping them distracted with endless, obsessive social rituals, isolating the monarchy from the harsh realities of French life.",
                visualPrompt: "A continuous Steadicam shot moving down the sparkling Hall of Mirrors at Versailles. Countless nobles in brightly colored silk garments bow and curtsy in a choreographed, almost mechanical manner. The grand mirrors reflect endless wealth. Dreamlike, surreal, hyper-detailed.",
              },
              {
                id: 6,
                title: "Limits to Absolutism",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/France_anciennes_provinces_1789.jpg/800px-France_anciennes_provinces_1789.jpg",
                points: [
                  <> Despite theoretical absolute power, the King's actual authority was limited by a labyrinth of overlapping jurisdictions and ancient laws. </>,
                  <> <b>Intendants</b>: Royal agents in the provinces who supposedly enforced the King's will but often faced massive local resistance. </>,
                  <> Different regions possessed distinct legal systems, languages, and taxation rules. </>,
                ],
                narrationScript: "However, the absolute power of the monarch was heavily illusory. The reality of France was a chaotic labyrinth of overlapping local jurisdictions, ancient laws, and fiercely guarded regional privileges. Royal agents sent to the provinces constantly found their orders paralyzed by immense local resistance and bureaucratic gridlock.",
                visualPrompt: "A visual metaphor. A massive, towering wall built out of thousands of chaotic, mismatched, ancient law books and rolled-up parchments. The King's tiny wax seal sits at the bottom, struggling to hold the structure together. Moody, stylized lighting.",
              },
              {
                id: 7,
                title: "The Parlements",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Parlement_de_Paris_by_Nicolas_Lancret_c1720.jpg/800px-Parlement_de_Paris_by_Nicolas_Lancret_c1720.jpg",
                points: [
                  <> The most significant check on royal power were the <b>Parlements</b>. These were not democratic parliaments, but high courts of justice. </>,
                  <> The <i>Parlement of Paris</i> was the most powerful, processing royal edicts before they became law. </>,
                  <> If they disapproved of a new law (often taxes that hit noble wealth), they could issue a 'remonstrance', effectively blocking the King's will. </>,
                ],
                narrationScript: "The fiercest barrier to the King's power was the 'Parlement'. Do not mistake this for a democratic body—these were high courts of justice entirely controlled by elite nobles. If the King attempted to pass a law they disliked—especially laws attempting to tax their wealth—they could simply refuse to register it, effectively paralyzing the royal decree.",
                visualPrompt: "A dark, wood-paneled courtroom. Highly distinguished men in heavy red judicial robes sit at a high bench, looking down with stern, unyielding expressions. One of them aggressively stamps 'REJECTED' on a royal decree bearing the King's golden crest. Tight focal length, intense.",
              },
              {
                id: 8,
                title: "The First Estate: The Clergy",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Troisordres.jpg/800px-Troisordres.jpg",
                points: [
                  <> The Catholic Church formed the <b>First Estate</b>, accounting for just 0.5% of the population yet exerting massive societal control. </>,
                  <> They owned approximately 10% of all land in France, extracting immense wealth through rents and agricultural output. </>,
                  <> Crucially, the Church paid <b>no direct taxes</b> to the state, instead offering a 'voluntary' gift (the don gratuit) every five years. </>,
                ],
                narrationScript: "Now, let us examine the rigid social pyramid, starting at the top. The First Estate was the Catholic Church. Comprising merely half a percent of the population, they wielded immense spiritual and financial control over the entire nation. They owned vast swathes of land, yet, astonishingly, they paid absolutely zero direct taxes to the struggling state.",
                visualPrompt: "A wide, sweeping shot over lush, vast farmlands converging onto a colossal, incredibly wealthy gothic cathedral. Gold crosses gleam in the sun. The contrast between the wealthy church estate and the muddy, struggling farms around it is stark. Cinematic drone style.",
              },
              {
                id: 9,
                title: "The Second Estate: The Nobility",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Noblesse.jpg/800px-Noblesse.jpg",
                points: [
                  <> The <b>Second Estate</b> represented about 1.5% of the population but dominated the political and military landscape. </>,
                  <> They monopolized the highest positions in government, the army, and the church administration. </>,
                  <> Like the clergy, nobles were entirely exempt from the <i>taille</i> (the primary land tax) and the <i>corvée</i> (forced labor on roads). </>,
                ],
                narrationScript: "Just below the clergy sat the Second Estate: the Nobility. Though only one point five percent of the population, they fiercely monopolized every high-ranking position in the military and the government. And, just like the church, they fiercely protected their ancient privilege: absolute exemption from the nation's heaviest taxes.",
                visualPrompt: "A portrait style shot of a sneering, arrogant aristocratic military officer covered in golden medals and elaborate military regalia. He is holding a glass of wine, looking directly down at the camera. Harsh, directional lighting, deep shadows.",
              },
              {
                id: 10,
                title: "The Third Estate: The Masses",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Troisieme_etat.jpg/800px-Troisieme_etat.jpg",
                points: [
                  <> The <b>Third Estate</b> was massive and diverse, encompassing 98% of the population: from wealthy bankers to destitute peasants. </>,
                  <> The growing <i>Bourgeoisie</i> (middle class) possessed wealth and education but were bitterly furious at being denied political power. </>,
                  <> The vast majority were poor rural peasants who bore the brutal, crushing weight of all state taxes and feudal dues. </>,
                ],
                narrationScript: "Holding up this immense, gilded structure was the Third Estate. Ninety-eight percent of the nation. It included wealthy merchants furious at their lack of political power, and millions of starving peasants who bore the crushing, brutal weight of the entire nation's taxation structure. It was an explosive pressure cooker, only waiting for a spark.",
                visualPrompt: "A dynamic, heavy, low-angle shot. The visual of a massive stone slab completely crushing a diverse crowd of desperate people—from well-dressed merchants to starving farmers. Above the slab, the boots of clergy and nobles walk comfortably. Graphic, high-contrast historical realism.",
              },
          ]
        },
        {
          id: 2,
          title: "L2: Financial Crisis & Reforms",
          duration: "45 min",
          objective: "Examine the catastrophic financial state of the Crown and the Aristocratic Revolt.",
          slides: [
              {
                id: 1,
                title: "The Underlying Economic Flaws",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Anonymous_-_Prise_de_la_Bastille.jpg/800px-Anonymous_-_Prise_de_la_Bastille.jpg",
                points: [
                  <> France’s taxation system was heavily regressive, meaning it disproportionately burdened the poor rather than the wealthy. </>,
                  <> Key indirect taxes included the <b>Gabelle</b> (a highly resented salt tax) and various internal customs barriers. </>,
                  <> Tax farming (privatized tax collection) led to extreme corruption and inefficiency, depriving the Crown of full revenues. </>,
                ],
                narrationScript: "Beneath the glittering façade of Versailles, the French economy was rotting. The taxation system was brutally regressive. The poorest citizens paid the most, while the wealthiest paid almost nothing. Infamous taxes like the Gabelle, a tax on salt, drove peasants to starvation. Worse, tax collection was privatized; corrupt collectors skimmed off massive profits before the money ever reached the King.",
                visualPrompt: "A grim market scene. A destitute peasant is forced to hand over his last coins for a small sack of salt to a wealthy, well-fed tax collector surrounded by guards. Somber, desaturated colors.",
              },
              {
                id: 2,
                title: "Cost of the American Revolution",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Siege_de_Yorktown_%281781%29_by_Auguste_Couder.jpg/800px-Siege_de_Yorktown_%281781%29_by_Auguste_Couder.jpg",
                points: [
                  <> Driven by a desire for revenge against Great Britain after the Seven Years' War, France heavily bankrolled the American Revolution. </>,
                  <> France provided vital military aid, naval support, and over 1 billion livres to the American colonies. </>,
                  <> This geopolitical victory was a financial catastrophe, pushing France from heavy debt into outright insolvency. </>,
                ],
                narrationScript: "Seeking revenge against the British, France eagerly backed the American Revolution. The French provided fleets, soldiers, and poured over a billion livres into the American colonies. It was a massive geopolitical victory, but a catastrophic financial suicide. The American War pushed France from manageable debt into absolute, terrifying insolvency.",
                visualPrompt: "A split-screen or dual concept shot. On the left, grand battleships firing cannons off the coast of Yorktown. On the right, a massive ledger aggressively plunging into negative red ink. Fast-paced, dramatic.",
              },
              {
                id: 3,
                title: "The Exploding National Debt",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/France-100Livres-1795_a.jpg/800px-France-100Livres-1795_a.jpg",
                points: [
                  <> By 1788, the national debt had skyrocketed out of control. </>,
                  <> Over <b>50%</b> of the state’s revenue went purely towards paying interest on mounting loans. </>,
                  <> Only 25% was spent on the military, 19% on civil administration, and 6% on the flamboyant royal court. </>,
                ],
                narrationScript: "By seventeen eighty-eight, the numbers were apocalyptic. Over half of the entire national income was devoured just to pay the interest on their loans. The extravagant spending of the royal court, while infuriating to the public, was only six percent of the budget. The real monster was the debt, spiraling violently out of control.",
                visualPrompt: "A chaotic, spiraling graph drawn entirely in blood-red ink over old parchment, soaring upwards aggressively until the paper tears and starts burning at the edges. Intense, fast-paced.",
              },
              {
                id: 4,
                title: "Necker’s Compte Rendu (1781)",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Joseph_Duplessis_-_Jacques_Necker.jpg/800px-Joseph_Duplessis_-_Jacques_Necker.jpg",
                points: [
                  <> Jacques Necker, a Swiss Protestant banker appointed as finance minister, sought to boost public confidence. </>,
                  <> He published the <b>Compte Rendu au Roi</b>, ostensibly making royal finances public for the first time. </>,
                  <> Necker falsely claimed a surplus by systematically hiding the massive costs of the American war. </>,
                ],
                narrationScript: "Enter Jacques Necker, a Swiss banker brought in to save the economy. In a radical move, he published the kingdom's finances for the world to see in the Compte Rendu. To boost public confidence, Necker brazenly lied, hiding the massive war debts and falsely claiming a budget surplus. It was a PR masterpiece that set a catastrophic time bomb.",
                visualPrompt: "A highly stylized, shadowy shot of Necker confidently smiling and holding up a ledger that seemingly shines with golden light. Behind his back, however, we see the ledger is literally on fire. Metaphorical, dramatic.",
              },
              {
                id: 5,
                title: "Calonne’s Desperate Plan (1786)",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Calonne_-_Vigee-Lebrun_1784.jpg/800px-Calonne_-_Vigee-Lebrun_1784.jpg",
                points: [
                  <> Charles Alexandre de Calonne uncovered the horrifying truth of the deficit: over 112 million livres. </>,
                  <> He proposed a radical <b>universal land tax</b> that would apply equally to all landowners, including the nobles and clergy. </>,
                  <> Knowing the Parlements would reject it, Calonne persuaded the King to bypass them and summon an Assembly of Notables. </>,
                ],
                narrationScript: "When the truth inevitably emerged, Finance Minister Calonne faced a terrifying reality: an unpayable deficit. Desperate, he proposed the unthinkable: a universal land tax that would finally force the powerful nobles and the church to pay. Knowing the corrupt Parlements would block it, he persuaded the King to bypass them entirely.",
                visualPrompt: "A tense confrontation across an ornate desk. Calonne, looking pale and terrified, slides a document covered in massive numbers towards the King, whose face is hidden in shadow. Highly dramatic lighting.",
              },
              {
                id: 6,
                title: "The Assembly of Notables (1787)",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Assembl%C3%A9e_des_Notables_1787.jpg/800px-Assembl%C3%A9e_des_Notables_1787.jpg",
                points: [
                  <> The King hand-picked 144 elite 'Notables' (princes, prelates, and high nobles) expecting them to rubber-stamp the new tax. </>,
                  <> Instead, the Notables fiercely resisted the loss of their ancient privileges. </>,
                  <> They argued only a national representative body—the Estates-General—had the authority to approve such sweeping new taxes. </>,
                ],
                narrationScript: "The King commanded one hundred and forty-four of the highest nobles and clergy to gather, expecting them to blindly approve his new tax on their wealth. Instead, they vehemently refused. Fiercely protecting their ancient privileges, they told the absolute monarch no, and demanded a national body—the Estates-General—be called.",
                visualPrompt: "A wide, grand hall filled with elite aristocrats in powdered wigs. They are visibly agitated, standing and shouting in protest at a royal minister standing on a podium. A palpable sense of elite rebellion.",
              },
              {
                id: 7,
                title: "The Aristocratic Revolt",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Lit_de_justice_de_Louis_XV.jpg/800px-Lit_de_justice_de_Louis_XV.jpg",
                points: [
                  <> Following the Notables' refusal, the conflict shifted back to the Parlements. </>,
                  <> The Parlement of Paris continuously blocked royal edicts, leading Louis XVI to forcefully exile them to Troyes. </>,
                  <> This heavy-handed royal action sparked localized noble rebellions and civil unrest across provinces. </>,
                ],
                narrationScript: "This resistance spiraled into the Aristocratic Revolt. The highest judges in the land refused to register the King's taxes. When an enraged Louis the sixteenth forcibly exiled them from Paris, it backfired violently. Nobles and commoners alike rioted in the provinces, paralyzing royal authority across the crumbling nation.",
                visualPrompt: "A fast-paced montage. Royal guards forcefully locking the heavy wooden doors of a courthouse. Cut to a furious mob throwing stones at a royal carriage in a cobblestone square. Chaotic, shaky camera.",
              },
              {
                id: 8,
                title: "The Devastation of Nature (1788)",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Claude-Louis_Ch%C3%A2telet_-_Pr%C3%A9servation_de_la_For%C3%AAt_d%27Eu_02.jpg/800px-Claude-Louis_Ch%C3%A2telet_-_Pr%C3%A9servation_de_la_For%C3%AAt_d%27Eu_02.jpg",
                points: [
                  <> As political gridlock dragged on, nature dealt a devastating blow to France. </>,
                  <> In July 1788, a massive <b>hailstorm</b> wiped out crops across the Paris basin. </>,
                  <> This was followed by one of the harshest winters on record, freezing rivers and stopping mills from grinding flour. </>,
                ],
                narrationScript: "While the elites argued over taxes, nature delivered a fatal blow. A catastrophic hailstorm in the summer of 1788 wiped out the crops around Paris. It was immediately followed by a brutally deep winter that froze the rivers, stopping the mills from grinding grain into flour. The bread supply effectively collapsed.",
                visualPrompt: "A bleak, devastating shot of an immense, dark thundercloud roaring across golden wheat fields, followed immediately by heavy, violent impacts of hail destroying the crops. Cold, metallic color grading.",
              },
              {
                id: 9,
                title: "The Bread Crisis",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Marche_des_femmes_sur_Versailles.jpg/800px-Marche_des_femmes_sur_Versailles.jpg",
                points: [
                  <> Bread was the absolute staple of the French diet, especially for the poor. </>,
                  <> Because of the failed harvest, the price of a loaf of bread absolutely skyrocketed. </>,
                  <> By 1789, an urban worker in Paris was spending up to 88% of their daily wage just to buy enough bread to survive. </>,
                ],
                narrationScript: "For the poor of France, bread wasn't just part of a meal—it was their absolute lifeline. As harvests failed, the price of bread exploded. By seventeen eighty-nine, an urban worker was spending up to eighty-eight percent of their daily wage just for a single loaf. Hunger rapidly morphed into terrifying, violent desperation.",
                visualPrompt: "A desperate, hungry hand clutching a small, hard, burnt loaf of bread. In the background out of focus, angry crowds are shouting outside a closed bakery. Very shallow depth of field, emotionally intense.",
              },
              {
                id: 10,
                title: "The King Capitulates",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Couder_States_General.jpg/800px-Couder_States_General.jpg",
                points: [
                  <> Bankrupt and facing massive societal unrest, the government of Lomenie de Brienne collapsed. </>,
                  <> In August 1788, the Crown officially suspended payments, effectively declaring bankruptcy. </>,
                  <> Left with no other option, Louis XVI caved to the demands and called the <b>Estates-General</b> for May 1789. </>,
                ],
                narrationScript: "The pressure cooker finally burst. In August seventeen eighty-eight, the royal treasury was declared officially empty. Facing a violently starving population, a rebellious nobility, and total bankruptcy, the absolute monarch surrendered. Louis the sixteenth formally summoned the Estates-General. He had opened Pandora's box.",
                visualPrompt: "A tight shot on Louis XVI’s face. He looks utterly defeated, pale and trembling slightly. His heavy golden signet ring slowly drops a seal of hot red wax onto a massive, ancient-looking document. Cinematic.",
              },
          ]
        },
        {
          id: 3,
          title: "L3: Estates-General & The Pamphlet War",
          duration: "45 min",
          objective: "Explore the calling of the Estates-General and the explosion of radical thought.",
          slides: [
              {
                id: 1,
                title: "Bankruptcy Declared",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Joseph_Duplessis_-_Jacques_Necker.jpg/800px-Joseph_Duplessis_-_Jacques_Necker.jpg",
                points: [
                  <> In August 1788, the French state officially announced it could no longer meet its financial obligations. </>,
                  <> Brienne resigned, and the highly popular Jacques Necker was hastily recalled to restore public confidence. </>,
                  <> Necker’s primary mandate was to keep the economy afloat just long enough for the Estates-General to convene. </>,
                ],
                narrationScript: "August seventeen eighty-88. The impossible happened. The glorious French state officially declared bankruptcy. Panic swept the nation. To calm the terrifying situation, the King frantically recalled Jacques Necker, the popular former finance minister. His task was impossible: stop the nation from burning down before the Estates-General could meet.",
                visualPrompt: "A fast montage of a massive, heavy iron vault door swinging open to reveal nothing but empty wooden shelves. Suddenly an angry mob's reflection is seen in the polished metal. Dark, high contrast.",
              },
              {
                id: 2,
                title: "What is the Estates-General?",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Couder_States_General.jpg/800px-Couder_States_General.jpg",
                points: [
                  <> The Estates-General was an ancient, feudal assembly comprising representatives from the Three Estates. </>,
                  <> It had not been summoned in 175 years—the last time was in 1614. </>,
                  <> Its sudden revival created immense confusion over entirely forgotten procedures and voting rights. </>,
                ],
                narrationScript: "But what exactly was the Estates-General? It was an ancient, deeply feudal assembly representing the three classes of society. It was so completely obsolete that it hadn't been called in one hundred and seventy-five years. No one actively in government had any idea how it was supposed to properly function.",
                visualPrompt: "A very old, dusty, cobweb-covered book titled 'Estates-General 1614' being blown clean, kicking up a massive cloud of dust into a shaft of sunlight. Dramatic, cinematic macro shot.",
              },
              {
                id: 3,
                title: "The Crisis of Voting",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg/800px-Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg",
                points: [
                  <> Historically, the Estates-General voted <b>by order</b>: each Estate got exactly one collective vote. </>,
                  <> This system fundamentally rigged the process, as the First and Second Estates (Clergy and Nobility) could always simply outvote the Third Estate 2 to 1. </>,
                  <> The Third Estate demanded <b>voting by head</b>, where each representative's individual vote counted. </>,
                ],
                narrationScript: "Immediately, a bitter argument erupted over mathematics. Historically, the assembly voted 'by order'—one vote for the Clergy, one for the Nobility, one for the Commoners. This meant the tiny elites could effortlessly outvote the massive population two to one. The furious Third Estate demanded 'voting by head', where every individual representative counted equally.",
                visualPrompt: "A highly stylized visual. Three scales. Two scales labeled '1%' and '2%' are heavily weighted down with gold, violently lifting up a massive scale holding '97%' of the people. Intense visual metaphor.",
              },
              {
                id: 4,
                title: "Doubling the Third",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Troisordres.jpg/800px-Troisordres.jpg",
                points: [
                  <> Yielding to immense public pressure, Necker convinced the King to 'double the Third Estate'. </>,
                  <> They were granted 600 deputies, matching the combined 300 of the Clergy and 300 of the Nobility. </>,
                  <> However, the King tragically refused to decide <i>how</i> they would vote, leaving the explosive issue unresolved. </>,
                ],
                narrationScript: "Terrified of a public explosion, Necker convinced the King to grant a concession: the Third Estate would have double the representatives, six hundred men. However, the King made a fatal, cowardly mistake. He refused to declare whether the assembly would actually vote 'by head'. He doubled their voice, but kept them gagged.",
                visualPrompt: "A massive crowd of six hundred dark Silhouettes standing on one side of a grand hall, glaring angrily at three hundred bright, gilded silhouettes on the other side. A deep, dark chasm separates them. Moody.",
              },
              {
                id: 5,
                title: "The Pamphlet War",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Qu%27est-ce_que_le_tiers_%C3%A9tat.jpg/800px-Qu%27est-ce_que_le_tiers_%C3%A9tat.jpg",
                points: [
                  <> Between late 1788 and early 1789, censorship effectively collapsed in France. </>,
                  <> A tidal wave of thousands of radical political pamphlets flooded Paris and the provinces. </>,
                  <> This explosion of unfiltered print media rapidly radicalized public opinion and solidified hostility against aristocratic privilege. </>,
                ],
                narrationScript: "As censorship utterly collapsed, France experienced a massive explosion of underground media. Thousands of radical, fiercely aggressive political pamphlets flooded the streets, coffee houses, and salons. This rapid, uncontrollable flow of information rapidly radicalized the public, transforming vague hunger into highly focused political rage against the aristocracy.",
                visualPrompt: "A fast, aggressive montage of a heavy iron printing press rhythmically slamming down, churning out hundreds of papers that fly aggressively toward the camera lens. Fast-paced, dynamic, intense.",
              },
              {
                id: 6,
                title: "What is the Third Estate?",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Qu%27est-ce_que_le_tiers_%C3%A9tat.jpg/800px-Qu%27est-ce_que_le_tiers_%C3%A9tat.jpg",
                points: [
                  <> In January 1789, the clergyman <b>Abbé Sieyès</b> published his explosive pamphlet, 'What is the Third Estate?' </>,
                  <> He argued: <i>What is the Third Estate? Everything. What has it been? Nothing. What does it demand? To become something.</i> </>,
                  <> The text brilliantly articulated the growing revolutionary belief that the people <i>were</i> the nation. </>,
                ],
                narrationScript: "The most explosive spark came from an unlikely source: a clergyman named Abbé Sieyès. His pamphlet bluntly asked: What is the Third Estate? His answer: Everything. What has it been until now? Nothing. What does it want to be? Something. He brilliantly articulated a terrifying new reality: the commoners didn't just support the nation. They WERE the nation.",
                visualPrompt: "A dark, moody close up. A quill violently scratching the words 'EVERYTHING' onto a heavy piece of paper. The ink glows slightly as it sets in. Cinematic, high contrast.",
              },
              {
                id: 7,
                title: "Cahiers de Doléances",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Cahier_de_dol%C3%A9ances.jpg/800px-Cahier_de_dol%C3%A9ances.jpg",
                points: [
                  <> The King ordered all communities to draft *Cahiers de Doléances* (Books of Grievances) to inform the assembly. </>,
                  <> Almost universally, they demanded a written constitution, regular meetings of the assembly, and the abolition of aristocratic tax exemptions. </>,
                  <> However, initially, they remained deeply and fiercely loyal to the King, blaming his ministers instead. </>,
                ],
                narrationScript: "To prepare for the meeting, the King asked his people to write down their grievances in the Cahiers de Doléances. Across thousands of villages, the demands were shockingly consistent: end tax exemptions, write a constitution, limit absolute power. Yet, remarkably, these books overflowed with desperate love and fierce loyalty for the King himself.",
                visualPrompt: "A montage of rough, calloused hands of peasants, the clean hands of merchants, and the gloved hands of nobles all dipping quills into ink and writing furiously in thick leather-bound books. Wide societal scope.",
              },
              {
                id: 8,
                title: "The Elections",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg/800px-Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg",
                points: [
                  <> Elections were held across France in the spring of 1789. </>,
                  <> The Third Estate's deputies were almost entirely educated bourgeois men—lawyers, officials, and wealthy merchants. </>,
                  <> Not a single peasant or urban worker was elected to represent the 98% of the population. </>,
                ],
                narrationScript: "Elections were held in the hungry spring of seventeen eighty-nine. While the Third Estate represented ninety-eight percent of the population, their elected deputies were exclusively wealthy, highly educated lawyers and merchants. Not a single poor peasant or starving urban worker was actually elected to represent their own class.",
                visualPrompt: "A tight shot of a group of well-dressed, stern-looking lawyers and wealthy merchants in dark 18th-century coats adjusting their cravats, preparing to enter a grand hall. In the background, blurry and ignored, peasants watch them leave.",
              },
              {
                id: 9,
                title: "A Tense Gathering",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg/800px-Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg",
                points: [
                  <> The deputies arrived at Versailles in late April 1789. </>,
                  <> They were immediately subjected to deeply humiliating court etiquette that reinforced their lower social status. </>,
                  <> The Third Estate had to wear plain black cloth, while the nobility marched in cloth of gold and plumed hats. </>,
                ],
                narrationScript: "When the twelve hundred deputies finally arrived at Versailles, the tension was suffocating. The royal court immediately subjected the Third Estate to humiliating, archaic etiquette. While the nobles paraded proudly in glittering gold and massive plumed hats, the commoners were forced by law to wear somber, plain black cloth. The insult was deeply felt.",
                visualPrompt: "A stark visual contrast. A sweeping pan starting on a group of nobles dressed in blinding, dazzling, and absurdly colorful silks. The camera pans across to land on a solid wall of men dressed uniformly in grim, serious black coats.",
              },
              {
                id: 10,
                title: "The Stage is Set",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg/800px-Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg",
                points: [
                  <> On May 5, 1789, the Estates-General officially opened in a grand hall at Versailles. </>,
                  <> The King’s opening speech was boring and disappointing, offering no grand vision for reform. </>,
                  <> Necker spoke for three hours entirely about numbers, completely ignoring the explosive political crisis of voting. </>,
                ],
                narrationScript: "On May fifth, seventeen eighty-nine, the Estates-General officially opened. Hopes were astronomically high. But when the King spoke, he offered only vague platitudes. Then, Necker bored the assembly for three hours with endless financial equations, completely aggressively ignoring the massive, radioactive elephant in the room: how would they actually vote? Disappointment rapidly mutated into rage.",
                visualPrompt: "A massive, incredibly ornate hall. A small figure speaks at a podium. In the vast audience, men in black coats begin shifting uncomfortably, crossing their arms, their faces darkening with anger and disappointment. Cinematic tension.",
              },
          ]
        },
        {
          id: 4,
          title: "L4: National Assembly & Tennis Court Oath",
          duration: "45 min",
          objective: "Trace the political breakdown of the Estates-General into a revolutionary assembly.",
          slides: [
              {
                id: 1,
                title: "The Opening of the Estates-General (May 1789)",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg/800px-Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg",
                points: [
                  <> The Estates-General opened with overwhelming expectation, but quickly devolved into paralyzing gridlock. </>,
                  <> The core dispute exploded immediately over <b>credential verification</b>: whether the estates should meet and verify their elected members together or separately. </>,
                  <> Meeting separately would permanently lock in the 'voting by order' system, which the Third Estate fiercely rejected. </>,
                ],
                narrationScript: "The moment the Estates-General opened, the entire process paralyzed. The government ordered the three estates to go into separate rooms to verify their credentials. But the Third Estate realized a trap. If they separated now, they would be forced to vote by order later, ensuring their permanent defeat. They flatly refused to leave the main hall.",
                visualPrompt: "A massive, chaotic indoor crowd scene. Men in dark coats stand their ground like a solid wall, stubbornly refusing to move, while royal ushers frantically try to direct them to side doors. Tense, defiant.",
              },
              {
                id: 2,
                title: "The Month of Stalemate",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Couder_States_General.jpg/800px-Couder_States_General.jpg",
                points: [
                  <> For over five grueling weeks, absolutely nothing happened. The entire government of France froze. </>,
                  <> The Third Estate refused to conduct any official political business until the Clergy and Nobility joined them in a single, unified chamber. </>,
                  <> As famine raged outside in the streets of Paris, the deputies sat locked in a vicious staring contest. </>,
                ],
                narrationScript: "For five agonizing weeks, the entire government of France froze in a terrifying staring contest. The Third Estate refused to do anything until the elites joined them. While they argued over seating arrangements and protocol in the luxury of Versailles, just twelve miles away in Paris, the bread lines were sparking violent, bloody riots.",
                visualPrompt: "A split screen. On the left, men in black coats stubbornly sitting in silent protest inside a luxurious palace hall. On the right, a chaotic, violent mob smashing the windows of a Parisian bakery. Extreme contrast.",
              },
              {
                id: 3,
                title: "The Breakthrough (June 10)",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Abb%C3%A9_Siey%C3%A8s.jpg/800px-Abb%C3%A9_Siey%C3%A8s.jpg",
                points: [
                  <> The stalemate was violently broken by Abbé Sieyès, a radical deputy of the Third Estate. </>,
                  <> On June 10, he proposed inviting the other estates to join them one final time. </>,
                  <> If they refused, the Third Estate boldly declared it would simply proceed to run the nation without them. </>,
                ],
                narrationScript: "The paralyzing stalemate was finally shattered by Abbé Sieyès. He stepped forward and proposed a deeply radical, terrifying gamble. They would invite the elites to join them one absolutely final time. And if they refused? The Third Estate would simply proceed to verify the credentials alone and seize control of the nation's destiny.",
                visualPrompt: "A tight, intense close-up of a man slamming his fist down on a wooden table, looking up with fierce, unblinking determination. The camera subtly pushes in to emphasize the point of no return.",
              },
              {
                id: 4,
                title: "Declaration of the National Assembly",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Le_Serment_du_Jeu_de_paume.jpg/800px-Le_Serment_du_Jeu_de_paume.jpg",
                points: [
                  <> On June 17, 1789, the Third Estate made the most revolutionary, illegal move of the era. </>,
                  <> By a vote of 490 to 90, they declared themselves the <b>National Assembly</b>. </>,
                  <> In a single breathtaking act, they claimed they alone represented the sovereign will of the French people, stripping the King of absolute power. </>,
                ],
                narrationScript: "On June seventeenth, they committed an act of supreme, illegal rebellion. By an overwhelming vote, the commoners aggressively declared themselves the National Assembly. It was a breathtaking, terrifying moment. With a single vote, they stripped the absolute power from the King of France, claiming that sovereignty now belonged exclusively to the people.",
                visualPrompt: "A massive crowd of men erupting into wild, chaotic cheering. Papers are thrown into the air enthusiastically. The camera looks up towards a grand chandelier shaking from the deafening noise. Epic, revolutionary atmosphere.",
              },
              {
                id: 5,
                title: "The Clergy Defects",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Troisordres.jpg/800px-Troisordres.jpg",
                points: [
                  <> The bold declaration terrified the royal court but deeply inspired the lower clergy. </>,
                  <> Many parish priests, who shared the extreme poverty and frustrations of the peasants, began to defect. </>,
                  <> On June 19, the First Estate dramatically voted by a narrow margin to officially join the newly formed National Assembly. </>,
                ],
                narrationScript: "The sheer boldness of the act sent shockwaves through Versailles. It was terrifying, yet incredibly inspiring. Many parish priests, who lived in grinding poverty alongside the peasants, could no longer ignore their conscience. On June nineteenth, the First Estate narrowly voted to defect, abandoning the nobility, and walking into the hall of the National Assembly.",
                visualPrompt: "A somber, dramatic shot. A line of men in simple, dark clerical robes slowly walking across a marble floor, stepping away from heavily jeweled bishops to stand beside the commoners in black. Symbolic lighting.",
              },
              {
                id: 6,
                title: "The Locked Doors (June 20)",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Le_Serment_du_Jeu_de_paume.jpg/800px-Le_Serment_du_Jeu_de_paume.jpg",
                points: [
                  <> Enraged by the rebellion, Louis XVI decided to brutally crush the National Assembly. </>,
                  <> He ordered the main meeting hall locked and heavily guarded by armed soldiers under the pretext of 'repairs'. </>,
                  <> Arriving in the pouring rain, the deputies were stunned to find themselves violently barred from their own chamber. </>,
                ],
                narrationScript: "The King was absolutely furious. Advised by hardcore hardliners, he decided to coldly crush the rebellion. On the morning of June twentieth, the deputies arrived in the pouring rain only to find the massive doors of their hall chained, locked, and heavily guarded by armed royal soldiers. They were violently locked out of their own government.",
                visualPrompt: "A dark, moody shot in heavy rain. A line of nervous, heavily armed royal soldiers pointing their bayonets aggressively toward a massive, shocked crowd of drenched deputies. Tense, frightening.",
              },
              {
                id: 7,
                title: "The Tennis Court Oath",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Le_Serment_du_Jeu_de_paume.jpg/800px-Le_Serment_du_Jeu_de_paume.jpg",
                points: [
                  <> Refusing to back down, the furious deputies searched desperately for a place to meet. </>,
                  <> They stormed into a nearby indoor Royal Tennis Court (Jeu de Paume). </>,
                  <> There, they swore a sacred oath <b>never to separate until they had written a constitution for France.</b> </>,
                ],
                narrationScript: "Instead of fleeing, the enraged deputies marched through the storm. They found the only building large enough to hold them: the King's indoor tennis court. There, they raised their hands in defiance. They swore a sacred, unbreakable oath: they would never, ever separate, no matter what the King did, until they had forced a constitution upon France.",
                visualPrompt: "A highly cinematic recreation of the famous painting. Hundreds of men in a massive, totally empty indoor court, reaching their hands forcefully toward a single man standing on a table holding a document. Lightning flashes outside the high windows.",
              },
              {
                id: 8,
                title: "The Royal Session (June 23)",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Louis16-1775.jpg/800px-Louis16-1775.jpg",
                points: [
                  <> Three days later, the King summoned all deputies to a 'Royal Session'. </>,
                  <> He aggressively declared all actions of the National Assembly entirely illegal and void. </>,
                  <> He commanded them to immediately disperse and return to their three separate chambers. </>,
                ],
                narrationScript: "Three days later, the King struck back. He summoned everyone to a deeply intimidating Royal Session. Surrounded by armed troops, Louis the Sixteenth aggressively declared the National Assembly entirely illegal, void, and dead. He gave a sharp, absolute command: immediately disperse, leave this hall, and return to your three separate, isolated chambers.",
                visualPrompt: "A low-angle shot of the King looking furious and powerful on his elevated throne, surrounded by intimidating, silent soldiers. He points sharply toward the doors. Highly intense vibe.",
              },
              {
                id: 9,
                title: "Mirabeau’s Defiance",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Honor%C3%A9-Gabriel_Riqueti%2C_marquis_de_Mirabeau.jpg/800px-Honor%C3%A9-Gabriel_Riqueti%2C_marquis_de_Mirabeau.jpg",
                points: [
                  <> When the King left, the nobility and higher clergy obediently followed, but the Third Estate remained seated in total defiance. </>,
                  <> A royal official approached, demanding they obey the King's direct order to clear the hall. </>,
                  <> Honoré Mirabeau famously roared: <i>'We are here by the will of the people, and we shall only leave at the point of bayonets!'</i> </>,
                ],
                narrationScript: "The King left. The nobles followed. The National Assembly remained frozen in their seats, totally defiant. When a visibly nervous royal official ordered them to leave, the massive, booming voice of Honoré Mirabeau echoed across the hall. He roared: 'Go tell your master we are here by the will of the people, and we shall only be removed by the point of bayonet!'",
                visualPrompt: "A dramatic profile shot of a massive, imposing man (Mirabeau) pointing his finger aggressively at a small, terrified royal official who shrinks backward. Inspiring, powerful historical drama.",
              },
              {
                id: 10,
                title: "The King Yields",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Louis16-1775.jpg/800px-Louis16-1775.jpg",
                points: [
                  <> Faced with their unbelievable refusal to move, the royal official retreated. </>,
                  <> When informed of the massive defiance, a defeated Louis XVI reportedly muttered: 'Oh well, let them stay.' </>,
                  <> Four days later, the King formally ordered the remaining nobles and clergy to join the National Assembly, marking his total political defeat. </>,
                ],
                narrationScript: "The terrified official retreated. When told of the unbelievably aggressive defiance, Louis the Sixteenth's absolute willpower completely broke. He reportedly muttered, 'Oh well, let them stay.' Four days later, completely defeated, he officially ordered the remaining nobles to surrender and join the National Assembly. The Revolution had achieved a bloodless victory. But the blood was coming.",
                visualPrompt: "A tight shot on Louis XVI crumbling slightly into his chair, looking extremely tired and weak. The shadows in the room seem to grow longer, swallowing the golden majesty of Versailles. Ominous tone.",
              },
          ]
        },
        {
          id: 5,
          title: "L5: Storming of the Bastille",
          duration: "45 min",
          objective: "Analyze the eruption of spectacular violence and the collapse of royal military authority.",
          slides: [
              {
                id: 1,
                title: "Troops Gather Around Paris",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Anonymous_-_Prise_de_la_Bastille.jpg/800px-Anonymous_-_Prise_de_la_Bastille.jpg",
                points: [
                  <> Despite yielding politically, the King prepared a massive military response. </>,
                  <> Throughout early July 1789, roughly 30,000 heavily armed royal troops—many foreign mercenaries—encircled Paris. </>,
                  <> Parisians were terrified that the King planned to violently dissolve the Assembly and massacre the screaming, starving mobs. </>,
                ],
                narrationScript: "The political victory was utterly terrifying because the King had a backup plan. In early July, roughly thirty thousand heavily armed royal soldiers—many of them ruthless foreign mercenaries—quietly began encircling Paris. The city descended into extreme, suffocating paranoia. They were absolutely convinced the King was preparing to massacre them all and violently dissolve the National Assembly.",
                visualPrompt: "A chilling montage. Endless lines of heavily armed soldiers marching quietly in the dark. The cold glint of bayonets under moonlight. A map of Paris with dark arrows aggressively surrounding it. Tense, scary.",
              },
              {
                id: 2,
                title: "Dismissal of Jacques Necker (July 11)",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Joseph_Duplessis_-_Jacques_Necker.jpg/800px-Joseph_Duplessis_-_Jacques_Necker.jpg",
                points: [
                  <> On July 11, under immense pressure from hardcore royalists, the King fired Jacques Necker. </>,
                  <> Necker was fiercely beloved by the people as the only man capable of lowering the crushing price of bread. </>,
                  <> His sudden dismissal was viewed as the unmistakable signal that the royal military assault on the city was about to begin. </>,
                ],
                narrationScript: "The final spark fell on July eleventh. Pressured by hardcore conservative nobles, the King fired Jacques Necker. Necker was adored by the furious public; he was seen as their last, desperate hope for affordable bread. When the news hit Paris, it was viewed as the unmistakable, final signal. The King's brutal military assault was beginning.",
                visualPrompt: "A quick, jarring shot of a letter sealed in wax being aggressively slammed onto a desk. Immediately followed by a massive, violent shockwave spreading aggressively through a dark, hyper-dense crowd in Paris.",
              },
              {
                id: 3,
                title: "Camille Desmoulins' Call to Arms",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Camille_Desmoulins_au_palais_royal.jpg/800px-Camille_Desmoulins_au_palais_royal.jpg",
                points: [
                  <> On July 12, angry crowds flooded the Palais-Royal seeking direction. </>,
                  <> A young, passionate journalist named Camille Desmoulins leaped onto a café table, a pistol in each hand. </>,
                  <> He passionately screamed: 'To arms, citizens! The dismissal of Necker is the death knell of the patriots!' </>,
                ],
                narrationScript: "Total chaos erupted. On July twelfth, massive, panicking crowds flooded the gardens of the Palais-Royal. A young, fiercely passionate journalist named Camille Desmoulins leaped onto a café table. Holding a pistol in each hand, he screamed: 'To arms, citizens! The dismissal of Necker is our death knell! Tonight they will slaughter us! To arms!'",
                visualPrompt: "Deep inside a frenzied, smoky Parisian courtyard. A surprisingly wild-eyed young man jumps onto an elegant table, kicking over wine glasses. He raises two heavy pistols aggressively to the sky, screaming. Frantic camera movement.",
              },
              {
                id: 4,
                title: "The Search for Weapons: Les Invalides",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Le_pillage_des_armes_aux_Invalides_le_14_juillet_1789.jpg/800px-Le_pillage_des_armes_aux_Invalides_le_14_juillet_1789.jpg",
                points: [
                  <> Knowing they had to defend themselves against the King's army, the furious mob scoured Paris for weapons. </>,
                  <> On the morning of July 14, tens of thousands violently stormed Les Invalides, a military hospital and armory. </>,
                  <> They successfully looted over 30,000 muskets and several cannons, but crucially, they found almost no gunpowder. </>,
                ],
                narrationScript: "Driven by pure, absolute terror, the mob realized they had to fight. They needed guns. On the fateful morning of July fourteenth, tens of thousands of raging Parisians violently stormed Les Invalides, a massive military armory. They looted over thirty thousand muskets. But they immediately realized a fatal problem. They had thirty thousand guns, but practically zero gunpowder.",
                visualPrompt: "A massive wave of angry citizens breaking rapidly through heavy iron gates, dragging out massive crates of wooden rifles. A man holds a rifle up, pulls the trigger aggressively, and nothing happens. He screams in frustration.",
              },
              {
                id: 5,
                title: "The Bastille: Symbol of Tyranny",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Anonymous_-_Prise_de_la_Bastille.jpg/800px-Anonymous_-_Prise_de_la_Bastille.jpg",
                points: [
                  <> To find the gunpowder to load their muskets, the screaming mob turned entirely to the <b>Bastille</b>. </>,
                  <> The Bastille was a massive, terrifying medieval fortress and prison dominating the eastern skyline of Paris. </>,
                  <> It housed an immense cache of 250 massive barrels of gunpowder, heavily guarded by royal forces. </>,
                ],
                narrationScript: "They knew exactly where the gunpowder was. Stored inside the deepest vaults of the most terrifying building in Paris: the Bastille. A dark, massive, eight-towered medieval fortress. For centuries, it was the absolute symbol of the King's brutal, dictatorial power. Now, holding two hundred and fifty barrels of gunpowder, it became their absolute, final target.",
                visualPrompt: "An extremely wide, intimidating low-angle shot of the Bastille. Massive, impossibly tall dark stone walls dominating the miserable Parisian skyline. The sky is dark, brooding, and terrifyingly heavy.",
              },
              {
                id: 6,
                title: "The Siege of the Bastille (July 14)",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Prise_de_la_Bastille_clean.jpg/800px-Prise_de_la_Bastille_clean.jpg",
                points: [
                  <> On the afternoon of July 14, the massive, chaotic crowd violently surrounded the formidable fortress. </>,
                  <> The governor of the Bastille, Marquis de Launay, desperately attempted to negotiate to stop a bloodbath. </>,
                  <> Misunderstandings and intense paranoia led to shots being aggressively fired, triggering an incredibly bloody, chaotic assault. </>,
                ],
                narrationScript: "By afternoon, a massive sea of armed, totally desperate citizens surrounded the fortress. The terrified governor, de Launay, desperately tried to negotiate. But paranoia ruled. In the chaos, someone fired. Instantly, the negotiation violently collapsed into a brutal, terrifying bloodbath. Cannons roared, and soldiers fired heavily directly into the screaming, surging mob.",
                visualPrompt: "Intense, chaotic battle scene. Huge plumes of thick white gunsmoke. Flashes of brutal musket fire from high stone windows cutting aggressively into a terrified but fiercely determined mob below. Cinematic war violence.",
              },
              {
                id: 7,
                title: "The Fall and its Brutality",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Anonymous_-_Prise_de_la_Bastille.jpg/800px-Anonymous_-_Prise_de_la_Bastille.jpg",
                points: [
                  <> After hours of incredibly brutal combat and nearly 100 rebel deaths, mutinous royal guards arrived with cannons to assist the crowd. </>,
                  <> De Launay brutally surrendered the fortress but was immediately seized upon by the violently enraged mob outside. </>,
                  <> He was brutally murdered in the street, his head hacked off, placed on a heavy pike, and paraded aggressively through Paris. </>,
                ],
                narrationScript: "After brutal combat and nearly a hundred deaths, mutinous royal guards arrived with massive heavy cannons to aggressively blow down the main gates. De Launay finally surrendered. But the mob was driven by absolute bloodlust. They dragged him violently into the street, brutally beat him to death, hacked off his head, shoved it onto a massive pike, and paraded it through the screaming city.",
                visualPrompt: "A horrific, chaotic, terrifying shot of a massive severed head held high on a bloody wooden pike. It sways aggressively above a terrifyingly frenzied crowd holding flaming torches in the dark streets.",
              },
              {
                id: 8,
                title: "Is it a Revolt?",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Louis16-1775.jpg/800px-Louis16-1775.jpg",
                points: [
                  <> Late that night at Versailles, the King was brutally awoken by his closest advisor, the Duc de Liancourt. </>,
                  <> The King, deeply confused, asked: <i>'Is it a revolt?'</i> </>,
                  <> Liancourt famously gave the terrifyingly historic reply: <i>'No, Sire, it is a revolution.'</i> </>,
                ],
                narrationScript: "Late that night at Versailles, the King slept deeply, unaware his world had shattered. His closest advisor burst violently into his bedchamber to deliver the horrifying news. Startled and intensely confused, Louis asked: 'Is it a revolt?' The advisor looked at the terrified monarch and gave a spine-chilling answer: 'No, Sire. It is a revolution.'",
                visualPrompt: "A dark, incredibly intimate bedroom scene. The King sits up in a massive, luxurious bed, his face deeply pale in the candlelight. The advisor stands before him, totally exhausted and terrified. Intense historical drama.",
              },
              {
                id: 9,
                title: "Creation of the National Guard",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Marquis_de_Lafayette_2.jpg/800px-Marquis_de_Lafayette_2.jpg",
                points: [
                  <> Fearing massive anarchy and extreme mob violence, the wealthy bourgeoisie in Paris rapidly sought control. </>,
                  <> They quickly established a heavily armed city militia known as the <b>National Guard</b> to maintain severe public order. </>,
                  <> Command was aggressively handed to the Marquis de Lafayette, a wildly popular hero of the American Revolution. </>,
                ],
                narrationScript: "The fall of the Bastille meant total victory, but also absolute terrifying anarchy. Terrified of the bloodthirsty mob, the wealthy middle class scrambled furiously to regain control. They rapidly created a massive new armed militia: the National Guard. To command it, they chose the ultimate hero of two worlds: the enormously popular Marquis de Lafayette.",
                visualPrompt: "A dynamic, heroic low-angle shot of Lafayette atop a massive white horse, drawing an incredibly shiny sword. Behind him, thousands of newly armed citizens attempt to march in disciplined, aggressive formation. Bright, hopeful lighting.",
              },
              {
                id: 10,
                title: "The Great Fear",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/La_Grande_Peur_juillet_1789.jpg/800px-La_Grande_Peur_juillet_1789.jpg",
                points: [
                  <> The violent news from Paris aggressively sparked massive, terrifying rumors across rural French communities. </>,
                  <> Peasants believed heavily armed bands of aristocratic mercenaries were marching furiously out to brutally destroy their crops. </>,
                  <> In a massive preemptive strike, peasants violently attacked incredibly ancient châteaux, heavily burning feudal records and violently establishing the revolution across the country. </>,
                ],
                narrationScript: "The violent shockwave exploded aggressively outwards into the countryside. A terrifying paranoia known as the Great Fear totally infected the massive peasant population. Convinced heavily armed aristocrats were coming to forcefully slaughter them, millions of peasants struck violently first. They aggressively stormed the ancient castles, burning the deeply hated feudal documents. The revolution was no longer contained to Paris. It had brutally consumed all of France.",
                visualPrompt: "An incredible, sweeping helicopter/drone shot over a gorgeous European countryside at night. But dotting the vast dark landscape are dozens of massive, intense fires burning wildly as ancient castles are violently put to the torch.",
              },
          ]
        },
      ]
    }
  
  // Injected W2-W6
  , {
  "weekId": 2,
  "title": "Week 2: The Outbreak of Revolution (1789)",
  "assignments": [
    {
      "id": 1,
      "type": "basic",
      "title": "Timeline of 1789 Events",
      "description": "Construct an interactive chronological timeline from the Estates-General meeting to the October Days. For each event, write a 1-sentence description of its immediate political impact.",
      "link": "https://time.graphics/",
      "linkText": "Time.Graphics"
    }
  ],
  "periods": [
    {
      "id": 1,
      "title": "L1: Popular Insurrection",
      "duration": "45 min",
      "objective": "Understand how the masses of Paris and the countryside forcibly intervened in high politics.",
      "slides": [
        {
          "id": 1,
          "title": "The Fall of the Bastille",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Prise_de_la_Bastille_clean.jpg/800px-Prise_de_la_Bastille_clean.jpg",
          "points": [
            "On July 14, 1789, Parisian mobs stormed the Bastille to seize gunpowder.",
            "The commander, Marquis de Launay, surrendered but was subsequently murdered and decapitated.",
            "It symbolized the physical destruction of royal despotism and terrified the King into submission."
          ],
          "narrationScript": "On July fourteenth, the starving, terrified mobs of Paris attacked the Bastille, a towering medieval fortress and prison. They needed gunpowder to defend their city from royal troops. The violent, gruesome fall of this massive symbol of absolute tyranny sent an undeniable shockwave across Europe. The King had definitively lost physical control of his capital.",
          "visualPrompt": "Massive scale cinematic shot of a furious, heavily armed Parisian mob laying siege to a towering, grim stone fortress. Gunsmoke heavily fills the air. Epic, historical violence."
        },
        {
          "id": 2,
          "title": "The Great Fear (La Grande Peur)",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/La_Grande_Peur_juillet_1789.jpg/800px-La_Grande_Peur_juillet_1789.jpg",
          "points": [
            "Paranoia swept the French countryside in the summer of 1789.",
            "Rumors spread that nobles were hiring brigands to destroy peasant crops.",
            "Peasants preemptively armed themselves, violently attacking chateaux to burn feudal registers (terriers)."
          ],
          "narrationScript": "Paranoia is a potent fuel. That summer, a terrifying rumor swept the countryside: the nobles were hiring heavily armed bandits to burn peasant crops. In a preemptive panic known as the Great Fear, millions of peasants armed themselves. They attacked their lords' castles, deliberately hunting down and burning the ancient feudal ledgers that bound them to the land.",
          "visualPrompt": "A chaotic night scene. Hundreds of desperate, angry peasants holding pitchforks and flaming torches surrounding a grand rural chateau. Massive bonfires of old parchment ledgers burn brightly. Hellish orange lighting."
        }
      ]
    },
    {
      "id": 2,
      "title": "L2: Dismantling the Old Order",
      "duration": "45 min",
      "objective": "Analyze the legal abolishment of feudalism and the scripting of human rights.",
      "slides": [
        {
          "id": 1,
          "title": "The August Decrees",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Assembl%C3%A9e_nationale%2C_nuit_du_4_ao%C3%BBt_1789.jpg/800px-Assembl%C3%A9e_nationale%2C_nuit_du_4_ao%C3%BBt_1789.jpg",
          "points": [
            "In an anxious late-night session on August 4th, liberal nobles proposed surrendering their privileges.",
            "In a wave of patriotic fervor, the Assembly legally abolished the entire feudal system.",
            "Venal offices, noble tax exemptions, and church tithes were systematically dismantled."
          ],
          "narrationScript": "Faced with the terrifying anarchic violence of the Great Fear, the Assembly made a massive, desperate gamble. On the night of August fourth, in a bizarre atmosphere of patriotic weeping and hysteria, noble after noble stood up and surrendered their ancient, sacred privileges. In one single, breathtaking night, the entire feudal system of France was legally annihilated.",
          "visualPrompt": "A grand assembly hall illuminated by candlelight. High-ranking nobles dramatically throwing massive aristocratic sashes and jeweled swords onto a bonfire in the center of the room. Euphoric, hysteric atmosphere."
        },
        {
          "id": 2,
          "title": "Declaration of the Rights of Man",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg/800px-Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg",
          "points": [
            "Promulgated on August 26, 1789, it became the ideological foundation of the Revolution.",
            "It stated that 'men are born and remain free and equal in rights'.",
            "It enshrined deeply Enlightenment concepts: liberty, property, security, and resistance to oppression."
          ],
          "narrationScript": "To replace the shattered Old Order, they needed a new ideological foundation. They drafted the Declaration of the Rights of Man and of the Citizen. Inspired by the American Revolution and the Enlightenment, it boldly declared that all men are born free and strictly equal in rights. But it contained a fatal contradiction: it promised absolute equality in a newly capitalist society marked by extreme poverty.",
          "visualPrompt": "A majestic, glowing stone tablet engraved with elegant French text. Rays of divine enlightenment light break through clouds above, striking the stone. A towering, allegorical figure of Liberty stands guard. Epic, symbolic."
        }
      ]
    },
    {
      "id": 3,
      "title": "L3: The October Days",
      "duration": "45 min",
      "objective": "Examine how the women of Paris captured the royal family.",
      "slides": [
        {
          "id": 1,
          "title": "The King's Obstinacy",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Louis16-1775.jpg/800px-Louis16-1775.jpg",
          "points": [
            "Louis XVI refused to sign the August Decrees or the Declaration of Rights.",
            "He summoned the loyal Flanders Regiment to Versailles, sparking massive outrage.",
            "At a royal banquet, officers allegedly trampled the revolutionary tricolor cockade."
          ],
          "narrationScript": "The King, however, stubbornly refused to sign the decrees abolishing feudalism. To protect himself, he summoned crack royal troops to Versailles. Rumors rapidly leaked that at a heavily drunken royal banquet, aristocratic officers had violently stomped on the revolutionary tricolor cockade. In a starving, highly volatile Paris, this insult was the final straw.",
          "visualPrompt": "A dark, highly subjective view from the floor. Heavy aristocratic boots aggressively grinding a red, white, and blue rosette into the dirty cobblestone. Ominous, aggressive lighting."
        },
        {
          "id": 2,
          "title": "The Women's March on Versailles",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Marche_des_femmes_sur_Versailles.jpg/800px-Marche_des_femmes_sur_Versailles.jpg",
          "points": [
            "On October 5th, thousands of working-class women marched 12 miles to Versailles.",
            "They were driven largely by a severe shortage of bread in Parisian markets.",
            "They violently invaded the palace, killing guards and forcing the King to relocate to Paris."
          ],
          "narrationScript": "Pushed to the absolute brink of starvation, thousands of furious Parisian market women armed themselves with pikes and cannons. In a freezing, torrential downpour, they marched twelve miles to Versailles. They violently breached the palace, slaughtering the royal guards. They absolutely forced the King and his family back to Paris. The monarch was now, effectively, a captive of the radical mob.",
          "visualPrompt": "A chaotic, muddy, and freezing rainstorm outside golden palace gates. A terrifyingly determined army of women holding pikes, rusty swords, and soaked torches staring furiously at the royal balcony. High tension."
        }
      ]
    }
  ]
},
  {
  "weekId": 3,
  "title": "Week 3: Constitutional Monarchy (1790-91)",
  "assignments": [],
  "periods": [
    {
      "id": 1,
      "title": "L1: Redefining France",
      "duration": "45 min",
      "objective": "Evaluate the massive legal and economic restructuring of the new nation.",
      "slides": [
        {
          "id": 1,
          "title": "Political and Economic Reforms",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/D%C3%A9partements_et_districts_de_France_en_1790.svg/800px-D%C3%A9partements_et_districts_de_France_en_1790.svg.png",
          "points": [
            "The Assembly aggressively rationalized France, replacing overlapping provinces with 83 equal 'departments'.",
            "They strictly established a uniform taxation and legal system.",
            "The Le Chapelier Law (1791) controversially banned heavily restrictive trade unions and strikes."
          ],
          "narrationScript": "The Assembly wasted no time aggressively redesigning France from absolute scratch. They abolished the chaotic ancient provinces, replacing them with eighty-three perfectly equal administrative departments. They completely eliminated internal tariffs and guilds to create a massive free market. However, fiercely protecting bourgeois capitalism, they also aggressively banned all worker strikes and unions.",
          "visualPrompt": "A massively precise, massive architectural blueprint of France being aggressively redrawn with compasses and rulers by serious men in coats. Everything is highly rational, heavily organized, and clinical."
        },
        {
          "id": 2,
          "title": "Civil Constitution of the Clergy",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Constitution_civile_du_clerg%C3%A9.jpg/800px-Constitution_civile_du_clerg%C3%A9.jpg",
          "points": [
            "To solve the debt, all Catholic Church land was seized and nationalized.",
            "The Church was subordinated to the state; priests became elected, heavily monitored state employees.",
            "Clergy were forced to swear an oath of absolute loyalty to the revolution, splitting the nation."
          ],
          "narrationScript": "In a deeply tragic, catastrophic blunder, the Assembly attacked the powerful Catholic Church. They seized all church land to back their new currency. Worse, they completely subordinated religion to the State, demanding all priests swear a mandatory oath of extreme absolute loyalty to the revolution. Half heavily refused. This brutally alienated millions of devout peasants, creating a massive, bloody counter-revolution.",
          "visualPrompt": "A stark line drawn down the middle of a grand Gothic cathedral. On one side, priests proudly sign a glowing document. On the other side, priests fiercely cross their arms and walk into the heavy darkness. Deep psychological contrast."
        }
      ]
    },
    {
      "id": 2,
      "title": "L2: The King's Betrayal",
      "duration": "45 min",
      "objective": "Analyze the collapse of trust in the King and rising radicalization.",
      "slides": [
        {
          "id": 1,
          "title": "The Flight to Varennes",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Arrest_of_Louis_XVI_and_his_Family%2C_Varennes%2C_1791.jpg/800px-Arrest_of_Louis_XVI_and_his_Family%2C_Varennes%2C_1791.jpg",
          "points": [
            "In June 1791, the violently panicked royal family attempted to secretly flee France in disguise.",
            "They were recognized and humiliatingly arrested at the border town of Varennes.",
            "This disastrous escape completely shattered the illusion of a loyal 'citizen king' and fueled republicanism."
          ],
          "narrationScript": "In the dead of night, King Louis and his family attempted a desperate, highly secret escape in disguise, intending to join counter-revolutionary armies at the border. But they were shockingly recognized and humiliatingly arrested at Varennes. His attempted betrayal absolutely shattered the myth of the benevolent monarch. The public realized with terrifying clarity: their King hated the revolution.",
          "visualPrompt": "A dramatically lit, violently tense scene. A heavy wooden carriage stopped in the muddy darkness. Armed revolutionaries thrust glowing lanterns into the window, illuminating the terrified, disguised face of King Louis XVI."
        },
        {
          "id": 2,
          "title": "The Champ de Mars Massacre",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Fusillade_du_Champ-de-Mars.jpg/800px-Fusillade_du_Champ-de-Mars.jpg",
          "points": [
            "Radical clubs (Cordeliers) aggressively gathered signatures demanding the King's total abdication.",
            "Lafayette's moderate National Guard violently opened fire on the massive, unarmed crowd.",
            "The massacre heavily divided the moderate bourgeoisie from the rapidly radicalizing urban poor (sans-culottes)."
          ],
          "narrationScript": "Following the King's treason, radical political clubs demanded a Republic. When a massive crowd gathered to aggressively petition for the King's removal, the National Guard—commanded by the moderate hero Lafayette—violently opened fire on the unarmed civilians. The Revolution was now heavily cannibalizing itself. The fatal, bloody split between the moderates and the hardcore radicals had violently begun.",
          "visualPrompt": "A terrifyingly chaotic public square. Rows of guards in blue uniforms fire a massive volley of musket smoke into a heavily screaming, unarmed crowd. Thick gunsmoke, blood on the cobblestones. Gritty realism."
        }
      ]
    }
  ]
},
  {
  "weekId": 4,
  "title": "Week 4: Fall of Monarchy & Republic (1792-93)",
  "assignments": [],
  "periods": [
    {
      "id": 1,
      "title": "L1: War and Radicalization",
      "duration": "45 min",
      "objective": "Understand how disastrous foreign war drove the collapse of the monarchy.",
      "slides": [
        {
          "id": 1,
          "title": "The Outbreak of War",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Valmy_Battle_painting.jpg/800px-Valmy_Battle_painting.jpg",
          "points": [
            "In April 1792, France recklessly declared war on Austria, hoping to unify the nation.",
            "Early military disasters fueled extreme paranoia that the King and Queen were secretly aiding the enemy.",
            "The Brunswick Manifesto heavily threatened Paris with total destruction, massively backfiring."
          ],
          "narrationScript": "Seeking to fiercely unify the fractured nation, the Assembly recklessly declared war on Austria. It was a massive military disaster. As foreign armies heavily invaded France, debilitating paranoia consumed Paris. When the hostile allied commander threatened Paris with total annihilation if the King was harmed, it massively backfired. The people realized the King was the enemy's greatest asset.",
          "visualPrompt": "A vast, chaotic battlefield quickly dissolving into a chaotic riot in the streets of Paris. A dark, terrifyingly arrogant Prussian eagle shadow looms over the burning city. Tense, highly symbolic imagery."
        },
        {
          "id": 2,
          "title": "Storming of the Tuileries (Aug 10, 1792)",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Jacques_Bertaux_-_Prise_du_palais_des_Tuileries_-_1793.jpg/800px-Jacques_Bertaux_-_Prise_du_palais_des_Tuileries_-_1793.jpg",
          "points": [
            "Radical sans-culottes heavily assaulted the heavily fortified Tuileries Palace.",
            "Over 600 royal Swiss Guards were brutally massacred in extremely savage close-quarters combat.",
            "The monarchy was officially violently overthrown and the King was arrested."
          ],
          "narrationScript": "On August tenth, pushed to the brink of absolute madness by invasion and treason, heavily armed Parisian mobs violently assaulted the Tuileries Palace. In an incredibly savage, bloody battle, they massacred over six hundred royal Swiss guards. The absolute monarchy of France, standing for centuries, violently collapsed in a single, remarkably bloody morning.",
          "visualPrompt": "A horrific, brutally violent clash on grand white marble staircases. Desperate, highly trained Swiss guards in red uniforms are overwhelmed by an incredibly massive, violently chaotic mob with pikes. High contrast, epic tragedy."
        }
      ]
    },
    {
      "id": 2,
      "title": "L2: The Republic and Regicide",
      "duration": "45 min",
      "objective": "Analyze the birth of the Republic in extreme violence and the execution of the King.",
      "slides": [
        {
          "id": 1,
          "title": "September Massacres & Convention",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Septembre_1792.jpg/800px-Septembre_1792.jpg",
          "points": [
            "Driven by profound fear of massive prison break-outs by traitors, mobs heavily slaughtered 1,200 inmates.",
            "The new National Convention violently abolished the monarchy and declared a Republic (Year I).",
            "The political landscape aggressively polarized between the radical Jacobins (Mountain) and moderate Girondins."
          ],
          "narrationScript": "As terrifying news of foreign military victories reached Paris, the city succumbed to extreme, bloodthirsty paranoia. Fearing counter-revolutionaries in the local prisons would break out, mobs brutally intercepted the jails and slaughtered over a thousand inmates. Amidst this horrifying bloodbath, a new government met and proudly declared France a Republic. Year One was heavily born in blood.",
          "visualPrompt": "A claustrophobic, dark prison courtyard at midnight. Terrifyingly long shadows cast by torches as armed men aggressively drag chained prisoners from their cells. A deeply grim, nightmare atmosphere."
        },
        {
          "id": 2,
          "title": "The Trial of Citoyen Capet",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Execution_of_Louis_XVI.jpg/800px-Execution_of_Louis_XVI.jpg",
          "points": [
            "Louis XVI was put on public trial for high treason against the sovereign nation.",
            "Robespierre furiously argued: 'Louis must die so that the country may live.'",
            "On Jan 21, 1793, the King was publicly executed via the guillotine, totally preventing any turning back."
          ],
          "narrationScript": "The former King was heavily indicted for absolute treason. Robespierre, the rising radical leader, ruthlessly demanded his head, stating: 'Louis must die so that the country may live.' On January twenty-first, seventeen ninety-three, the King's blood flowed under the razor-sharp blade of the guillotine. The revolution had utterly burned its bridges.",
          "visualPrompt": "A chilling, heavily cold winter morning. A massive, towering wooden guillotine sharply stands against a bleak, fiercely gray sky in a massive public square. The severed head is held high to an ocean of violently cheering troops."
        }
      ]
    }
  ]
},
  {
  "weekId": 5,
  "title": "Week 5: The Reign of Terror (1793-94)",
  "assignments": [],
  "periods": [
    {
      "id": 1,
      "title": "L1: Crisis and Control",
      "duration": "45 min",
      "objective": "Evaluate the severe existential threats to the Republic and the authoritarian response.",
      "slides": [
        {
          "id": 1,
          "title": "The Nation in Extreme Peril",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Guerre_de_la_premi%C3%A8re_coalition.jpg/800px-Guerre_de_la_premi%C3%A8re_coalition.jpg",
          "points": [
            "In 1793, the heavily besieged Republic faced a massive coalition of European monarchies.",
            "Internally, the massive Vendée region erupted into a violently bloody royalist counter-revolution.",
            "The moderate Girondins were forcefully purged by armed mobs, handing total absolute power to the Jacobins."
          ],
          "narrationScript": "By seventeen ninety-three, the young Republic was violently tearing apart. European monarchies attacked firmly from the borders, while massive, incredibly bloody royalist rebellions violently erupted internally in the Vendée. Facing absolute annihilation, radical Jacobins forcefully purged their moderate rivals from government, heavily centralizing absolute dictatorial power.",
          "visualPrompt": "A dark, highly intense strategic map of France violently catching fire at its borders. Deep blood-red ink aggressively creeps violently inward toward Paris. A visual metaphor for catastrophic crisis."
        },
        {
          "id": 2,
          "title": "Institutions of the Terror",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Maximilien_de_Robespierre.jpg/800px-Maximilien_de_Robespierre.jpg",
          "points": [
            "The 12-man Committee of Public Safety, heavily dominated by Robespierre, functioned as an emergency dictatorship.",
            "The Revolutionary Tribunal provided heavily expedited, highly rigged trials for 'enemies of the people'.",
            "Agents on mission heavily enforced the Terror in the rebellious provinces with extreme, savage brutality."
          ],
          "narrationScript": "To save the revolution, the Jacobins constructed a terrifying apparatus of absolute, dictatorial control. The twelve-man Committee of Public Safety functioned as an unaccountable emergency dictatorship, heavily dominated by Maximilien Robespierre. Their deadly weapon was the Revolutionary Tribunal, completely bypassing normal justice to rapidly rapidly rapidly execute thousands of perceived traitors.",
          "visualPrompt": "A heavily shadowed, severely claustrophobic committee room. Twelve men in dark coats sit around a remarkably stark wooden table, intensely signing death warrants without looking up. High tension."
        }
      ]
    },
    {
      "id": 2,
      "title": "L2: The Machinery of Terror & Fall",
      "duration": "45 min",
      "objective": "Understand the darkest peak of the Terror and its rapid self-destruction.",
      "slides": [
        {
          "id": 1,
          "title": "The Great Terror (Law of 22 Prairial)",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Guillotine_permanent.jpg/800px-Guillotine_permanent.jpg",
          "points": [
            "The Law of Suspects made mere suspicion or vague 'lack of enthusiasm' a capital offense.",
            "Defendants were heavily denied lawyers and the only two aggressive verdicts were acquittal or death.",
            "Over 40,000 people were violently executed; the vast majority were violently targeted peasants, not nobles."
          ],
          "narrationScript": "The Terror rapidly consumed itself. The aggressive Law of twenty-two Prairial heavily stripped defendants of all legal rights, leaving only two incredibly swift verdicts: innocent, or absolute death. The guillotine’s terrifying rhythm accelerated relentlessly. Fear infiltrated every single home, as mere suspicion or lack of 'patriotic enthusiasm' could easily send you to the executioner.",
          "visualPrompt": "A heavily fast-paced, deeply psychological montage. A rapidly ticking pocket watch heavily interspersed with the sharp, violent, repeated metallic drop of the guillotine blade. Deep bloodred atmosphere."
        },
        {
          "id": 2,
          "title": "Thermidorian Reaction",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Arrestation_de_Robespierre.jpg/800px-Arrestation_de_Robespierre.jpg",
          "points": [
            "Robespierre’s violently unrestrained paranoia eventually threatened the lives of his fellow deputies.",
            "On 9 Thermidor, they aggressively turned on him, arresting and successfully pushing him to the guillotine.",
            "The Thermidorians rapidly demolished the radical machinery of the Terror and crushed the sans-culottes."
          ],
          "narrationScript": "Robespierre’s heavily unrestrained paranoia became his absolute undoing. When he aggressively threatened to aggressively purge his own fellow deputies, they finally violently struck first. On the ninth of Thermidor, he was arrested with a shattered jaw and aggressively dragged to his own guillotine. With his severed head, the radical zealotry of the Terror abruptly, violently collapsed.",
          "visualPrompt": "A chaotic, violently disrupted parliamentary hall. An injured man stands heavily at the podium, heavily surrounded by wildly furious deputies shouting aggressively and aggressively pointing accusingly. The absolute climax of political madness."
        }
      ]
    }
  ]
},
  {
  "weekId": 6,
  "title": "Week 6: Directory & Rise of Napoleon",
  "assignments": [],
  "periods": [
    {
      "id": 1,
      "title": "L1: The Directory Regime",
      "duration": "45 min",
      "objective": "Evaluate the conservative attempt to stabilize France after the Terror.",
      "slides": [
        {
          "id": 1,
          "title": "Constitution of Year III",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/P1050546_Carnavalet_Lesueur_Le_directoire_rwk.JPG/800px-P1050546_Carnavalet_Lesueur_Le_directoire_rwk.JPG",
          "points": [
            "Established a heavily layered two-house legislature directly designed to prevent another dictatorship.",
            "Executive absolute power was heavily vested in a massive, corrupt five-man Directory.",
            "Voting was aggressively restricted exclusively to high-property-owning men, heavily disenfranchising the poor."
          ],
          "narrationScript": "Seeking absolute stability, the new government established the Directory—a highly conservative regime. Terrified of another dictatorship, they heavily fractured power entirely. But this aggressively caused systemic paralysis. Crucially, they aggressively stripped voting rights from exactly the poor workers who had aggressively bled for the revolution.",
          "visualPrompt": "Five heavily wealthy, ostentatiously dressed, highly corrupt politicians sitting around a lavish table violently whispering to each other. The atmosphere is deeply cynical, decadent, and completely disconnected from the streets."
        },
        {
          "id": 2,
          "title": "Internal Threats & Reliance on the Army",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Fran%C3%A7ois-No%C3%ABl_Babeuf.jpg/800px-Fran%C3%A7ois-No%C3%ABl_Babeuf.jpg",
          "points": [
            "Threatened heavily from the Left by Babeuf's communist Conspiracy of Equals (1796).",
            "Threatened heavily from the Right by highly aggressive Royalist uprisings (Vendémiaire).",
            "The Directory increasingly aggressively relied on the military and illegal electoral fraud simply to survive."
          ],
          "narrationScript": "The Directory was constantly besieged from both violent extremes. Babeuf launched a radical communist conspiracy from the left, while Royalists launched violent, bloody uprisings from the right. Lacking any genuine public support, the highly corrupt Directory relied increasingly on the army just to stay rigidly in power.",
          "visualPrompt": "A dark, intense split-composition image. On one side, secretive poor workers operate a hidden printing press. On the other, heavily armed royalists gather in a shadowy forest. In the center, a frayed, desperately dirty French flag."
        }
      ]
    },
    {
      "id": 2,
      "title": "L2: Enter Bonaparte",
      "duration": "45 min",
      "objective": "Trace the ultimate collapse of the Republic into military dictatorship.",
      "slides": [
        {
          "id": 1,
          "title": "The Savior of the Republic",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Jacques-Louis_David_-_Napoleon_Crossing_the_Alps_-_Kunsthistorisches_Museum.jpg/800px-Jacques-Louis_David_-_Napoleon_Crossing_the_Alps_-_Kunsthistorisches_Museum.jpg",
          "points": [
            "Napoleon Bonaparte heavily built an explosive reputation through brilliant victories in Italy and Egypt.",
            "A corrupt regime utterly lacking legitimacy aggressively sought a powerful military 'sword' to maintain order.",
            "Napoleon was widely heavily perceived as the forceful guarantor of the revolution's core achievements."
          ],
          "narrationScript": "As the Republic heavily faltered, a young artillery officer named Napoleon Bonaparte violently built an incredibly massive reputation through consistently brilliant, aggressive military victories. The deeply corrupt politicians realized they aggressively needed a popular 'sword' to violently restore order. They entirely invited him in.",
          "visualPrompt": "A brilliant, overly heroic, heavily idealized painting of a young, extraordinarily intense Napoleon leading heavily heavily armed troops. Massive flags flap violently in the wind. Pure, aggressive cinematic propaganda."
        },
        {
          "id": 2,
          "title": "Coup of 18 Brumaire (1799)",
          "imagePlaceholder": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Bouchot_-_Le_g%C3%A9n%C3%A9ral_Bonaparte_au_Conseil_des_Cinq-Cents.jpg/800px-Bouchot_-_Le_g%C3%A9n%C3%A9ral_Bonaparte_au_Conseil_des_Cinq-Cents.jpg",
          "points": [
            "Napoleon forcefully marched his troops into the heavily panicked assembly, dissolving the Directory by force.",
            "He established the Consulate and violently declared himself First Consul with entirely supreme absolute power.",
            "He famously announced: 'Citizens, the revolution is established upon the principles which began it: it is aggressively ended.'"
          ],
          "narrationScript": "On eighteen Brumaire in seventeen ninety-nine, Napoleon violently heavily marched his troops completely into the assembly. Despite fierce opposition, he heavily dissolved the Directory by sheer force and quickly declared himself First Consul. Securing extreme absolute power, he aggressively announced: The revolution is entirely ended.",
          "visualPrompt": "A chaotic interior scene inside a heavily grand council hall. A young Napoleon, fiercely confident and stern, is surrounded by incredibly tall grenadiers with fixed bayonets. Panicked politicians violently scatter."
        }
      ]
    }
  ]
}
]
};
