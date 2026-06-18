const validWiki = {
  'Marie Antoinette': 'Marie_Antoinette_Adult.jpg',
  'Louis XVI': 'Louis_XVI_of_France.jpg',
  'Versailles': 'Versailles_Pierre-Denis_Martin.jpg',
  'Three Estates': 'Troisordres.jpg',
  'First Estate': 'Troisordres.jpg',
  'Second Estate': 'Troisordres.jpg',
  'Third Estate': 'Troisordres.jpg',
  'Estates': 'Troisordres.jpg',
  'Bastille': 'Prise_de_la_Bastille.jpg',
  'Tennis Court': 'Le_Serment_du_Jeu_de_paume.jpg',
  'Rights of Man': 'Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg',
  'August Decrees': 'Nuit_du_4_août_1789_abolition_of_the_privileges.jpg',
  'Great Fear': 'Women%27s_March_on_Versailles01.jpg',
  'American Revolution': 'Surrender_of_Lord_Cornwallis.jpg',
  'Bread': 'Assignat_de_500_livres.jpg',
  'Women': 'Women%27s_March_on_Versailles01.jpg',
};
const fs = require('fs');

async function resolveDirect(filename) {
  try {
    const r = await fetch(`https://commons.wikimedia.org/w/api.php?action=query&titles=File:${encodeURIComponent(filename)}&prop=imageinfo&iiprop=url&format=json`);
    const data = await r.json();
    const pages = data.query.pages;
    for (let p in pages) {
      if (pages[p].imageinfo && pages[p].imageinfo.length > 0) {
        return pages[p].imageinfo[0].url;
      }
    }
  } catch (e) { }
  return null;
}

async function run() {
  const map = {};
  for (let k in validWiki) {
    const url = await resolveDirect(validWiki[k]);
    console.log(k, url);
    if (url) map[k] = url;
  }
  fs.writeFileSync('wiki_urls.json', JSON.stringify(map, null, 2));
}

run();
