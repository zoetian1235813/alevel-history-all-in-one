const fs = require('fs');

const extendedData = `
        {
          id: 1,
          title: "L1: The Estates-General",
          duration: "45 min",
          objective: "Analyze the breakdown of the Estates-General.",
          slides: [
            {
              id: 1,
              title: "The Cahiers de Doléances",
              imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Jacques_Necker_by_Joseph_Duplessis.jpg&w=1000",
              points: [
                <>The King requested all estates to draw up lists of grievances (*cahiers*).</>,
                <>There was consensus on needing a constitution, but rigid defense of privileges.</>
              ]
            },
            {
              id: 2,
              title: "The Tennis Court Oath",
              imagePlaceholder: "https://commons.wikimedia.org/w/thumb.php?f=Le_Serment_du_Jeu_de_paume.jpg&w=1000",
              points: [
                <>Locked out of their hall, the Third Estate retreated to an indoor tennis court.</>,
                <>They swore not to disband until France had a written constitution.</>
              ]
            }
          ]
        },
`;
console.log('We need to build a full replacement string for periods of Weeks 2-6.');
