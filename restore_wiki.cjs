const fs = require('fs');

const wikiImages = [
  "https://upload.wikimedia.org/wikipedia/commons/c/ce/Antoine-Fran%C3%A7ois_Callet_-_Louis_XVI%2C_roi_de_France_et_de_Navarre_%281754-1793%29%2C_rev%C3%AAtu_du_grand_costume_royal_en_1779_-_Google_Art_Project.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/6/6f/Louis_XVI_of_France_in_1779_by_Antoine-Fran%C3%A7ois_Callet.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/c/cd/Marie_Antoinette_Adult.jpg", // original without 501px
  "https://upload.wikimedia.org/wikipedia/commons/e/e0/Ch%C3%A2teau_de_Versailles_1722_Pierre_Denis_Martin.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/8/8e/Troisordres.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/c/c8/Surrender_of_Lord_Cornwallis.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2c/Jacques_Necker.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/3/36/Charles_Alexandre_de_Calonne.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/a/ad/Jacques_Necker_by_Joseph_Duplessis.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/f/f2/Treading_the_philosophic_circle_%28Voltaire%2C_Rousseau%2C_Franklin%29.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/4/4b/Le_Peuple_sous_l%27Ancien_R%C3%A9gime.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/5/5a/Couder_Stati_generali.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/6/6d/Le_Serment_du_Jeu_de_paume.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/4/4e/Prise_de_la_Bastille.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/d/d4/Nuit_du_4_ao%C3%BBt_1789_par_Charles_Monnet_%281732-1808%29.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/6/6c/Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/c/c5/Women%27s_March_on_Versailles01.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/0/00/Assignat_de_500_livres.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/4/4b/Caricature_on_the_Civil_Constitution_of_the_Clergy.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/1/1a/Arrestation_de_Louis_XVI_%C3%A0_Varennes_-_Thomas_Falcon_Marshall.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/f/fa/Fusillade_du_Champ_de_Mars.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/d/d1/Bataille_de_Valmy_1792.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/4/4c/Jean_Duplessis-Bertaux_-_Prise_du_palais_des_Tuileries_-_1793.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/f/f6/Massacres_de_septembre.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/d/d6/Execution_of_Louis_XVI_%28Georg_Heinrich_Sieveking%29.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/c/ca/Bataille_de_Cholet-Paul-Emile_Boutigny.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/1/12/Robespierre.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/9/91/Guillotine_drawing.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/c/cd/Valery_Jacobi._Ninth_Thermidor.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/e/e0/Incroyables_et_Merveilleuses.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/9/9f/Babeuf.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/0/0e/Jacques-Louis_David_-_The_Emperor_Napoleon_in_His_Study_at_the_Tuileries_-_Google_Art_Project.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/a/ae/Bouchot_-_Le_general_Bonaparte_au_Conseil_des_Cinq-Cents.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/e/ec/Assemblee_des_notables_1787.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/c/ca/Estatesgeneral.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/1/14/Jacques_Necker.png",
  "https://upload.wikimedia.org/wikipedia/commons/4/46/Emmanuel_Joseph_Siey%C3%A8s.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/c/cc/Honor%C3%A9_Gabriel_Riqueti_de_Mirabeau.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/e/ef/Camille_Desmoulins.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/1/1a/H%C3%B4tel_des_Invalides_-_Paris.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2e/Prise_de_la_Bastille.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/a/ab/Prise_de_la_Bastille_%281789%29.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/8/87/Marquis_de_Lafayette_1.jpg"
];

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let counter = 0;
  
  // Replace current unsplash urls (since I replaced wikimedia with unsplash earlier in both files)
  content = content.replace(/https:\/\/images\.unsplash\.com[^\"]+/g, (match) => {
    let newUrl = wikiImages[counter % wikiImages.length];
    counter++;
    return newUrl;
  });

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Processed ${filePath}. Replaced ${counter} unsplash images.`);
}

processFile('src/pages/Slides.tsx');
processFile('src/data/france_expanded.tsx');

// Also test the first few to be sure
Promise.all(wikiImages.slice(0,5).map(u => fetch(u).then(r => console.log(u, r.status)))).then(() => console.log('Check finished.'));
