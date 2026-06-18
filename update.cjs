const fs = require('fs');
const content = fs.readFileSync('src/pages/Slides.tsx', 'utf-8');

const franceCourseStart = content.indexOf('  france: {');
const germanyCourseStart = content.indexOf('  germany: {');

if (franceCourseStart === -1 || germanyCourseStart === -1) {
  console.error("Could not find delimiters");
  process.exit(1);
}

const replacement = `  france: {
    title: "Paper 1: France 1774–99",
    weeks: [
      {
        weekId: 1,
        title: "Week 1: The Ancien Régime & Crisis (1774-88)",
        periods: [
          {
            id: 1,
            title: "L1: Absolutism & Society",
            duration: "45 min",
            objective: "Analyze the structure of French society and government in 1774.",
            slides: [
              {
                id: 1,
                title: "Absolute Monarchy",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Antoine-Fran%C3%A7ois_Callet_-_Louis_XVI%2C_roi_de_France_et_de_Navarre_%281754-1793%29%2C_rev%C3%AAtu_du_grand_costume_royal_en_1779_-_Google_Art_Project.jpg",
                points: [
                  <>Louis XVI ruled as an <a href="#" className="font-bold underline text-[#C44D32]">absolute monarch</a>, claiming divine right from God.</>,
                  <>Power was centralized at Versailles, yet his authority was heavily checked by <a href="#" className="underline decoration-2 text-[#C44D32] font-semibold">court factions</a> and entrenched privileges.</>,
                  <>The King relied on Intendants in provinces, but <a href="#" className="bg-yellow-200 text-black px-1 font-bold">parlements</a> (regional law courts) frequently blocked royal edicts, demonstrating limits to his power.</>
                ],
                teacherNote: "Emphasize the contradictions: Louis was supposedly absolute, but practically his rule was contested."
              },
              {
                id: 2,
                title: "The Three Estates",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Troisordres.jpg/800px-Troisordres.jpg",
                points: [
                  <><b>First Estate:</b> The Clergy. Owned ~10% of the land, paid no direct taxes, and collected the <a href="#" className="font-bold text-[#C44D32]">tithe</a> from peasants.</>,
                  <><b>Second Estate:</b> The Nobility. Monopolized top government/military jobs and were exempt from the <i>taille</i>.</>,
                  <><b>Third Estate:</b> The remaining 98%. Bourgeoisie, urban workers, and peasantry. Bore the <a href="#" className="underline decoration-2 font-semibold">entire tax burden</a> while remaining politically marginalized.</>
                ]
              }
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
                title: "A Mountain of Debt",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Charles_Alexandre_de_Calonne.jpg/800px-Charles_Alexandre_de_Calonne.jpg",
                points: [
                  <>France's active participation in the <a href="#" className="font-bold underline text-[#C44D32]">American Revolutionary War</a> cost over 1 billion livres.</>,
                  <>By 1788, over <a href="#" className="bg-gray-200 text-black px-1 font-black">50% of state revenue</a> was spent solely on servicing the interest of the national debt.</>,
                  <>The taxation system was incredibly inefficient; much of the collected tax never reached the royal treasury due to <a href="#" className="underline text-[#C44D32]">venality and corruption</a>.</>
                ]
              },
              {
                id: 2,
                title: "The Aristocratic Revolt",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Jacques_Necker_by_Joseph_Duplessis.jpg/800px-Jacques_Necker_by_Joseph_Duplessis.jpg",
                points: [
                  <>Reformist ministers (Turgot, Necker, Calonne, Brienne) attempted sweeping fiscal reforms to tax the privileged estates.</>,
                  <>Their proposals, like the <i>subvention territoriale</i>, were violently rejected by the <a href="#" className="underline font-semibold text-[#1A1A1A]">Assembly of Notables (1787)</a>.</>,
                  <>This elite defiance fatally undermined Louis XVI's authority and forced him to call the <a href="#" className="font-bold">Estates-General</a> for the first time since 1614.</>
                ]
              }
            ]
          },
          {
            id: 3,
            title: "L3: Enlightenment & Social Crisis",
            duration: "45 min",
            objective: "Understand how rural poverty and Enlightenment ideas ignited the revolution.",
            slides: [
              {
                id: 1,
                title: "The Impact of the Enlightenment",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Treading_the_philosophic_circle_%28Voltaire%2C_Rousseau%2C_Franklin%29.jpg/800px-Treading_the_philosophic_circle_%28Voltaire%2C_Rousseau%2C_Franklin%29.jpg",
                points: [
                  <><i>Philosophes</i> like Rousseau and Montesquieu actively challenged <a href="#" className="underline decoration-2 text-[#C44D32]">divine right and church privilege</a>.</>,
                  <>They aggressively promoted concepts of <b>liberty, equality before the law</b>, and the <b>social contract</b> based on reason.</>,
                  <>Circulated in salons and pamphlets, these ideas provided the intellectual framework for the bourgeoisie to demand <a href="#" className="bg-yellow-200 text-black px-1 font-bold">political representation</a>.</>
                ]
              },
              {
                id: 2,
                title: "Economic Despair (1788-89)",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Le_Peuple_sous_l%27Ancien_R%C3%A9gime.jpg/800px-Le_Peuple_sous_l%27Ancien_R%C3%A9gime.jpg",
                points: [
                  <>Disastrous hailstorms and harvests in 1788 led to catastrophic <a href="#" className="font-black text-[#C44D32]">bread shortages</a> across the nation.</>,
                  <>Urban workers spent up to <a href="#" className="bg-gray-200 text-black px-1 font-bold">88% of their wages</a> on bread to survive, breeding immense desperation.</>,
                  <>Widespread rioting and the breakdown of law and order heavily pressured the King to act.</>
                ]
              }
            ]
          }
        ]
      },
      {
        weekId: 2,
        title: "Week 2: The Outbreak of Revolution (1789)",
        periods: [
          {
            id: 1,
            title: "L1: The Estates-General",
            duration: "45 min",
            objective: "Trace the political breakdown of the Estates-General into the National Assembly.",
            slides: [
              {
                id: 1,
                title: "The Cahiers de Doléances",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Couder_Stati_generali.jpg",
                points: [
                  <>Before the meeting, the King requested all estates to draw up lists of grievances (<i>cahiers</i>).</>,
                  <>There was remarkable consensus on needing a <a href="#" className="underline decoration-2 text-[#C44D32]">constitution</a>, frequent meetings, and personal liberties.</>,
                  <>However, the First and Second Estates fiercely defended their <a href="#" className="font-bold">social privileges and tax exemptions</a>, sparking immediate gridlock.</>
                ]
              },
              {
                id: 2,
                title: "The Tennis Court Oath",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Le_Serment_du_Jeu_de_paume.jpg/2560px-Le_Serment_du_Jeu_de_paume.jpg",
                points: [
                  <>Disputes over voting 'by order' vs 'by head' led the Third Estate to boldly declare themselves the <a href="#" className="font-bold text-[#1A1A1A] bg-yellow-200 px-1">National Assembly</a>.</>,
                  <>Locked out of their hall, they famously met on an indoor tennis court, swearing not to disband until France had a <a href="#" className="font-bold text-[#C44D32] underline">written constitution</a>.</>,
                  <>This was an open, revolutionary act of defiance, transferring sovereignty from the King to the Nation.</>
                ]
              }
            ]
          },
          {
            id: 2,
            title: "L2: Popular Insurrection",
            duration: "45 min",
            objective: "Evaluate the significance of popular violence in Paris and the countryside.",
            slides: [
              {
                id: 1,
                title: "Storming of the Bastille",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Prise_de_la_Bastille.jpg/2560px-Prise_de_la_Bastille.jpg",
                points: [
                  <>Louis mobilized 20,000 royal troops around Paris, inciting panic that he planned to crush the new Assembly.</>,
                  <>On July 14, 1789, Parisians stormed the Bastille—a symbol of royal tyranny—primarily to seize <a href="#" className="text-[#C44D32] font-black underline">gunpowder</a> for their militia.</>,
                  <>The brutal murder of its governor signaled that the revolution would be <a href="#" className="underline decoration-2 font-bold text-[#1A1A1A]">violent and uncontrollable</a>.</>
                ]
              },
              {
                id: 2,
                title: "The Great Fear",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Nuit_du_4_ao%C3%BBt_1789_par_Charles_Monnet_%281732-1808%29.jpg/800px-Nuit_du_4_ao%C3%BBt_1789_par_Charles_Monnet_%281732-1808%29.jpg",
                points: [
                  <>Paranoia over aristocratic plots sparked panic and massive rural uprisings across the French countryside.</>,
                  <>Peasants attacked châteaux, deliberately burning feudal records (<i>terriers</i>) that bound them to their lords.</>,
                  <>To restore order, the Assembly rushed through the <a href="#" className="bg-yellow-200 text-black px-1 font-bold">August Decrees</a>, shockingly dismantling the feudal system overnight.</>
                ]
              }
            ]
          },
          {
            id: 3,
            title: "L3: Defining New Rights",
            duration: "45 min",
            objective: "Analyze the foundational documents and early structural changes.",
            slides: [
              {
                id: 1,
                title: "Declaration of the Rights of Man",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg",
                points: [
                  <>Adopted on August 26, 1789; profoundly influenced by the American Declaration and <a href="#" className="font-semibold underline text-[#1A1A1A]">Enlightenment thought</a>.</>,
                  <>Asserted that "men are born and remain free and equal in rights."</>,
                  <>Established core principles of <b>liberty, property, security, and resistance to oppression</b>.</>
                ],
                teacherNote: "Point out that this document exposed a flaw: it gave expectations of equality but the constitution would later divide citizens into 'active' and 'passive'."
              },
              {
                id: 2,
                title: "The October Days",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Women%27s_March_on_Versailles01.jpg/1024px-Women%27s_March_on_Versailles01.jpg",
                points: [
                  <>Fueled by continued bread shortages and the King's refusal to sanction the August Decrees, thousands of market women marched to Versailles.</>,
                  <>The mob violently breached the palace, forcing Louis XVI and his family to move to the <a href="#" className="font-bold text-[#C44D32]">Tuileries Palace</a> in Paris.</>,
                  <>The King was now effectively a hostile <a href="#" className="bg-gray-200 text-black px-1 font-bold">prisoner of the Revolution</a> in his own capital.</>
                ]
              }
            ]
          }
        ]
      },
      {
        weekId: 3,
        title: "Week 3: Constitutional Monarchy (1790-91)",
        periods: [
          {
            id: 1,
            title: "L1: Redefining France",
            duration: "45 min",
            objective: "Analyze the structural reforms of the National Constituent Assembly.",
            slides: [
              {
                id: 1,
                title: "Political and Economic Reforms",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/0/00/Assignat_de_500_livres.jpg",
                points: [
                  <>The Assembly established 83 roughly equal <i>départements</i> to replace the old provincial system, promoting decentralization.</>,
                  <>To solve the debt, Church lands (<i>biens nationaux</i>) were nationalized and sold off, backing a new paper currency called <a href="#" className="font-black underline text-[#C44D32]">assignats</a>.</>,
                  <>Economic liberalization abolished internal tariffs and guilds (Le Chapelier Law), heavily favoring the <a href="#" className="bg-yellow-200 text-black px-1 font-bold">bourgeoisie</a>.</>
                ]
              },
              {
                id: 2,
                title: "Civil Constitution of the Clergy",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Caricature_on_the_Civil_Constitution_of_the_Clergy.jpg/800px-Caricature_on_the_Civil_Constitution_of_the_Clergy.jpg",
                points: [
                  <>Passed in July 1790, it totally reorganized the Catholic Church in France, effectively making priests <a href="#" className="font-bold text-[#C44D32]">state employees</a>.</>,
                  <>Required clergy to swear an oath of loyalty to the constitution. Only about half (the jurors) agreed.</>,
                  <>This profoundly alienated the deeply Catholic peasantry and structurally <a href="#" className="bg-gray-200 text-black px-1 font-bold">fractured the revolutionary consensus</a> forever.</>
                ]
              }
            ]
          },
          {
            id: 2,
            title: "L2: The King's Betrayal",
            duration: "45 min",
            objective: "Understand how the King's actions eroded support for constitutional monarchy.",
            slides: [
              {
                id: 1,
                title: "The Flight to Varennes",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Arrestation_de_Louis_XVI_%C3%A0_Varennes_-_Thomas_Falcon_Marshall.jpg/1024px-Arrestation_de_Louis_XVI_%C3%A0_Varennes_-_Thomas_Falcon_Marshall.jpg",
                points: [
                  <>In June 1791, Louis XVI, unwilling to accept the Civil Constitution, attempted to flee France in disguise to join counter-revolutionary forces.</>,
                  <>Recognized and arrested at Varennes, he destroyed the myth of the <a href="#" className="underline text-[#C44D32] hover:opacity-80 transition-opacity">benevolent monarch</a>.</>,
                  <>He left behind a declaration rejecting the revolution, which terrified moderates and accelerated the rise of <a href="#" className="font-black text-[#1A1A1A]">Republicanism</a>.</>
                ]
              },
              {
                id: 2,
                title: "The Champ de Mars Massacre",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Fusillade_du_Champ_de_Mars.jpg/1024px-Fusillade_du_Champ_de_Mars.jpg",
                points: [
                  <>Following Varennes, radical political clubs (Cordeliers) organized a massive petition demanding the King's removal.</>,
                  <>On July 17, 1791, the National Guard, led by Lafayette, opened fire on the unarmed crowd, killing up to 50 people.</>,
                  <>This violence caused a severe <a href="#" className="bg-yellow-200 text-black px-1 font-bold">split between moderate bourgeois revolutionaries and Parisian radicals</a>.</>
                ]
              }
            ]
          }
        ]
      },
      {
        weekId: 4,
        title: "Week 4: Fall of Monarchy & Republic (1792-93)",
        periods: [
          {
            id: 1,
            title: "L1: War and Radicalization",
            duration: "45 min",
            objective: "Trace how the outbreak of war led to the downfall of the monarchy.",
            slides: [
              {
                id: 1,
                title: "The Outbreak of War",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Bataille_de_Valmy_1792.jpg/1024px-Bataille_de_Valmy_1792.jpg",
                points: [
                  <>In April 1792, France aggressively declared war on Austria, largely driven by the <a href="#" className="font-bold">Brissotins (Girondins)</a> who wanted to spread revolution.</>,
                  <>Initial disastrous defeats caused mass panic and paranoia about internal traitors, especially pointing at the King and <a href="#" className="underline decoration-2 text-[#C44D32]">Marie Antoinette</a>.</>,
                  <>The <b>Brunswick Manifesto</b> overtly threatened Paris with total destruction if the King was harmed, spectacularly inflaming rather than cowing the radical sections.</>
                ]
              },
              {
                id: 2,
                title: "Storming of the Tuileries",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Jean_Duplessis-Bertaux_-_Prise_du_palais_des_Tuileries_-_1793.jpg/1024px-Jean_Duplessis-Bertaux_-_Prise_du_palais_des_Tuileries_-_1793.jpg",
                points: [
                  <>On August 10, 1792, armed sans-culottes and provincial fédérés brutally attacked the royal Tuileries palace.</>,
                  <>Hundreds of Swiss Guards were massacred, and the King sought refuge in the Assembly, marking his <a href="#" className="font-bold text-[#C44D32]">final surrender of authority</a>.</>,
                  <>This <i>journée</i> effectively marked the violent <a href="#" className="bg-yellow-200 text-black px-1 font-bold">downfall of the monarchy</a> and the collapse of the 1791 Constitution.</>
                ]
              }
            ]
          },
          {
            id: 2,
            title: "L2: The Republic and Regicide",
            duration: "45 min",
            objective: "Analyze the birth of the Republic and the trial of Louis XVI.",
            slides: [
              {
                id: 1,
                title: "September Massacres & Convention",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Massacres_de_septembre.jpg/1024px-Massacres_de_septembre.jpg",
                points: [
                  <>Driven by fear of invading Prussians and "traitors" within, sans-culottes slaughtered over 1,200 prisoners in Parisian jails in September 1792.</>,
                  <>The new <b>National Convention</b> met on September 21, immediately abolishing the monarchy and declaring Year I of the <a href="#" className="font-black underline text-[#1A1A1A]">French Republic</a>.</>,
                  <>The Convention was bitterly divided between moderate Girondins and radical Jacobins (the Montagnards).</>
                ]
              },
              {
                id: 2,
                title: "The Trial of Citoyen Capet",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Execution_of_Louis_XVI_%28Georg_Heinrich_Sieveking%29.jpg/1024px-Execution_of_Louis_XVI_%28Georg_Heinrich_Sieveking%29.jpg",
                points: [
                  <>The discovery of the <i>armoire de fer</i> (iron chest) definitively proved Louis's treasonous correspondence with foreign enemies.</>,
                  <>Robespierre and the Jacobins argued: <a href="#" className="italic font-serif text-lg bg-gray-100">"Louis must die so that the country may live."</a></>,
                  <>Louis XVI was executed by guillotine on January 21, 1793, eliminating any chance of compromise and expanding the <a href="#" className="font-bold text-[#C44D32]">War of the First Coalition</a>.</>
                ]
              }
            ]
          }
        ]
      },
      {
        weekId: 5,
        title: "Week 5: The Reign of Terror (1793-94)",
        periods: [
          {
            id: 1,
            title: "L1: Crisis and Control",
            duration: "45 min",
            objective: "Understand how external war and internal revolt led to emergency government.",
            slides: [
              {
                id: 1,
                title: "The Nation in Peril",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Bataille_de_Cholet-Paul-Emile_Boutigny.jpg/1024px-Bataille_de_Cholet-Paul-Emile_Boutigny.jpg",
                points: [
                  <>In early 1793, France faced invasion from a massive European coalition and a catastrophic peasant uprising in the <a href="#" className="font-bold underline text-[#C44D32]">Vendée region</a> against conscription.</>,
                  <>Economic issues triggered riots by the <i>enragés</i> in Paris demanding maximum price caps on bread.</>,
                  <>In June, armed sans-culottes surrounded the Convention, purging the moderate Girondin deputies and leaving <a href="#" className="bg-yellow-200 text-black px-1 font-bold">Jacobins</a> in total control.</>
                ]
              },
              {
                id: 2,
                title: "Institutions of the Terror",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Robespierre.jpg/800px-Robespierre.jpg",
                points: [
                  <><b>Committee of Public Safety (CPS):</b> A 12-man emergency executive dominating the government, led virtually by Maximilien Robespierre.</>,
                  <><b>Revolutionary Tribunal:</b> Special courts to rapidly try huge numbers of political offenders without normal legal protections.</>,
                  <><b>Representatives on Mission:</b> Deputies sent to the provinces with unlimited powers to forcibly crush rebellions (using mass drownings in Nantes and grape-shot in Lyon).</>
                ]
              }
            ]
          },
          {
            id: 2,
            title: "L2: The Machinery of Terror & Fall",
            duration: "45 min",
            objective: "Analyze the ideological justification of terror and its eventual collapse.",
            slides: [
              {
                id: 1,
                title: "The Great Terror",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Guillotine_drawing.jpg/800px-Guillotine_drawing.jpg",
                points: [
                  <>The brutal <i>Law of Suspects</i> (Sept 1793) allowed arrest based on mere suspicion of being an "enemy of liberty."</>,
                  <>The extremity peaked with the <i>Law of 22 Prairial</i> (June 1794), eliminating defense lawyers and mandating only two verdicts: acquittal or <a href="#" className="bg-black text-white px-2 py-0.5 font-black uppercase text-sm">Death</a>.</>,
                  <>Around 16,000 were officially guillotined, though total deaths from the Terror far exceeded 40,000 across France.</>
                ]
              },
              {
                id: 2,
                title: "Thermidorian Reaction",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Valery_Jacobi._Ninth_Thermidor.jpg/1024px-Valery_Jacobi._Ninth_Thermidor.jpg",
                points: [
                  <>Robespierre eliminated rivals on both the left (Hébertists) and the right (Dantonists), terrifying the remaining deputies.</>,
                  <>Fearing for their own lives, the Convention violently overthrew and executed Robespierre on 9 Thermidor (July 1794).</>,
                  <>This <a href="#" className="font-bold text-[#C44D32]">Thermidorian Reaction</a> aggressively dismantled the apparatus of the Terror and crushed the political power of the sans-culottes.</>
                ]
              }
            ]
          }
        ]
      },
      {
        weekId: 6,
        title: "Week 6: Directory & Rise of Napoleon",
        periods: [
          {
            id: 1,
            title: "L1: The Directory Regime",
            duration: "45 min",
            objective: "Evaluate the conservative attempt to stabilize France after the Terror.",
            slides: [
              {
                id: 1,
                title: "Constitution of Year III",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Incroyables_et_Merveilleuses.jpg/800px-Incroyables_et_Merveilleuses.jpg",
                points: [
                  <>Established a two-house legislature to strictly prevent dictatorship: Council of 500 and Council of Ancients.</>,
                  <>Executive power was deliberately weakened and vested in a five-man <b>Directory</b>.</>,
                  <>The franchise was heavily restricted exclusively to propertied men, deeply alienating the poorer classes and reversing democratic gains.</>
                ]
              },
              {
                id: 2,
                title: "Internal Threats",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Babeuf.jpg/800px-Babeuf.jpg",
                points: [
                  <>Threatened from the Left: <a href="#" className="underline">Babeuf's Conspiracy of Equals (1796)</a> sought extreme communistic equality via a secret coup.</>,
                  <>Threatened from the Right: Vendean and Royalist uprisings actively sought to restore the Bourbon monarchy (Vendémiaire uprising).</>,
                  <>The Directory lacked public confidence and consistently relied on electoral fraud and <a href="#" className="bg-yellow-200 text-black px-1 font-bold">military force</a> to illegally maintain power.</>
                ]
              }
            ]
          },
          {
            id: 2,
            title: "L2: The Coup of 18 Brumaire",
            duration: "45 min",
            objective: "Examine how military success paved the way for Napoleon's dictatorship.",
            slides: [
              {
                id: 1,
                title: "The Savior of the Republic",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Jacques-Louis_David_-_The_Emperor_Napoleon_in_His_Study_at_the_Tuileries_-_Google_Art_Project.jpg/800px-Jacques-Louis_David_-_The_Emperor_Napoleon_in_His_Study_at_the_Tuileries_-_Google_Art_Project.jpg",
                points: [
                  <>Napoleon built a meteoric reputation via brilliant, aggressive victories in the <a href="#" className="font-bold text-[#C44D32]">Italian Campaign (1796-97)</a> against Austria.</>,
                  <>The Egyptian Campaign, while ultimately a naval and military disaster, was brilliantly spun via propaganda into a romantic, exotic triumph.</>,
                  <>As the Directory's legitimacy evaporated totally, moderate politicians like Sieyès desperately sought a popular 'sword' to <a href="#" className="underline decoration-2 font-semibold">force structural change</a> and provide order.</>
                ]
              },
              {
                id: 2,
                title: "The End of the Revolution",
                imagePlaceholder: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Bouchot_-_Le_general_Bonaparte_au_Conseil_des_Cinq-Cents.jpg/1024px-Bouchot_-_Le_general_Bonaparte_au_Conseil_des_Cinq-Cents.jpg",
                points: [
                  <>On November 9-10, 1799 (18-19 Brumaire), Napoleon violently intimidated the opposing deputies using his grenadiers.</>,
                  <>The Directory was dissolved, replaced by a three-man <a href="#" className="font-black text-[#1A1A1A]">Consulate</a> with Napoleon holding supreme power as First Consul.</>,
                  <>He famously declared: <a href="#" className="italic font-serif bg-gray-100 px-1">"Citizens, the revolution is established upon the principles which began it: it is ended."</a></>
                ],
                teacherNote: "Debate topic: Did Napoleon save the revolution's principles (equality/property), or officially kill the democratic revolution itself?"
              }
            ]
          }
        ]
      }
    ]
  },`;

const newContent = content.substring(0, franceCourseStart) + replacement + content.substring(germanyCourseStart - 2);

fs.writeFileSync('src/pages/Slides.tsx', newContent);
console.log("Updated Slides.tsx successfully");
