const fs = require('fs');

const w2 = {
  weekId: 2,
  title: "Week 2: The Outbreak of Revolution (1789)",
  assignments: [
    {
      id: 1,
      type: "basic",
      title: "Timeline of 1789 Events",
      description: "Construct an interactive chronological timeline from the Estates-General meeting to the October Days. For each event, write a 1-sentence description of its immediate political impact.",
      link: "https://time.graphics/",
      linkText: "Time.Graphics"
    }
  ],
  periods: [
    {
      id: 1,
      title: "L1: Popular Insurrection",
      duration: "45 min",
      objective: "Understand how the masses of Paris and the countryside forcibly intervened in high politics.",
      slides: [
        {
          id: 1,
          title: "The Fall of the Bastille",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Prise_de_la_Bastille_%281789%29.jpg&w=1000",
          points: [
            "On July 14, 1789, Parisian mobs stormed the Bastille to seize gunpowder.",
            "The commander, Marquis de Launay, surrendered but was subsequently murdered and decapitated.",
            "It symbolized the physical destruction of royal despotism and terrified the King into submission."
          ],
          narrationScript: "On July fourteenth, the starving, terrified mobs of Paris attacked the Bastille, a towering medieval fortress and prison. They needed gunpowder to defend their city from royal troops. The violent, gruesome fall of this massive symbol of absolute tyranny sent an undeniable shockwave across Europe. The King had definitively lost physical control of his capital.",
          visualPrompt: "Massive scale cinematic shot of a furious, heavily armed Parisian mob laying siege to a towering, grim stone fortress. Gunsmoke heavily fills the air. Epic, historical violence."
        },
        {
          id: 2,
          title: "The Great Fear (La Grande Peur)",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Incendie_des_barri%C3%A8res_de_Paris_en_1789.jpg&w=1000",
          points: [
            "Paranoia swept the French countryside in the summer of 1789.",
            "Rumors spread that nobles were hiring brigands to destroy peasant crops.",
            "Peasants preemptively armed themselves, violently attacking chateaux to burn feudal registers (terriers)."
          ],
          narrationScript: "Paranoia is a potent fuel. That summer, a terrifying rumor swept the countryside: the nobles were hiring heavily armed bandits to burn peasant crops. In a preemptive panic known as the Great Fear, millions of peasants armed themselves. They attacked their lords' castles, deliberately hunting down and burning the ancient feudal ledgers that bound them to the land.",
          visualPrompt: "A chaotic night scene. Hundreds of desperate, angry peasants holding pitchforks and flaming torches surrounding a grand rural chateau. Massive bonfires of old parchment ledgers burn brightly. Hellish orange lighting."
        }
      ]
    },
    {
      id: 2,
      title: "L2: Dismantling the Old Order",
      duration: "45 min",
      objective: "Analyze the legal abolishment of feudalism and the scripting of human rights.",
      slides: [
        {
          id: 1,
          title: "The August Decrees",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Nuit_du_4_ao%C3%BBt_1789_par_Charles_Monnet_%281732-1808%29.jpg&w=1000",
          points: [
            "In an anxious late-night session on August 4th, liberal nobles proposed surrendering their privileges.",
            "In a wave of patriotic fervor, the Assembly legally abolished the entire feudal system.",
            "Venal offices, noble tax exemptions, and church tithes were systematically dismantled."
          ],
          narrationScript: "Faced with the terrifying anarchic violence of the Great Fear, the Assembly made a massive, desperate gamble. On the night of August fourth, in a bizarre atmosphere of patriotic weeping and hysteria, noble after noble stood up and surrendered their ancient, sacred privileges. In one single, breathtaking night, the entire feudal system of France was legally annihilated.",
          visualPrompt: "A grand assembly hall illuminated by candlelight. High-ranking nobles dramatically throwing massive aristocratic sashes and jeweled swords onto a bonfire in the center of the room. Euphoric, hysteric atmosphere."
        },
        {
          id: 2,
          title: "Declaration of the Rights of Man",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg&w=1000",
          points: [
            "Promulgated on August 26, 1789, it became the ideological foundation of the Revolution.",
            "It stated that 'men are born and remain free and equal in rights'.",
            "It enshrined deeply Enlightenment concepts: liberty, property, security, and resistance to oppression."
          ],
          narrationScript: "To replace the shattered Old Order, they needed a new ideological foundation. They drafted the Declaration of the Rights of Man and of the Citizen. Inspired by the American Revolution and the Enlightenment, it boldly declared that all men are born free and strictly equal in rights. But it contained a fatal contradiction: it promised absolute equality in a newly capitalist society marked by extreme poverty.",
          visualPrompt: "A majestic, glowing stone tablet engraved with elegant French text. Rays of divine enlightenment light break through clouds above, striking the stone. A towering, allegorical figure of Liberty stands guard. Epic, symbolic."
        }
      ]
    },
    {
      id: 3,
      title: "L3: The October Days",
      duration: "45 min",
      objective: "Examine how the women of Paris captured the royal family.",
      slides: [
        {
          id: 1,
          title: "The King's Obstinacy",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Banquet_des_gardes_du_corps.jpg&w=1000",
          points: [
            "Louis XVI refused to sign the August Decrees or the Declaration of Rights.",
            "He summoned the loyal Flanders Regiment to Versailles, sparking massive outrage.",
            "At a royal banquet, officers allegedly trampled the revolutionary tricolor cockade."
          ],
          narrationScript: "The King, however, stubbornly refused to sign the decrees abolishing feudalism. To protect himself, he summoned crack royal troops to Versailles. Rumors rapidly leaked that at a heavily drunken royal banquet, aristocratic officers had violently stomped on the revolutionary tricolor cockade. In a starving, highly volatile Paris, this insult was the final straw.",
          visualPrompt: "A dark, highly subjective view from the floor. Heavy aristocratic boots aggressively grinding a red, white, and blue rosette into the dirty cobblestone. Ominous, aggressive lighting."
        },
        {
          id: 2,
          title: "The Women's March on Versailles",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Women%27s_March_on_Versailles01.jpg&w=1000",
          points: [
            "On October 5th, thousands of working-class women marched 12 miles to Versailles.",
            "They were driven largely by a severe shortage of bread in Parisian markets.",
            "They violently invaded the palace, killing guards and forcing the King to relocate to Paris."
          ],
          narrationScript: "Pushed to the absolute brink of starvation, thousands of furious Parisian market women armed themselves with pikes and cannons. In a freezing, torrential downpour, they marched twelve miles to Versailles. They violently breached the palace, slaughtering the royal guards. They absolutely forced the King and his family back to Paris. The monarch was now, effectively, a captive of the radical mob.",
          visualPrompt: "A chaotic, muddy, and freezing rainstorm outside golden palace gates. A terrifyingly determined army of women holding pikes, rusty swords, and soaked torches staring furiously at the royal balcony. High tension."
        }
      ]
    }
  ]
};

const w3 = {
  weekId: 3,
  title: "Week 3: Constitutional Monarchy (1790-91)",
  assignments: [],
  periods: [
    {
      id: 1,
      title: "L1: Redefining France",
      duration: "45 min",
      objective: "Evaluate the massive legal and economic restructuring of the new nation.",
      slides: [
        {
          id: 1,
          title: "Political and Economic Reforms",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Assignat_de_50_livres.jpg&w=1000",
          points: [
            "The Assembly aggressively rationalized France, replacing overlapping provinces with 83 equal 'departments'.",
            "They strictly established a uniform taxation and legal system.",
            "The Le Chapelier Law (1791) controversially banned heavily restrictive trade unions and strikes."
          ],
          narrationScript: "The Assembly wasted no time aggressively redesigning France from absolute scratch. They abolished the chaotic ancient provinces, replacing them with eighty-three perfectly equal administrative departments. They completely eliminated internal tariffs and guilds to create a massive free market. However, fiercely protecting bourgeois capitalism, they also aggressively banned all worker strikes and unions.",
          visualPrompt: "A massively precise, massive architectural blueprint of France being aggressively redrawn with compasses and rulers by serious men in coats. Everything is highly rational, heavily organized, and clinical."
        },
        {
          id: 2,
          title: "Civil Constitution of the Clergy",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Caricature_on_the_Civil_Constitution_of_the_Clergy.jpg&w=1000",
          points: [
            "To solve the debt, all Catholic Church land was seized and nationalized.",
            "The Church was subordinated to the state; priests became elected, heavily monitored state employees.",
            "Clergy were forced to swear an oath of absolute loyalty to the revolution, splitting the nation."
          ],
          narrationScript: "In a deeply tragic, catastrophic blunder, the Assembly attacked the powerful Catholic Church. They seized all church land to back their new currency. Worse, they completely subordinated religion to the State, demanding all priests swear a mandatory oath of extreme absolute loyalty to the revolution. Half heavily refused. This brutally alienated millions of devout peasants, creating a massive, bloody counter-revolution.",
          visualPrompt: "A stark line drawn down the middle of a grand Gothic cathedral. On one side, priests proudly sign a glowing document. On the other side, priests fiercely cross their arms and walk into the heavy darkness. Deep psychological contrast."
        }
      ]
    },
    {
      id: 2,
      title: "L2: The King's Betrayal",
      duration: "45 min",
      objective: "Analyze the collapse of trust in the King and rising radicalization.",
      slides: [
        {
          id: 1,
          title: "The Flight to Varennes",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Arrestation_de_Louis_XVI_%C3%A0_Varennes_-_Thomas_Falcon_Marshall.jpg&w=1000",
          points: [
            "In June 1791, the violently panicked royal family attempted to secretly flee France in disguise.",
            "They were recognized and humiliatingly arrested at the border town of Varennes.",
            "This disastrous escape completely shattered the illusion of a loyal 'citizen king' and fueled republicanism."
          ],
          narrationScript: "In the dead of night, King Louis and his family attempted a desperate, highly secret escape in disguise, intending to join counter-revolutionary armies at the border. But they were shockingly recognized and humiliatingly arrested at Varennes. His attempted betrayal absolutely shattered the myth of the benevolent monarch. The public realized with terrifying clarity: their King hated the revolution.",
          visualPrompt: "A dramatically lit, violently tense scene. A heavy wooden carriage stopped in the muddy darkness. Armed revolutionaries thrust glowing lanterns into the window, illuminating the terrified, disguised face of King Louis XVI."
        },
        {
          id: 2,
          title: "The Champ de Mars Massacre",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Fusillade_du_Champ_de_Mars.jpg&w=1000",
          points: [
            "Radical clubs (Cordeliers) aggressively gathered signatures demanding the King's total abdication.",
            "Lafayette's moderate National Guard violently opened fire on the massive, unarmed crowd.",
            "The massacre heavily divided the moderate bourgeoisie from the rapidly radicalizing urban poor (sans-culottes)."
          ],
          narrationScript: "Following the King's treason, radical political clubs demanded a Republic. When a massive crowd gathered to aggressively petition for the King's removal, the National Guard—commanded by the moderate hero Lafayette—violently opened fire on the unarmed civilians. The Revolution was now heavily cannibalizing itself. The fatal, bloody split between the moderates and the hardcore radicals had violently begun.",
          visualPrompt: "A terrifyingly chaotic public square. Rows of guards in blue uniforms fire a massive volley of musket smoke into a heavily screaming, unarmed crowd. Thick gunsmoke, blood on the cobblestones. Gritty realism."
        }
      ]
    }
  ]
};

const w4 = {
  weekId: 4,
  title: "Week 4: Fall of Monarchy & Republic (1792-93)",
  assignments: [],
  periods: [
    {
      id: 1,
      title: "L1: War and Radicalization",
      duration: "45 min",
      objective: "Understand how disastrous foreign war drove the collapse of the monarchy.",
      slides: [
        {
          id: 1,
          title: "The Outbreak of War",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Bataille_de_Valmy_1792.jpg&w=1000",
          points: [
            "In April 1792, France recklessly declared war on Austria, hoping to unify the nation.",
            "Early military disasters fueled extreme paranoia that the King and Queen were secretly aiding the enemy.",
            "The Brunswick Manifesto heavily threatened Paris with total destruction, massively backfiring."
          ],
          narrationScript: "Seeking to fiercely unify the fractured nation, the Assembly recklessly declared war on Austria. It was a massive military disaster. As foreign armies heavily invaded France, debilitating paranoia consumed Paris. When the hostile allied commander threatened Paris with total annihilation if the King was harmed, it massively backfired. The people realized the King was the enemy's greatest asset.",
          visualPrompt: "A vast, chaotic battlefield quickly dissolving into a chaotic riot in the streets of Paris. A dark, terrifyingly arrogant Prussian eagle shadow looms over the burning city. Tense, highly symbolic imagery."
        },
        {
          id: 2,
          title: "Storming of the Tuileries (Aug 10, 1792)",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Jean_Duplessis-Bertaux_-_Prise_du_palais_des_Tuileries_-_1793.jpg&w=1000",
          points: [
            "Radical sans-culottes heavily assaulted the heavily fortified Tuileries Palace.",
            "Over 600 royal Swiss Guards were brutally massacred in extremely savage close-quarters combat.",
            "The monarchy was officially violently overthrown and the King was arrested."
          ],
          narrationScript: "On August tenth, pushed to the brink of absolute madness by invasion and treason, heavily armed Parisian mobs violently assaulted the Tuileries Palace. In an incredibly savage, bloody battle, they massacred over six hundred royal Swiss guards. The absolute monarchy of France, standing for centuries, violently collapsed in a single, remarkably bloody morning.",
          visualPrompt: "A horrific, brutally violent clash on grand white marble staircases. Desperate, highly trained Swiss guards in red uniforms are overwhelmed by an incredibly massive, violently chaotic mob with pikes. High contrast, epic tragedy."
        }
      ]
    },
    {
      id: 2,
      title: "L2: The Republic and Regicide",
      duration: "45 min",
      objective: "Analyze the birth of the Republic in extreme violence and the execution of the King.",
      slides: [
        {
          id: 1,
          title: "September Massacres & Convention",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Massacres_de_septembre.jpg&w=1000",
          points: [
            "Driven by profound fear of massive prison break-outs by traitors, mobs heavily slaughtered 1,200 inmates.",
            "The new National Convention violently abolished the monarchy and declared a Republic (Year I).",
            "The political landscape aggressively polarized between the radical Jacobins (Mountain) and moderate Girondins."
          ],
          narrationScript: "As terrifying news of foreign military victories reached Paris, the city succumbed to extreme, bloodthirsty paranoia. Fearing counter-revolutionaries in the local prisons would break out, mobs brutally intercepted the jails and slaughtered over a thousand inmates. Amidst this horrifying bloodbath, a new government met and proudly declared France a Republic. Year One was heavily born in blood.",
          visualPrompt: "A claustrophobic, dark prison courtyard at midnight. Terrifyingly long shadows cast by torches as armed men aggressively drag chained prisoners from their cells. A deeply grim, nightmare atmosphere."
        },
        {
          id: 2,
          title: "The Trial of Citoyen Capet",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Execution_of_Louis_XVI_%28Georg_Heinrich_Sieveking%29.jpg&w=1000",
          points: [
            "Louis XVI was put on public trial for high treason against the sovereign nation.",
            "Robespierre furiously argued: 'Louis must die so that the country may live.'",
            "On Jan 21, 1793, the King was publicly executed via the guillotine, totally preventing any turning back."
          ],
          narrationScript: "The former King was heavily indicted for absolute treason. Robespierre, the rising radical leader, ruthlessly demanded his head, stating: 'Louis must die so that the country may live.' On January twenty-first, seventeen ninety-three, the King's blood flowed under the razor-sharp blade of the guillotine. The revolution had utterly burned its bridges.",
          visualPrompt: "A chilling, heavily cold winter morning. A massive, towering wooden guillotine sharply stands against a bleak, fiercely gray sky in a massive public square. The severed head is held high to an ocean of violently cheering troops."
        }
      ]
    }
  ]
};

const w5 = {
  weekId: 5,
  title: "Week 5: The Reign of Terror (1793-94)",
  assignments: [],
  periods: [
    {
      id: 1,
      title: "L1: Crisis and Control",
      duration: "45 min",
      objective: "Evaluate the severe existential threats to the Republic and the authoritarian response.",
      slides: [
        {
          id: 1,
          title: "The Nation in Extreme Peril",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Bataille_de_Cholet-Paul-Emile_Boutigny.jpg&w=1000",
          points: [
            "In 1793, the heavily besieged Republic faced a massive coalition of European monarchies.",
            "Internally, the massive Vendée region erupted into a violently bloody royalist counter-revolution.",
            "The moderate Girondins were forcefully purged by armed mobs, handing total absolute power to the Jacobins."
          ],
          narrationScript: "By seventeen ninety-three, the young Republic was violently tearing apart. European monarchies attacked firmly from the borders, while massive, incredibly bloody royalist rebellions violently erupted internally in the Vendée. Facing absolute annihilation, radical Jacobins forcefully purged their moderate rivals from government, heavily centralizing absolute dictatorial power.",
          visualPrompt: "A dark, highly intense strategic map of France violently catching fire at its borders. Deep blood-red ink aggressively creeps violently inward toward Paris. A visual metaphor for catastrophic crisis."
        },
        {
          id: 2,
          title: "Institutions of the Terror",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Robespierre.jpg&w=1000",
          points: [
            "The 12-man Committee of Public Safety, heavily dominated by Robespierre, functioned as an emergency dictatorship.",
            "The Revolutionary Tribunal provided heavily expedited, highly rigged trials for 'enemies of the people'.",
            "Agents on mission heavily enforced the Terror in the rebellious provinces with extreme, savage brutality."
          ],
          narrationScript: "To save the revolution, the Jacobins constructed a terrifying apparatus of absolute, dictatorial control. The twelve-man Committee of Public Safety functioned as an unaccountable emergency dictatorship, heavily dominated by Maximilien Robespierre. Their deadly weapon was the Revolutionary Tribunal, completely bypassing normal justice to rapidly rapidly rapidly execute thousands of perceived traitors.",
          visualPrompt: "A heavily shadowed, severely claustrophobic committee room. Twelve men in dark coats sit around a remarkably stark wooden table, intensely signing death warrants without looking up. High tension."
        }
      ]
    },
    {
      id: 2,
      title: "L2: The Machinery of Terror & Fall",
      duration: "45 min",
      objective: "Understand the darkest peak of the Terror and its rapid self-destruction.",
      slides: [
        {
          id: 1,
          title: "The Great Terror (Law of 22 Prairial)",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Guillotine_drawing.jpg&w=1000",
          points: [
            "The Law of Suspects made mere suspicion or vague 'lack of enthusiasm' a capital offense.",
            "Defendants were heavily denied lawyers and the only two aggressive verdicts were acquittal or death.",
            "Over 40,000 people were violently executed; the vast majority were violently targeted peasants, not nobles."
          ],
          narrationScript: "The Terror rapidly consumed itself. The aggressive Law of twenty-two Prairial heavily stripped defendants of all legal rights, leaving only two incredibly swift verdicts: innocent, or absolute death. The guillotine’s terrifying rhythm accelerated relentlessly. Fear infiltrated every single home, as mere suspicion or lack of 'patriotic enthusiasm' could easily send you to the executioner.",
          visualPrompt: "A heavily fast-paced, deeply psychological montage. A rapidly ticking pocket watch heavily interspersed with the sharp, violent, repeated metallic drop of the guillotine blade. Deep bloodred atmosphere."
        },
        {
          id: 2,
          title: "Thermidorian Reaction",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Valery_Jacobi._Ninth_Thermidor.jpg&w=1000",
          points: [
            "Robespierre’s violently unrestrained paranoia eventually threatened the lives of his fellow deputies.",
            "On 9 Thermidor, they aggressively turned on him, arresting and successfully pushing him to the guillotine.",
            "The Thermidorians rapidly demolished the radical machinery of the Terror and crushed the sans-culottes."
          ],
          narrationScript: "Robespierre’s heavily unrestrained paranoia became his absolute undoing. When he aggressively threatened to aggressively purge his own fellow deputies, they finally violently struck first. On the ninth of Thermidor, he was arrested with a shattered jaw and aggressively dragged to his own guillotine. With his severed head, the radical zealotry of the Terror abruptly, violently collapsed.",
          visualPrompt: "A chaotic, violently disrupted parliamentary hall. An injured man stands heavily at the podium, heavily surrounded by wildly furious deputies shouting aggressively and aggressively pointing accusingly. The absolute climax of political madness."
        }
      ]
    }
  ]
};

const w6 = {
  weekId: 6,
  title: "Week 6: Directory & Rise of Napoleon",
  assignments: [],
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
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Incroyables_et_Merveilleuses.jpg&w=1000",
          points: [
            "Established a heavily layered two-house legislature directly designed to prevent another dictatorship.",
            "Executive absolute power was heavily vested in a massive, corrupt five-man Directory.",
            "Voting was aggressively restricted exclusively to high-property-owning men, heavily disenfranchising the poor."
          ],
          narrationScript: "Seeking absolute stability, the new government established the Directory—a highly conservative regime. Terrified of another dictatorship, they heavily fractured power entirely. But this aggressively caused systemic paralysis. Crucially, they aggressively stripped voting rights from exactly the poor workers who had aggressively bled for the revolution.",
          visualPrompt: "Five heavily wealthy, ostentatiously dressed, highly corrupt politicians sitting around a lavish table violently whispering to each other. The atmosphere is deeply cynical, decadent, and completely disconnected from the streets."
        },
        {
          id: 2,
          title: "Internal Threats & Reliance on the Army",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Babeuf.jpg&w=1000",
          points: [
            "Threatened heavily from the Left by Babeuf's communist Conspiracy of Equals (1796).",
            "Threatened heavily from the Right by highly aggressive Royalist uprisings (Vendémiaire).",
            "The Directory increasingly aggressively relied on the military and illegal electoral fraud simply to survive."
          ],
          narrationScript: "The Directory was constantly besieged from both violent extremes. Babeuf launched a radical communist conspiracy from the left, while Royalists launched violent, bloody uprisings from the right. Lacking any genuine public support, the highly corrupt Directory relied increasingly on the army just to stay rigidly in power.",
          visualPrompt: "A dark, intense split-composition image. On one side, secretive poor workers operate a hidden printing press. On the other, heavily armed royalists gather in a shadowy forest. In the center, a frayed, desperately dirty French flag."
        }
      ]
    },
    {
      id: 2,
      title: "L2: Enter Bonaparte",
      duration: "45 min",
      objective: "Trace the ultimate collapse of the Republic into military dictatorship.",
      slides: [
        {
          id: 1,
          title: "The Savior of the Republic",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Jacques-Louis_David_-_The_Emperor_Napoleon_in_His_Study_at_the_Tuileries_-_Google_Art_Project.jpg&w=1000",
          points: [
            "Napoleon Bonaparte heavily built an explosive reputation through brilliant victories in Italy and Egypt.",
            "A corrupt regime utterly lacking legitimacy aggressively sought a powerful military 'sword' to maintain order.",
            "Napoleon was widely heavily perceived as the forceful guarantor of the revolution's core achievements."
          ],
          narrationScript: "As the Republic heavily faltered, a young artillery officer named Napoleon Bonaparte violently built an incredibly massive reputation through consistently brilliant, aggressive military victories. The deeply corrupt politicians realized they aggressively needed a popular 'sword' to violently restore order. They entirely invited him in.",
          visualPrompt: "A brilliant, overly heroic, heavily idealized painting of a young, extraordinarily intense Napoleon leading heavily heavily armed troops. Massive flags flap violently in the wind. Pure, aggressive cinematic propaganda."
        },
        {
          id: 2,
          title: "Coup of 18 Brumaire (1799)",
          imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Bouchot_-_Le_general_Bonaparte_au_Conseil_des_Cinq-Cents.jpg&w=1000",
          points: [
            "Napoleon forcefully marched his troops into the heavily panicked assembly, dissolving the Directory by force.",
            "He established the Consulate and violently declared himself First Consul with entirely supreme absolute power.",
            "He famously announced: 'Citizens, the revolution is established upon the principles which began it: it is aggressively ended.'"
          ],
          narrationScript: "On eighteen Brumaire in seventeen ninety-nine, Napoleon violently heavily marched his troops completely into the assembly. Despite fierce opposition, he heavily dissolved the Directory by sheer force and quickly declared himself First Consul. Securing extreme absolute power, he aggressively announced: The revolution is entirely ended.",
          visualPrompt: "A chaotic interior scene inside a heavily grand council hall. A young Napoleon, fiercely confident and stern, is surrounded by incredibly tall grenadiers with fixed bayonets. Panicked politicians violently scatter."
        }
      ]
    }
  ]
};

const fileContent = fs.readFileSync('src/data/france_expanded.tsx', 'utf8');

const lastBracket = fileContent.lastIndexOf(']');
const modifiedContent = fileContent.slice(0, lastBracket) + `
  // Injected W2-W6
  , ${JSON.stringify(w2, null, 2)},
  ${JSON.stringify(w3, null, 2)},
  ${JSON.stringify(w4, null, 2)},
  ${JSON.stringify(w5, null, 2)},
  ${JSON.stringify(w6, null, 2)}
` + fileContent.slice(lastBracket);

fs.writeFileSync('src/data/france_expanded.tsx', modifiedContent);
console.log('Successfully expanded france_expanded.tsx');
