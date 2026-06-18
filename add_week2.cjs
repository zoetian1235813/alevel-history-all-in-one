const fs = require('fs');
let code = fs.readFileSync('src/pages/Slides.tsx', 'utf8');

const injection = `        ],
      },
      {
        weekId: 2,
        title: "Week 2: The Outbreak of Revolution (1789)",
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
                imagePlaceholder: "https://commons.wikimedia.org/wiki/Special:FilePath/Prise_de_la_Bastille.jpg?width=1000",
                points: [
                  <>On July 14, 1789, Parisian mobs stormed the Bastille to seize gunpowder.</>,
                  <>The commander, Marquis de Launay, surrendered but was subsequently murdered and decapitated.</>,
                  <>It symbolized the physical destruction of royal despotism and terrified the King into submission.</>
                ],
                narrationScript: "On July fourteenth, the starving, terrified mobs of Paris attacked the Bastille, a towering medieval fortress and prison. They needed gunpowder to defend their city from royal troops. The violent, gruesome fall of this massive symbol of absolute tyranny sent an undeniable shockwave across Europe. The King had definitively lost physical control of his capital.",
                visualPrompt: "Massive scale cinematic shot of a furious, heavily armed Parisian mob laying siege to a towering, grim stone fortress. Gunsmoke heavily fills the air. Epic, historical violence."
              },
              {
                id: 2,
                title: "The Great Fear",
                imagePlaceholder: "https://commons.wikimedia.org/wiki/Special:FilePath/Women%2527s_March_on_Versailles01.jpg?width=1000",
                points: [
                  <>Paranoia swept the French countryside in the summer of 1789.</>,
                  <>Rumors spread that nobles were hiring brigands to destroy peasant crops.</>,
                  <>Peasants preemptively armed themselves, violently attacking chateaux to burn feudal registers (terriers).</>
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
                imagePlaceholder: "https://commons.wikimedia.org/wiki/Special:FilePath/Nuit_du_4_ao%C3%BBt_1789_par_Charles_Monnet_%281732-1808%29.jpg?width=1000",
                points: [
                  <>In an anxious late-night session on August 4th, liberal nobles proposed surrendering their privileges.</>,
                  <>In a wave of patriotic fervor, the Assembly legally abolished the entire feudal system.</>,
                  <>Venal offices, noble tax exemptions, and church tithes were systematically dismantled.</>
                ],
                narrationScript: "Faced with the terrifying anarchic violence of the Great Fear, the Assembly made a massive, desperate gamble. On the night of August fourth, in a bizarre atmosphere of patriotic weeping and hysteria, noble after noble stood up and surrendered their ancient, sacred privileges. In one single, breathtaking night, the entire feudal system of France was legally annihilated.",
                visualPrompt: "A grand assembly hall illuminated by candlelight. High-ranking nobles dramatically throwing massive aristocratic sashes and jeweled swords onto a bonfire in the center of the room. Euphoric, hysteric atmosphere."
              },
              {
                id: 2,
                title: "Declaration of the Rights of Man",
                imagePlaceholder: "https://commons.wikimedia.org/wiki/Special:FilePath/Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg?width=1000",
                points: [
                  <>Promulgated on August 26, 1789, it became the ideological foundation of the Revolution.</>,
                  <>It stated that 'men are born and remain free and equal in rights'.</>,
                  <>It enshrined deeply Enlightenment concepts: liberty, property, security, and resistance to oppression.</>
                ],
                narrationScript: "To replace the shattered Old Order, they needed a new ideological foundation. They drafted the Declaration of the Rights of Man and of the Citizen. Inspired by the American Revolution and the Enlightenment, it boldly declared that all men are born free and strictly equal in rights. But it contained a fatal contradiction: it promised absolute equality in a newly capitalist society marked by extreme poverty.",
                visualPrompt: "A majestic, glowing stone tablet engraved with elegant French text. Rays of divine enlightenment light break through clouds above, striking the stone. A towering, allegorical figure of Liberty stands guard. Epic, symbolic."
              }
            ]
          }
        ]
      }
    ]
  },
  germany:`;

let replaced = false;

// We match the end of the `france` block in Slides.tsx
// Specifically around line 1261
const regex = /\]\,\s*\}\,\s*\]\,\s*\}\,\s*germany\:/g;
if (regex.test(code)) {
  code = code.replace(regex, injection);
  replaced = true;
} else if (code.includes('germany: {')) {
  // alternative
  code = code.replace(/\]\,\n\s*\}\,\n\s*\]\,\n\s*\}\,\n\s*germany\:/g, injection);
  replaced = true;
}

if (replaced) {
  fs.writeFileSync('src/pages/Slides.tsx', code);
  console.log('Successfully injected Week 2!');
} else {
  console.log('Regex fail');
}

// Keep override so weeks 3-6 are retained
// code = code.replace(/if \\(franceExpandedData && franceExpandedData\\.weeks\\) \\{\\s*courseData\\.france\\.weeks = franceExpandedData\\.weeks as any;\\s*\\}/g, "/* override removed to display explicit Slides.tsx data */");
fs.writeFileSync('src/pages/Slides.tsx', code);
