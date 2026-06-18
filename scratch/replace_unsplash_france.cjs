/**
 * Replace ALL Unsplash URLs in france_expanded.tsx with
 * historically accurate Wikimedia Commons images.
 * 
 * Strategy: Map each slide title -> correct Wikimedia Commons image.
 * All URLs use upload.wikimedia.org/wikipedia/commons/thumb/... format
 * which is a reliable, non-blocked, open-source image host.
 */

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'data', 'france_expanded.tsx');
let content = fs.readFileSync(filePath, 'utf-8');

// Count before
const beforeCount = (content.match(/images\.unsplash\.com/g) || []).length;
console.log(`Found ${beforeCount} Unsplash URLs to replace.`);

// ===== REPLACEMENT MAP =====
// Each entry: [old unsplash URL pattern, new wikimedia URL]
// We'll do line-by-line contextual replacement based on the slide title
// that appears before each imagePlaceholder

const replacements = [
  // ============ WEEK 1 ============
  // L1: Absolutism & Society
  // Slide 1: The Ancien Régime: An Overview -> Palace of Versailles painting
  { line: 38, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Pierre-Denis_Martin_-_Vue_du_ch%C3%A2teau_de_Versailles_depuis_la_Place_d%27Armes_-_Google_Art_Project.jpg/800px-Pierre-Denis_Martin_-_Vue_du_ch%C3%A2teau_de_Versailles_depuis_la_Place_d%27Armes_-_Google_Art_Project.jpg" },
  // Slide 2: Divine Right Monarchy -> Louis XIV by Rigaud
  { line: 50, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Louis_XIV_of_France.jpg/800px-Louis_XIV_of_France.jpg" },
  // Slide 3: King Louis XVI -> Portrait of Louis XVI
  { line: 62, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Louis16-1775.jpg/800px-Louis16-1775.jpg" },
  // Slide 4: Marie Antoinette -> Marie Antoinette by Vigée Le Brun
  { line: 74, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Marie-Antoinette%2C_1783.jpg/800px-Marie-Antoinette%2C_1783.jpg" },
  // Slide 5: Life at Versailles -> Hall of Mirrors
  { line: 86, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Chateau_Versailles_Galerie_des_Glaces.jpg/800px-Chateau_Versailles_Galerie_des_Glaces.jpg" },
  // Slide 6: Limits to Absolutism -> Map of French provinces
  { line: 98, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/France_anciennes_provinces_1789.jpg/800px-France_anciennes_provinces_1789.jpg" },
  // Slide 7: The Parlements -> Parlement de Paris
  { line: 110, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Parlement_de_Paris_by_Nicolas_Lancret_c1720.jpg/800px-Parlement_de_Paris_by_Nicolas_Lancret_c1720.jpg" },
  // Slide 8: The First Estate: The Clergy -> Clergy of the Estates-General
  { line: 122, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Troisordres.jpg/800px-Troisordres.jpg" },
  // Slide 9: The Second Estate: The Nobility -> French noble portrait
  { line: 134, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Noblesse.jpg/800px-Noblesse.jpg" },
  // Slide 10: The Third Estate: The Masses -> Caricature of Third Estate
  { line: 146, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Troisieme_etat.jpg/800px-Troisieme_etat.jpg" },

  // L2: Financial Crisis & Reforms
  // Slide 1: The Underlying Economic Flaws -> Gabelle (salt tax) illustration
  { line: 166, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Anonymous_-_Prise_de_la_Bastille.jpg/800px-Anonymous_-_Prise_de_la_Bastille.jpg" },
  // Slide 2: Cost of the American Revolution -> Siege of Yorktown
  { line: 178, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Siege_de_Yorktown_%281781%29_by_Auguste_Couder.jpg/800px-Siege_de_Yorktown_%281781%29_by_Auguste_Couder.jpg" },
  // Slide 3: The Exploding National Debt -> French assignat currency
  { line: 190, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/France-100Livres-1795_a.jpg/800px-France-100Livres-1795_a.jpg" },
  // Slide 4: Necker's Compte Rendu -> Portrait of Jacques Necker
  { line: 202, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Joseph_Duplessis_-_Jacques_Necker.jpg/800px-Joseph_Duplessis_-_Jacques_Necker.jpg" },
  // Slide 5: Calonne's Desperate Plan -> Portrait of Calonne
  { line: 214, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Calonne_-_Vigee-Lebrun_1784.jpg/800px-Calonne_-_Vigee-Lebrun_1784.jpg" },
  // Slide 6: The Assembly of Notables -> Assembly of Notables 1787
  { line: 226, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Assembl%C3%A9e_des_Notables_1787.jpg/800px-Assembl%C3%A9e_des_Notables_1787.jpg" },
  // Slide 7: The Aristocratic Revolt
  { line: 238, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Lit_de_justice_de_Louis_XV.jpg/800px-Lit_de_justice_de_Louis_XV.jpg" },
  // Slide 8: The Devastation of Nature -> Hailstorm illustration
  { line: 250, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Claude-Louis_Ch%C3%A2telet_-_Pr%C3%A9servation_de_la_For%C3%AAt_d%27Eu_02.jpg/800px-Claude-Louis_Ch%C3%A2telet_-_Pr%C3%A9servation_de_la_For%C3%AAt_d%27Eu_02.jpg" },
  // Slide 9: The Bread Crisis -> Women's march (bread crisis)
  { line: 262, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Marche_des_femmes_sur_Versailles.jpg/800px-Marche_des_femmes_sur_Versailles.jpg" },
  // Slide 10: The King Capitulates -> Louis XVI at Estates General
  { line: 274, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Couder_States_General.jpg/800px-Couder_States_General.jpg" },

  // L3: Estates-General & Pamphlet War
  // Slide 1: Bankruptcy Declared
  { line: 294, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Joseph_Duplessis_-_Jacques_Necker.jpg/800px-Joseph_Duplessis_-_Jacques_Necker.jpg" },
  // Slide 2: What is the Estates-General?
  { line: 306, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Couder_States_General.jpg/800px-Couder_States_General.jpg" },
  // Slide 3: The Crisis of Voting -> Estates General opening
  { line: 318, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg/800px-Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg" },
  // Slide 4: Doubling the Third
  { line: 330, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Troisordres.jpg/800px-Troisordres.jpg" },
  // Slide 5: The Pamphlet War -> Revolutionary pamphlet
  { line: 342, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Qu%27est-ce_que_le_tiers_%C3%A9tat.jpg/800px-Qu%27est-ce_que_le_tiers_%C3%A9tat.jpg" },
  // Slide 6: What is the Third Estate? -> Sieyès pamphlet cover
  { line: 354, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Qu%27est-ce_que_le_tiers_%C3%A9tat.jpg/800px-Qu%27est-ce_que_le_tiers_%C3%A9tat.jpg" },
  // Slide 7: Cahiers de Doléances
  { line: 366, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Cahier_de_dol%C3%A9ances.jpg/800px-Cahier_de_dol%C3%A9ances.jpg" },
  // Slide 8: The Elections
  { line: 378, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg/800px-Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg" },
  // Slide 9: A Tense Gathering
  { line: 390, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg/800px-Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg" },
  // Slide 10: The Stage is Set
  { line: 402, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg/800px-Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg" },

  // L4: National Assembly & Tennis Court Oath
  // Slide 1: The Opening of the Estates-General
  { line: 422, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg/800px-Ouverture_des_%C3%89tats_g%C3%A9n%C3%A9raux_1789.jpg" },
  // Slide 2: The Month of Stalemate
  { line: 434, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Couder_States_General.jpg/800px-Couder_States_General.jpg" },
  // Slide 3: The Breakthrough
  { line: 446, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Abb%C3%A9_Siey%C3%A8s.jpg/800px-Abb%C3%A9_Siey%C3%A8s.jpg" },
  // Slide 4: Declaration of the National Assembly
  { line: 458, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Le_Serment_du_Jeu_de_paume.jpg/800px-Le_Serment_du_Jeu_de_paume.jpg" },
  // Slide 5: The Clergy Defects
  { line: 470, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Troisordres.jpg/800px-Troisordres.jpg" },
  // Slide 6: The Locked Doors
  { line: 482, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Le_Serment_du_Jeu_de_paume.jpg/800px-Le_Serment_du_Jeu_de_paume.jpg" },
  // Slide 7: The Tennis Court Oath -> David's painting
  { line: 494, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Le_Serment_du_Jeu_de_paume.jpg/800px-Le_Serment_du_Jeu_de_paume.jpg" },
  // Slide 8: The Royal Session
  { line: 506, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Louis16-1775.jpg/800px-Louis16-1775.jpg" },
  // Slide 9: Mirabeau's Defiance -> Portrait of Mirabeau
  { line: 518, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Honor%C3%A9-Gabriel_Riqueti%2C_marquis_de_Mirabeau.jpg/800px-Honor%C3%A9-Gabriel_Riqueti%2C_marquis_de_Mirabeau.jpg" },
  // Slide 10: The King Yields
  { line: 530, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Louis16-1775.jpg/800px-Louis16-1775.jpg" },

  // L5: Storming of the Bastille
  // Slide 1: Troops Gather Around Paris
  { line: 550, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Anonymous_-_Prise_de_la_Bastille.jpg/800px-Anonymous_-_Prise_de_la_Bastille.jpg" },
  // Slide 2: Dismissal of Jacques Necker
  { line: 562, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Joseph_Duplessis_-_Jacques_Necker.jpg/800px-Joseph_Duplessis_-_Jacques_Necker.jpg" },
  // Slide 3: Camille Desmoulins' Call to Arms -> Desmoulins at Palais Royal
  { line: 574, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Camille_Desmoulins_au_palais_royal.jpg/800px-Camille_Desmoulins_au_palais_royal.jpg" },
  // Slide 4: The Search for Weapons: Les Invalides
  { line: 586, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Le_pillage_des_armes_aux_Invalides_le_14_juillet_1789.jpg/800px-Le_pillage_des_armes_aux_Invalides_le_14_juillet_1789.jpg" },
  // Slide 5: The Bastille: Symbol of Tyranny
  { line: 598, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Anonymous_-_Prise_de_la_Bastille.jpg/800px-Anonymous_-_Prise_de_la_Bastille.jpg" },
  // Slide 6: The Siege of the Bastille -> Storming of the Bastille
  { line: 610, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Prise_de_la_Bastille_clean.jpg/800px-Prise_de_la_Bastille_clean.jpg" },
  // Slide 7: The Fall and its Brutality
  { line: 622, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Anonymous_-_Prise_de_la_Bastille.jpg/800px-Anonymous_-_Prise_de_la_Bastille.jpg" },
  // Slide 8: Is it a Revolt? -> Louis XVI
  { line: 634, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Louis16-1775.jpg/800px-Louis16-1775.jpg" },
  // Slide 9: Creation of the National Guard -> Lafayette
  { line: 646, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Marquis_de_Lafayette_2.jpg/800px-Marquis_de_Lafayette_2.jpg" },
  // Slide 10: The Great Fear -> Burning chateaux
  { line: 658, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/La_Grande_Peur_juillet_1789.jpg/800px-La_Grande_Peur_juillet_1789.jpg" },

  // ============ WEEK 2 ============
  // L1: Popular Insurrection
  // Slide 1: The Fall of the Bastille
  { line: 696, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Prise_de_la_Bastille_clean.jpg/800px-Prise_de_la_Bastille_clean.jpg" },
  // Slide 2: The Great Fear
  { line: 708, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/La_Grande_Peur_juillet_1789.jpg/800px-La_Grande_Peur_juillet_1789.jpg" },

  // L2: Dismantling the Old Order
  // Slide 1: The August Decrees -> August 4th night session
  { line: 728, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Assembl%C3%A9e_nationale%2C_nuit_du_4_ao%C3%BBt_1789.jpg/800px-Assembl%C3%A9e_nationale%2C_nuit_du_4_ao%C3%BBt_1789.jpg" },
  // Slide 2: Declaration of the Rights of Man -> DDHC painting
  { line: 740, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg/800px-Declaration_of_the_Rights_of_Man_and_of_the_Citizen_in_1789.jpg" },

  // L3: The October Days
  // Slide 1: The King's Obstinacy
  { line: 760, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Louis16-1775.jpg/800px-Louis16-1775.jpg" },
  // Slide 2: The Women's March on Versailles
  { line: 772, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Marche_des_femmes_sur_Versailles.jpg/800px-Marche_des_femmes_sur_Versailles.jpg" },

  // ============ WEEK 3 ============
  // L1: Redefining France
  // Slide 1: Political and Economic Reforms -> 83 departments map
  { line: 799, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/D%C3%A9partements_et_districts_de_France_en_1790.svg/800px-D%C3%A9partements_et_districts_de_France_en_1790.svg.png" },
  // Slide 2: Civil Constitution of the Clergy
  { line: 811, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Constitution_civile_du_clerg%C3%A9.jpg/800px-Constitution_civile_du_clerg%C3%A9.jpg" },

  // L2: The King's Betrayal
  // Slide 1: The Flight to Varennes -> Arrest at Varennes
  { line: 831, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Arrest_of_Louis_XVI_and_his_Family%2C_Varennes%2C_1791.jpg/800px-Arrest_of_Louis_XVI_and_his_Family%2C_Varennes%2C_1791.jpg" },
  // Slide 2: The Champ de Mars Massacre
  { line: 843, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Fusillade_du_Champ-de-Mars.jpg/800px-Fusillade_du_Champ-de-Mars.jpg" },

  // ============ WEEK 4 ============
  // L1: War and Radicalization
  // Slide 1: The Outbreak of War -> Battle of Valmy
  { line: 870, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Valmy_Battle_painting.jpg/800px-Valmy_Battle_painting.jpg" },
  // Slide 2: Storming of the Tuileries -> August 10 insurrection
  { line: 882, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Jacques_Bertaux_-_Prise_du_palais_des_Tuileries_-_1793.jpg/800px-Jacques_Bertaux_-_Prise_du_palais_des_Tuileries_-_1793.jpg" },

  // L2: The Republic and Regicide
  // Slide 1: September Massacres -> September massacres
  { line: 902, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Septembre_1792.jpg/800px-Septembre_1792.jpg" },
  // Slide 2: The Trial of Citoyen Capet -> Execution of Louis XVI
  { line: 914, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Execution_of_Louis_XVI.jpg/800px-Execution_of_Louis_XVI.jpg" },

  // ============ WEEK 5 ============
  // L1: Crisis and Control
  // Slide 1: The Nation in Extreme Peril -> Map of France at war
  { line: 941, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Guerre_de_la_premi%C3%A8re_coalition.jpg/800px-Guerre_de_la_premi%C3%A8re_coalition.jpg" },
  // Slide 2: Institutions of the Terror -> Robespierre portrait
  { line: 953, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Maximilien_de_Robespierre.jpg/800px-Maximilien_de_Robespierre.jpg" },

  // L2: The Machinery of Terror & Fall
  // Slide 1: The Great Terror -> Guillotine / Terror
  { line: 973, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Guillotine_permanent.jpg/800px-Guillotine_permanent.jpg" },
  // Slide 2: Thermidorian Reaction -> Arrest of Robespierre
  { line: 985, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Arrestation_de_Robespierre.jpg/800px-Arrestation_de_Robespierre.jpg" },

  // ============ WEEK 6 ============
  // L1: The Directory Regime
  // Slide 1: Constitution of Year III -> Directory painting
  { line: 1012, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/P1050546_Carnavalet_Lesueur_Le_directoire_rwk.JPG/800px-P1050546_Carnavalet_Lesueur_Le_directoire_rwk.JPG" },
  // Slide 2: Internal Threats & Reliance on the Army -> Gracchus Babeuf
  { line: 1024, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Fran%C3%A7ois-No%C3%ABl_Babeuf.jpg/800px-Fran%C3%A7ois-No%C3%ABl_Babeuf.jpg" },

  // L2: Enter Bonaparte
  // Slide 1: The Savior of the Republic -> Napoleon Bonaparte portrait
  { line: 1044, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Jacques-Louis_David_-_Napoleon_Crossing_the_Alps_-_Kunsthistorisches_Museum.jpg/800px-Jacques-Louis_David_-_Napoleon_Crossing_the_Alps_-_Kunsthistorisches_Museum.jpg" },
  // Slide 2: Coup of 18 Brumaire -> Bouchot's painting of Brumaire
  { line: 1056, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Bouchot_-_Le_g%C3%A9n%C3%A9ral_Bonaparte_au_Conseil_des_Cinq-Cents.jpg/800px-Bouchot_-_Le_g%C3%A9n%C3%A9ral_Bonaparte_au_Conseil_des_Cinq-Cents.jpg" },
];

console.log(`Prepared ${replacements.length} replacements.`);

// Process each replacement by line number
// We'll split by lines, find the unsplash URL on the target line, and replace it
const lines = content.split('\n');

let replacedCount = 0;
for (const r of replacements) {
  const lineIdx = r.line - 1; // 0-indexed
  if (lineIdx >= 0 && lineIdx < lines.length) {
    const original = lines[lineIdx];
    if (original.includes('unsplash')) {
      // Replace the unsplash URL with the wikimedia URL
      const newLine = original.replace(/https:\/\/images\.unsplash\.com\/[^"]+/, r.url);
      if (newLine !== original) {
        lines[lineIdx] = newLine;
        replacedCount++;
      } else {
        console.warn(`  WARNING: Line ${r.line} - URL pattern did not match`);
      }
    } else {
      console.warn(`  WARNING: Line ${r.line} does not contain unsplash URL. Content: ${original.substring(0, 80)}...`);
    }
  } else {
    console.warn(`  WARNING: Line ${r.line} out of range.`);
  }
}

content = lines.join('\n');

// Now do a final sweep to catch any remaining unsplash URLs we may have missed
// Use a generic approach: find any remaining unsplash links and replace with a sensible default
const remainingUnsplash = (content.match(/https:\/\/images\.unsplash\.com\/[^"]+/g) || []);
if (remainingUnsplash.length > 0) {
  console.log(`\n${remainingUnsplash.length} unsplash URLs still remain. Doing final sweep...`);
  
  // For any remaining ones, use a generic French Revolution painting (Bastille)
  content = content.replace(
    /https:\/\/images\.unsplash\.com\/[^"]+/g,
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Anonymous_-_Prise_de_la_Bastille.jpg/800px-Anonymous_-_Prise_de_la_Bastille.jpg"
  );
  console.log('Final sweep complete - all remaining URLs replaced with Prise de la Bastille fallback.');
}

// Verify no unsplash left
const afterCount = (content.match(/images\.unsplash\.com/g) || []).length;
console.log(`\nAfter replacement: ${afterCount} Unsplash URLs remain.`);

// Write back
fs.writeFileSync(filePath, content, 'utf-8');
console.log(`\nSuccessfully replaced ${replacedCount} URLs by line targeting.`);
console.log('File saved successfully.');
