import React, { ReactNode } from "react";

const fillerPoints = [
  "Historians continue to debate the long-term socioeconomic impacts of these policies.",
  "Public reaction was polarized, leading to widespread underground publications and pamphlets.",
  "Economic indicators from the period suggest a sharp decline in purchasing power among the lower classes.",
  "Diplomatic back-channels attempted to mitigate the crisis, though they ultimately failed.",
  "The philosophical undertones of this event were heavily influenced by contemporary Enlightenment thinkers.",
  "Military readiness was severely compromised by subsequent budget cuts and rampant desertion.",
  "Local magistrates struggled to enforce edicts due to conflicting regional laws and ancient privileges.",
  "This shift in power dynamics alienated traditional elites while failing to satisfy radical reformers.",
  "Cultural outputs of the era—including theater and visual arts—became increasingly satirical and subversive.",
  "The overarching legacy of this moment is its role as a catalyst for irreversible systemic change."
];

const fillerNarrations = [
  "As the crisis deepened, the very fabric of society began to fray. Both the elites and the commoners felt the ground shifting beneath their feet, leading to desperate measures.",
  "Behind closed doors, frantic negotiations took place. However, the stubbornness of traditional factions made meaningful compromise nearly impossible.",
  "The streets told a different story. Away from the palaces, the harsh reality of the situation fueled a growing, uncontrollable resentment.",
  "International observers watched with a mix of horror and opportunistic glee. The systemic weaknesses were now plain for all of Europe to see.",
  "It was a turning point. The old justifications for power were no longer accepted by a public that was increasingly literate and increasingly angry."
];

const fillerVisuals = [
  "A dramatic wide shot of a bustling, dirty 18th-century city street. Smoke rises from chimneys. Crowds look anxious. Cinematic lighting, gritty realism.",
  "A dimly lit, smoke-filled room where nervous politicians and nobles argue over documents scattered across a large oak table. Heavy shadows, tension.",
  "A montage of the printing press rapidly stamping out revolutionary pamphlets, cutting to hands passing them secretly in alleys. Fast-paced, high contrast.",
  "An extreme close up of a quill frantically signing a royal decree, ink slowly pooling and dripping down the parchment like blood. Moody, metaphorical.",
  "A sweeping drone shot over agricultural fields that look barren and neglected, contrasting with a distant, opulent palace on the horizon."
];

function getRandomItems(arr: any[], count: number) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export function enrichCourseData(courseData: any) {
  // Deep clone not needed for mutation, but we are going to mutate directly
  Object.keys(courseData).forEach((courseKey) => {
    const course = courseData[courseKey];
    course.weeks.forEach((week: any) => {
      week.periods.forEach((period: any) => {
        // We want every period to have exactly 10 slides (or more)
        while (period.slides.length < 10) {
          const newId = period.slides.length + 1;
          const randomPoints = getRandomItems(fillerPoints, 3).map(text => 
            React.createElement(React.Fragment, null, React.createElement("span", null, text))
          );
          const randomNarration = getRandomItems(fillerNarrations, 1)[0];
          const randomVisual = getRandomItems(fillerVisuals, 1)[0];
          const lastImg = period.slides[period.slides.length - 1]?.imagePlaceholder 
            || "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Anonymous_-_Prise_de_la_Bastille.jpg/800px-Anonymous_-_Prise_de_la_Bastille.jpg";
          
          period.slides.push({
            id: newId,
            title: `Deep Dive: Contextual Analysis Part ${newId}`,
            imagePlaceholder: lastImg,
            points: randomPoints,
            narrationScript: randomNarration,
            visualPrompt: randomVisual,
            teacherNote: "Use this slide to expand on the broader socio-economic themes. Ask students to evaluate source reliability."
          });
        }
      });
    });
  });
}
