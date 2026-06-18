const fs = require('fs');
let fileObj = fs.readFileSync('src/pages/Slides.tsx', 'utf8');

fileObj = fileObj.replace(
  '  teacherNote?: string;\n  imagePlaceholder?: string;\n}',
  '  teacherNote?: string;\n  imagePlaceholder?: string;\n  narrationScript?: string;\n  visualPrompt?: string;\n}'
);

const prompts = {
  "Context: Autumn 1918": {
    narrationScript: "By autumn 1918, Germany was teetering on the edge of total collapse. The Allied blockade had starved the population during the infamous Turnip Winter. Facing imminent defeat, High Command generals like Ludendorff panicked. They desperately pushed to create a constitutional monarchy to shift the blame for the lost war from the military to civilian politicians—laying the seeds for a dangerous myth.",
    visualPrompt: "Black and white historical footage style. Somber, gritty tone. A desolate German street in winter 1918, civilians in worn clothes looking exhausted. Transition to a dark, smoky military map room where shadows of generals point anxiously at a collapsing front line. Slow cinematic pan. Cinematic lighting, dramatic shadows."
  },
  "The Kiel Mutiny": {
    narrationScript: "The tipping point came in October 1918 at the naval base of Kiel. Ordered to launch a suicidal final attack against the British fleet, German sailors refused. This mutiny sparked a massive chain reaction. Soviets—councils of workers and soldiers—spontaneously formed across German cities, effectively seizing local control from the crumbling imperial government.",
    visualPrompt: "Dynamic, chaotic scene. A sprawling harbor in 1918. Navy sailors in uniform standing on the deck of a massive warship, defiantly crossing their arms, refusing orders from an officer. Cut to a crowded city square where cheering workers and soldiers raise makeshift flags. Handheld camera style, raw and revolutionary atmosphere."
  },
  "Abdication and Republic": {
    narrationScript: "On November 9th, the inevitable happened. Facing a socialist revolution in Berlin, Chancellor Max von Baden forced Kaiser Wilhelm II to abdicate and flee to the Netherlands. To prevent a radical communist takeover, moderate socialist Philipp Scheidemann hastily declared Germany a Republic from the balcony of the Reichstag. Two days later, the new fragile government signed the Armistice, ending World War One.",
    visualPrompt: "Dramatic, historical transition. A royal train departing into the misty fog. Then, a wide shot of a massive crowd in front of the ornate Reichstag building in Berlin. A political figure stands on the high balcony, shouting to the masses. Warm but uncertain sunlight breaking through the clouds. Epic, monumental composition."
  }
};

let modified = fileObj;

for (const [title, data] of Object.entries(prompts)) {
  const regex = new RegExp(`(title:\\s*"${title}",[\\s\\S]*?)(?:\\n\\s*\\},)`, 'm');
  modified = modified.replace(regex, `$1\n                narrationScript: ${JSON.stringify(data.narrationScript)},\n                visualPrompt: ${JSON.stringify(data.visualPrompt)},\n              },`);
}

fs.writeFileSync('src/pages/Slides.tsx', modified, 'utf8');
