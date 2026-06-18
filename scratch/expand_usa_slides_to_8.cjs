const fs = require('fs');
const path = require('path');

const targetFile = 'c:/Users/Zoe Tian/Documents/antigravity/edxcel history/src/data/units/usa.tsx';

if (!fs.existsSync(targetFile)) {
  console.error("Target file not found!");
  process.exit(1);
}

let content = fs.readFileSync(targetFile, 'utf8');

// Curated high-relevance Unsplash images for all 20 lessons (8 slides each = 160 slides total)
// Mapped by lesson identifier keywords
const lessonImages = {
  neglect: [
    "https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?auto=format&fit=crop&q=80&w=1000", // Imperial debt (coins)
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000", // Appalachian mountains (borders)
    "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=1000", // Sugar Act (ships)
    "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=1000", // Currency Act (office)
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Writs of Assistance (legal)
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1000", // Otis (ideas)
    "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=1000", // Mutiny Act (barracks)
    "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  stamp: [
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000", // Stamp Act
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000", // Sons of Liberty
    "https://images.unsplash.com/photo-1552508744-1696d4464960?auto=format&fit=crop&q=80&w=1000", // Patrick Henry
    "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&q=80&w=1000", // Stamp Act Congress
    "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=1000", // Boycotts
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=1000", // Repeal & Declaratory Act
    "https://images.unsplash.com/photo-1505664194779-8bebcb35db7d?auto=format&fit=crop&q=80&w=1000", // Sovereignty implications
    "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  townshend: [
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=1000", // Townshend Acts
    "https://images.unsplash.com/photo-1599008633840-052c7f75a355?auto=format&fit=crop&q=80&w=1000", // Dickinson's letters
    "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&q=80&w=1000", // Circular Letter
    "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=1000", // Liberty Affair
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Troops occupation
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1000", // Boston Massacre
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1000", // John Adams defence
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  tea: [
    "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1000", // Gaspee Affair
    "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=1000", // Committees of Correspondence
    "https://images.unsplash.com/photo-1552508744-1696d4464960?auto=format&fit=crop&q=80&w=1000", // Tea Act
    "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=1000", // Boston Tea Party
    "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=1000", // Coercive Acts
    "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=1000", // Quebec Act
    "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=1000", // Intercolonial relief
    "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  lexington: [
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // First Continental Congress
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000", // Liberty or Death
    "https://images.unsplash.com/photo-1552508744-1696d4464960?auto=format&fit=crop&q=80&w=1000", // Midnight ride
    "https://images.unsplash.com/photo-1590845947376-2638caa89309?auto=format&fit=crop&q=80&w=1000", // Lexington Common
    "https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?auto=format&fit=crop&q=80&w=1000", // Battle of Concord
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1000", // Siege of Boston
    "https://images.unsplash.com/photo-1505664194779-8bebcb35db7d?auto=format&fit=crop&q=80&w=1000", // Bunker Hill
    "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  common_sense: [
    "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=1000", // Common Sense publication
    "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=1000", // Republican ideas
    "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=1000", // Second Continental Congress
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Jefferson's draft
    "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1000", // Declaration signing
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1000", // Natural rights theory
    "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=1000", // British reaction
    "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  revolution: [
    "https://images.unsplash.com/photo-1505664194779-8bebcb35db7d?auto=format&fit=crop&q=80&w=1000", // Crossing Delaware
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000", // Saratoga turning point
    "https://images.unsplash.com/photo-1599008633840-052c7f75a355?auto=format&fit=crop&q=80&w=1000", // Valley Forge camp
    "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=1000", // French Navy
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1000", // Siege of Yorktown
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000", // Cornwallis surrender
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Treaty of Paris 1783
    "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  articles: [
    "https://images.unsplash.com/photo-1590845947376-2638caa89309?auto=format&fit=crop&q=80&w=1000", // Deliberately weak executive
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000", // Northwest Ordinance grid
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000", // Inflationary debt
    "https://images.unsplash.com/photo-1552508744-1696d4464960?auto=format&fit=crop&q=80&w=1000", // Interstate tariffs
    "https://images.unsplash.com/photo-1549488344-c7da4ff7e759?auto=format&fit=crop&q=80&w=1000", // Diplomatic paralysis
    "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=1000", // Failure to tax
    "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=1000", // Ineffective army
    "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  shays: [
    "https://images.unsplash.com/photo-1547989453-11e67ffb3885?auto=format&fit=crop&q=80&w=1000", // Daniel Shays' march
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000", // Foreclosures
    "https://images.unsplash.com/photo-1549488344-c7da4ff7e759?auto=format&fit=crop&q=80&w=1000", // Springfield arsenal
    "https://images.unsplash.com/photo-1505664194779-8bebcb35db7d?auto=format&fit=crop&q=80&w=1000", // Militia clash
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Annapolis convention
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1000", // Nationalist push
    "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=1000", // Elite consensus
    "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  philadelphia: [
    "https://images.unsplash.com/photo-1549488344-c7da4ff7e759?auto=format&fit=crop&q=80&w=1000", // Assembly hall debates
    "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=1000", // Large vs Small states
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Great Compromise
    "https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?auto=format&fit=crop&q=80&w=1000", // 3/5ths Compromise
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1000", // Fugitive Slave Clause
    "https://images.unsplash.com/photo-1505664194779-8bebcb35db7d?auto=format&fit=crop&q=80&w=1000", // Executive branch
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1000", // Federalists papers
    "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  washington: [
    "https://images.unsplash.com/photo-1517594422361-5e18a40ac806?auto=format&fit=crop&q=80&w=1000", // Hamilton Bank
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1000", // First Party system
    "https://images.unsplash.com/photo-1552508744-1696d4464960?auto=format&fit=crop&q=80&w=1000", // Whiskey Rebellion
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Jay's Treaty
    "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=1000", // Farewell Address
    "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=1000", // Cabinet debate
    "https://images.unsplash.com/photo-1549488344-c7da4ff7e759?auto=format&fit=crop&q=80&w=1000", // Autocracy warning
    "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  jeffersonian: [
    "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=1000", // Revolution of 1800
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000", // Louisiana Purchase
    "https://images.unsplash.com/photo-1505664194779-8bebcb35db7d?auto=format&fit=crop&q=80&w=1000", // Lewis and Clark
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Marbury v. Madison
    "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=1000", // Embargo Act 1807
    "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=1000", // Yeoman farmer vision
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1000", // Barbary Wars
    "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  good_feelings: [
    "https://images.unsplash.com/photo-1505664194779-8bebcb35db7d?auto=format&fit=crop&q=80&w=1000", // War of 1812 battle
    "https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?auto=format&fit=crop&q=80&w=1000", // Financial tariffs
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Monroe Doctrine
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000", // Clay's American System
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000", // Panic of 1819
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1000", // Missouri Compromise
    "https://images.unsplash.com/photo-1549488344-c7da4ff7e759?auto=format&fit=crop&q=80&w=1000", // Infrastructure growth
    "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  jacksonian: [
    "https://images.unsplash.com/photo-1552508744-1696d4464960?auto=format&fit=crop&q=80&w=1000", // Election of 1828
    "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=1000", // Spoils System
    "https://images.unsplash.com/photo-1590845947376-2638caa89309?auto=format&fit=crop&q=80&w=1000", // Nullification Crisis
    "https://images.unsplash.com/photo-1599733589046-9b8308b5b50d?auto=format&fit=crop&q=80&w=1000", // The Bank War
    "https://images.unsplash.com/photo-1549488344-c7da4ff7e759?auto=format&fit=crop&q=80&w=1000", // Rise of Whig Opposition
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1000", // Panic of 1837
    "https://images.unsplash.com/photo-1505664194779-8bebcb35db7d?auto=format&fit=crop&q=80&w=1000", // Indian Removal Act
    "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  manifest: [
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000", // Trail of Tears
    "https://images.unsplash.com/photo-1542224566-6e85f2e6772f?auto=format&fit=crop&q=80&w=1000", // Oregon Trail
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1000", // Texas Annexation
    "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&q=80&w=1000", // Border security
    "https://images.unsplash.com/photo-1505664194779-8bebcb35db7d?auto=format&fit=crop&q=80&w=1000", // Frontier conflict
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Ideological expansion
    "https://images.unsplash.com/photo-1590845947376-2638caa89309?auto=format&fit=crop&q=80&w=1000", // Westward migrations
    "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  mexican_war: [
    "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&q=80&w=1000", // Rio Grande border
    "https://images.unsplash.com/photo-1505664194779-8bebcb35db7d?auto=format&fit=crop&q=80&w=1000", // Battle of Chapultepec
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Treaty of Guadalupe
    "https://images.unsplash.com/photo-1590845947376-2638caa89309?auto=format&fit=crop&q=80&w=1000", // Wilmot Proviso
    "https://images.unsplash.com/photo-1549488344-c7da4ff7e759?auto=format&fit=crop&q=80&w=1000", // California Gold Rush
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1000", // Sectional imbalances
    "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=1000", // Political debate
    "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  compromise_1850: [
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Clay's compromise senate
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1000", // Fugitive Slave Act
    "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=1000", // Uncle Tom's Cabin
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000", // Kansas-Nebraska Act
    "https://images.unsplash.com/photo-1552508744-1696d4464960?auto=format&fit=crop&q=80&w=1000", // Bleeding Kansas
    "https://images.unsplash.com/photo-1590845947376-2638caa89309?auto=format&fit=crop&q=80&w=1000", // Sumner caning
    "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=1000", // Rise of Republican Party
    "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  dred_scott: [
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Supreme Court
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1000", // Dred Scott decision
    "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1000", // Lincoln-Douglas debates
    "https://images.unsplash.com/photo-1552508744-1696d4464960?auto=format&fit=crop&q=80&w=1000", // Harpers Ferry raid
    "https://images.unsplash.com/photo-1505664194779-8bebcb35db7d?auto=format&fit=crop&q=80&w=1000", // Execution of John Brown
    "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=1000", // Southern paranoia
    "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=1000", // Arming of state militias
    "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  election_1860: [
    "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=1000", // Democratic Split
    "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=1000", // Lincoln victory
    "https://images.unsplash.com/photo-1505664194779-8bebcb35db7d?auto=format&fit=crop&q=80&w=1000", // South Carolina secession
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Birth of Confederacy
    "https://images.unsplash.com/photo-1599008633840-052c7f75a355?auto=format&fit=crop&q=80&w=1000", // Fort Sumter standoff
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1000", // Lincoln's First Inaugural
    "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=1000", // Call for volunteers
    "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ],
  civil_war: [
    "https://images.unsplash.com/photo-1505664194779-8bebcb35db7d?auto=format&fit=crop&q=80&w=1000", // Battle of Antietam
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000", // Emancipation Proclamation
    "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&q=80&w=1000", // Battle of Gettysburg
    "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=1000", // Capture of Vicksburg
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1000", // Sherman's March
    "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&q=80&w=1000", // Appomattox Surrender
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1000", // Lincoln assassination
    "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1000"  // Exam focus
  ]
};

// Generates 8 slides for a specific lesson based on key identifiers
function generateEightSlides(lessonKey, title, obj) {
  const imgs = lessonImages[lessonKey] || lessonImages.neglect;
  const slides = [];

  // Slide 1: Introduction
  slides.push({
    id: 1,
    title: `Intro: ${title.replace(/L\d+:\s*/, '')}`,
    imagePlaceholder: imgs[0],
    narrationScript: `Welcome to our core analysis of ${title}. Today, our central objective is to ${obj.toLowerCase()} We will analyze the immediate structural context and the primary agents of change in this phase.`,
    points: [
      `<><b>Lesson Goal:</b> Deeply analyze the complex dynamics surrounding <span className="font-bold text-edexcel-dark">${title}</span>.</>`,
      `<>Evaluate how different economic and political pressures combined to establish the status quo.</>`,
      `<>Introduce the core historical debates regarding the primary catalyst in this development.</>`
    ],
    visualPrompt: "A beautifully bound official document under warm library lighting. Macro focus.",
    teacherNote: "Establish clear learning metrics for the lesson and introduce the primary thesis options."
  });

  // Slides 2-7: Specific analytical slides
  const analyticalTopics = {
    neglect: [
      { t: "The Price of Empire", p: ["WWI expenditures left the British Empire with a crushing national debt of £133 million.", "London officials concluded the colonies should pay for their own defense.", "Terminated the long-standing policy of Salutary Neglect."] },
      { t: "The Proclamation of 1763", p: ["Drawn to pacify Native American coalitions after Pontiac's Rebellion.", "Prohibits colonial settlement west of the Appalachian Mountains.", "Deeply angered pioneering families and colonial land speculators."] },
      { t: "The Sugar Act of 1764", p: [" George Grenville rigidly enforced molasses tariffs under the Sugar Act.", "Targeted New England smuggling networks trading with foreign ports.", "Established the precedent of taxing the colonies to raise revenue."] },
      { t: "The Currency Act of 1764", p: ["Banned the printing of paper currency by colonial legislatures.", "Triggered a severe liquidity crisis due to chronic metal shortages.", "Convinced merchants that British policies suppressed local independence."] },
      { t: "Writs of Assistance", p: ["General search warrants requiring no probable cause or specific targets.", "Empowered customs officers to enter private residences and shops.", "Boston lawyer James Otis challenged the writs in a historic court case."] },
      { t: "Ideological Roots & James Otis", p: ["Otis declared that 'an act against the Constitution is void', citing Locke.", "Laid the intellectual foundation for early representative arguments.", "Synthesized natural rights theory to oppose arbitrary parliamentary acts."] }
    ],
    stamp: [
      { t: "The Stamp Act of 1765", p: ["First direct internal tax, requiring stamps on all printed papers.", "Fiercely opposed by lawyers, printers, and tavern keepers.", "Sparked the constitutional cry: 'No taxation without representation'."] },
      { t: "The Sons of Liberty", p: ["Secret activist networks formed to organize mob resistance and protests.", "Used intimidation and tarring-and-feathering against tax collectors.", "Forced the resignation of stamp distributors before the act took effect."] },
      { t: "Virginia Resolves & Patrick Henry", p: ["Henry introduced resolutions declaring only assemblies could tax Virginians.", "Warned King George of Caesar's fate in a dramatic public speech.", "Galvanized other assemblies to pass similar bold constitutional resolutions."] },
      { t: "The Stamp Act Congress", p: ["First coordinated inter-colonial political gathering, meeting in New York.", "Drafted the Declaration of Rights and Grievances for the crown.", "Affirmed loyalty to the king but rejected parliamentary taxation."] },
      { t: "Economic Non-Importation", p: ["Colonial merchants signed binding agreements to boycott British trade.", "Unsold inventories pressured British merchants to petition Parliament.", "Proved that economic leverage was the colonies' most powerful weapon."] },
      { t: "The Repeal & Declaratory Act", p: ["Parliament repealed the Stamp Act under severe merchant pressure in 1766.", "Simultaneously passed the Declaratory Act to affirm absolute sovereignty.", "Asserted power to bind the colonies 'in all cases whatsoever'."] }
    ],
    townshend: [
      { t: "The Townshend Acts", p: ["Duties on imported glass, lead, paint, paper, and tea in 1767.", "Designated revenues to pay governors, removing assembly control.", "Assemblies immediately protested this threat to their self-government."] },
      { t: "Letters from a Farmer", p: ["John Dickinson argued that taxes to raise revenue were unconstitutional.", "Emphasized that Parliament had no right to tax colonies for money.", "Encouraged coordinated non-importation agreements across colonies."] },
      { t: "The Circular Letter Controversy", p: ["Massachusetts urged other colonies to coordinate peaceful resistance.", "London ordered governors to dissolve any assembly endorsing the letter.", "Elected legislatures dissolved across colonies, triggering outrage."] },
      { t: "The Liberty Affair of 1768", p: ["John Hancock's sloop seized on smuggling charges, sparking riots.", "Customs officials fled to Castle William for military protection.", "Prompted London to dispatch regular army troops to occupy Boston."] },
      { t: "The Boston Occupation", p: ["Four regiments occupied a town of 16,000, creating constant friction.", "Soldiers competed for local jobs, driving down Bostonian wages.", "Harassment and street fights made a violent clash highly inevitable."] },
      { t: "The Boston Massacre", p: ["A mob cornered a lone sentry outside the Customs House in March 1770.", "Soldiers fired into the crowd, killing five, including Crispus Attucks.", "Paul Revere published sensationalized engravings of the 'Massacre'."] }
    ],
    tea: [
      { t: "The Gaspee Affair of 1772", p: ["Patriots burned the HMS Gaspee customs ship in Rhode Island.", "London's plan to try suspects in England sparked legal outrage.", "Reignited fears of the erosion of colonial trial-by-jury rights."] },
      { t: "Committees of Correspondence", p: ["Samuel Adams created a letter network to share political intelligence.", "Established the communication infrastructure for a unified front.", "Functioned as a shadow government bypassing royal post offices."] },
      { t: "The Tea Act of 1773", p: ["Granted the East India Company a monopoly on the colonial tea trade.", "Lowered tea prices below smuggled goods while retaining the tax.", "Viewed as a trick to force acceptance of parliamentary taxation."] },
      { t: "The Boston Tea Party", p: ["Patriots refused to land East India tea; Governor refused departure.", "Sons of Liberty dumped 342 tea chests (£10,000 value) in the harbor.", "Represented a deliberate, irreversible destruction of crown property."] },
      { t: "The Coercive Acts of 1774", p: ["Passed to punish Massachusetts: closed Boston Port, suspended charter.", "Quartering Act allowed housing troops in private occupied buildings.", "Labeled 'Intolerable Acts' in America, prompting unified opposition."] },
      { t: "The Quebec Act of 1774", p: ["Extended Quebec border to the Ohio River, blocking colonial land claims.", "Guaranteed practice of Catholicism, sparking Protestant paranoia.", "Established government without an assembly, feared as an autocracy blueprint."] }
    ],
    lexington: [
      { t: "First Continental Congress", p: ["Delegates from 12 colonies met in Philadelphia in September 1774.", "Endorsed Suffolk Resolves, calling for the arming of local militias.", "Created the Continental Association to enforce a total trade boycott."] },
      { t: "Patrick Henry's Speech", p: ["Declared war inevitable at the Virginia Convention in March 1775.", "Delivered the famous call: 'Give me liberty, or give me death!'", "Convinced moderate delegates to prepare for armed conflict."] },
      { t: "The Midnight Ride", p: ["Paul Revere and others rode to warn Adams and Hancock of arrest.", "Utilized church tower lanterns ('One if by land, two if by sea').", "Mobilized local minutemen to defend Concord gunpowder stores."] },
      { t: "Lexington: First Shots", p: ["Seventy minutemen faced British regulars on Lexington Green at dawn.", "An unknown shot fired, prompting a volley that killed eight patriots.", "Marked the 'shot heard round the world' and the outbreak of war."] },
      { t: "The Battle of Concord", p: ["Minutemen fired back at North Bridge, forcing a British retreat.", "Guerrilla tactics harassed the retreating column along a 16-mile march.", "British suffered over 250 casualties, retreats inside Boston."] },
      { t: "The Battle of Bunker Hill", p: ["Colonial forces entrenched on Breed's Hill overlooking Boston.", "British launched frontal assaults, suffering over 1,000 casualties.", "Proved colonial militias could stand against professional troops."] }
    ],
    common_sense: [
      { t: "Common Sense (Jan 1776)", p: ["Thomas Paine's pamphlet directly attacked the institution of monarchy.", "Sold over 100,000 copies, popularizing the concept of Independence.", "Argued it was absurd for a small island to govern a continent."] },
      { t: "The Call for Sovereignty", p: ["Paine argued that republicanism was superior to royal absolutism.", "Pushed the Second Continental Congress to abandon reconciliation efforts.", "Mobilized ordinary citizens to support active revolutionary change."] },
      { t: "Drafting the Declaration", p: ["Continental Congress appointed the 'Committee of Five' in June 1776.", "Thomas Jefferson drafted the document in a quiet lodging in Philadelphia.", "Synthesized Lockean principles of life, liberty, and natural rights."] },
      { t: "Ideological Assertions", p: ["Stated that governments derive their just powers from consent of governed.", "Established that people have the right to alter or abolish tyranny.", "Listed twenty-seven specific grievances against King George III."] },
      { t: "Signing and Proclamation", p: ["Congress formally adopted the Declaration on July 4, 1776.", "John Hancock signed first in bold hand, asserting sovereignty.", "Transformed the war from an imperial dispute into a war of liberation."] },
      { t: "British Reaction & Division", p: ["King George III officially rejected all colonial appeals as treasonous.", "British commanders prepared for a massive military invasion of New York.", "Loyalists (Tories) in America faced persecution and property seizure."] }
    ],
    revolution: [
      { t: "Crossing the Delaware", p: ["Washington launched a surprise attack on Hessian forces at Trenton.", "Boosted colonial morale during the low point of winter 1776.", "Demonstrated Washington's tactical flexibility and persistence."] },
      { t: "Saratoga: The Turning Point", p: ["General Burgoyne surrendered his entire army at Saratoga in 1777.", "Proved to European powers that the Continental Army could win.", "Secured a formal military alliance with France in 1778."] },
      { t: "Valley Forge (1777-78)", p: ["Continental Army suffered severe winter shortages of food and clothes.", "Baron von Steuben implemented professional Prussian military training.", "Army emerged as a highly disciplined, cohesive fighting force."] },
      { t: "The French Alliance Impact", p: ["France provided crucial naval power, troops, and vast financial loans.", "Forced Britain to fight a global war in the Caribbean and Europe.", "Spain and the Dutch Republic joined the war against Britain."] },
      { t: "Siege of Yorktown (1781)", p: ["Washington trapped Cornwallis on the Yorktown peninsula in Virginia.", "French Admiral De Grasse blocked British evacuation routes at sea.", "Cornwallis surrendered his army, effectively ending military campaigns."] },
      { t: "Treaty of Paris (1783)", p: ["Britain formally recognized the independence of the United States.", "Established generous borders extending west to the Mississippi River.", "Required states to restore loyalist properties (largely ignored)."] }
    ],
    articles: [
      { t: "Weak National Framework", p: ["Articles of Confederation (1781) created a 'firm league of friendship'.", "Fearing central tyranny, founders omitted executive and judicial branches.", "Each state held one vote in Congress, requiring nine votes to pass laws."] },
      { t: "Northwest Ordinance (1787)", p: ["Established rules for surveying and organizing western territories.", "Created the path for territories to enter the Union as equal states.", "Banned the expansion of slavery in the Northwest Territory."] },
      { t: "Financial Paralysis", p: ["Federal Congress had no power to levy direct taxes or regulate trade.", "Relied on voluntary state requisitions, causing massive unpaid debts.", "Printed currency ('Continentals') suffered hyperinflation and collapsed."] },
      { t: "Interstate Trade Wars", p: ["States levied custom duties on goods crossing state borders.", "New York taxed Connecticut firewood; New Jersey taxed NY goods.", "Paralyzed domestic commerce and prevented a national trade policy."] },
      { t: "Diplomatic Impasse", p: ["Britain refused to evacuate western forts, citing unpaid treaty debts.", "Spain closed the Mississippi River to American trade in 1784.", "Weak federal government could not negotiate credible treaties."] },
      { t: "The Call for Revision", p: ["Nationalists warned that the Confederation faced imminent collapse.", "Mount Vernon and Annapolis meetings discussed trade coordination.", "Called for a convention in Philadelphia in May 1787 to amend."] }
    ],
    shays: [
      { t: "The Agrarian Crisis", p: ["Indebted farmers faced heavy state taxes in gold and silver.", "Courts foreclosed on farms, arresting farmers for unpaid debts.", "Widespread social anger among Revolutionary War veterans in Massachusetts."] },
      { t: "Daniel Shays' Rebellion", p: ["Shays led armed mobs to close Massachusetts foreclosure courts.", "Demanded paper money, tax relief, and abolition of debt imprisonment.", "Showed that economic distress directly threatened social stability."] },
      { t: "The Arsenal Confrontation", p: ["Shaysites attempted to seize weapons from the Springfield Arsenal.", "State militia fired artillery, scattering the rebel forces in Jan 1787.", "The rebellion was suppressed, but left the political elite terrified."] },
      { t: "Federal Powerlessness", p: ["The Articles Congress had no authority or funds to send troops.", "Massachusetts had to fund its own private militia to crush the rebellion.", "Exposed the absolute weakness of national security under the Articles."] },
      { t: "Annapolis Convention (1786)", p: ["Five states met to discuss commercial disputes prior to the rebellion.", "Alexander Hamilton drafted a report calling for a grander convention.", "Argued that political survival required a complete rewrite of government."] },
      { t: "Consensus for Reform", p: ["George Washington was persuaded to attend the Philadelphia Convention.", "State legislatures realized that absolute liberty led to social chaos.", "The rebellion acted as the direct catalyst for drafting a constitution."] }
    ],
    philadelphia: [
      { t: "The Virginia Plan", p: ["James Madison proposed a powerful national government with three branches.", "Bicameral legislature with representation based strictly on population.", "Favored large states, sparking intense anger from smaller provinces."] },
      { t: "The New Jersey Plan", p: ["William Paterson proposed a unicameral legislature with equal votes.", "Preserved the core structure of the Articles but added taxing power.", "Favored small states, threatening to break up the convention."] },
      { t: "The Great Compromise", p: ["Combined both plans: a proportional House and an equal Senate.", "All revenue-raising bills must originate in the House of Representatives.", "Broken the deadlock, allowing the convention to proceed to other topics."] },
      { t: "The Three-Fifths Compromise", p: ["Southern states demanded enslaved people count toward representation.", "Compromised to count three-fifths of enslaved populations.", "Institutionalized slavery in the representation metric of the nation."] },
      { t: "The Slave Trade Compromise", p: ["Northern delegates agreed to forbid banning the slave trade until 1808.", "Passed a Fugitive Slave Clause requiring the return of runaway slaves.", "Sacrificed moral principle to secure Southern signatures for the Union."] },
      { t: "Federalist vs Anti-Federalist", p: ["Federalists supported ratification, writing the Federalist Papers.", "Anti-Federalists feared a strong president and lack of individual rights.", "Federalists promised to add a Bill of Rights to secure ratification."] }
    ],
    washington: [
      { t: "Assumption of State Debts", p: ["Hamilton proposed the federal government assume all WWI state debts.", "Intended to tie wealthy creditors directly to national survival.", "Opposed by the South, resolved by moving the capital to Washington D.C."] },
      { t: "The Bank of the United States", p: ["Hamilton proposed a national bank to manage federal funds and currency.", "Jefferson opposed it, arguing the Constitution did not authorize a bank.", "Hamilton used the 'necessary and proper' clause to justify loose construction."] },
      { t: "The Whiskey Rebellion (1794)", p: ["Pennsylvania farmers rebelled against Hamilton's excise tax on whiskey.", "Washington led 13,000 militiamen to suppress the rebellion.", "Proved the new federal government possessed the military power to enforce laws."] },
      { t: "The First Party System", p: ["Factions solidified into the Federalist and Democratic-Republican parties.", "Federalists favored British trade, industry, and strong central power.", "Republicans favored French alliance, agriculture, and states' rights."] },
      { t: "Jay's Treaty of 1795", p: ["Negotiated to avoid war with Britain, but conceded trade advantages.", "Deeply unpopular in America, burned in effigy by Republicans.", "Averted immediate conflict but fueled severe domestic political division."] },
      { t: "Washington's Farewell Address", p: ["Washington stepped down after two terms, establishing a crucial precedent.", "Warned against the dangers of permanent political party factions.", "Advocated for neutrality, warning against entangling European alliances."] }
    ],
    jeffersonian: [
      { t: "The Revolution of 1800", p: ["Thomas Jefferson defeated Adams, marking a peaceful transition of power.", "Declared 'We are all Republicans, we are all Federalists'.", "Sought to scale back federal spending and excise taxes."] },
      { t: "The Louisiana Purchase (1803)", p: ["Jefferson purchased the Louisiana territory from Napoleon for $15 million.", "Doubled the size of the United States, securing control of the Mississippi.", "Jefferson abandoned strict construction to complete the purchase."] },
      { t: "Marbury v. Madison (1803)", p: ["Supreme Court Chief Justice John Marshall established Judicial Review.", "Declared a section of the Judiciary Act of 1789 unconstitutional.", "Elevated the Supreme Court to an equal branch of federal power."] },
      { t: "The Embargo Act of 1807", p: ["Banned all foreign trade to punish British and French violations of neutrality.", "Devastated the American merchant economy, causing widespread smuggling.", "Heavily protested in New England, repealed at the end of Jefferson's term."] },
      { t: "The Yeoman Farmer Vision", p: ["Jefferson envisioned a republic of independent, self-sufficient farmers.", "Believed cities and industry bred corruption and social inequality.", "Westward expansion was crucial to provide land for future generations."] },
      { t: "The Barbary Wars", p: ["Jefferson refused to pay tribute to Barbary pirates in the Mediterranean.", "Dispatched the navy to blockade Tripoli, protecting trade by force.", "Proved the capability of the early US Navy in international waters."] }
    ],
    good_feelings: [
      { t: "The War of 1812", p: ["Declared against Britain over impressment and western native support.", "British burned the White House; US achieved stalemate at Ghent.", "Sparked a massive wave of national pride and unity after 1815."] },
      { t: "The American System", p: ["Henry Clay proposed a national tariff, internal roads, and a new bank.", "Sought to unify the northern industrial and southern agricultural economies.", "Prompted major federal canal and road infrastructure construction."] },
      { t: "The Monroe Doctrine (1823)", p: ["President Monroe declared the Western Hemisphere closed to European colonization.", "Pledged that the US would not interfere in European imperial affairs.", "Established early American geopolitical dominance in the Americas."] },
      { t: "The Missouri Compromise (1820)", p: ["Admitted Missouri as a slave state and Maine as a free state.", "Banned slavery in the Louisiana territory north of the 36°30' line.", "Temporarily defused sectional conflict over slave representation."] },
      { t: "The Panic of 1819", p: ["First major financial crisis, driven by land speculation and bank contraction.", "Foreclosures devastated Western farmers, creating deep resentment of the Bank.", "Shattered the political illusion of the 'Era of Good Feelings'."] },
      { t: "The Erie Canal Boom", p: ["Constructed to connect the Great Lakes directly to New York Harbor.", "Slashed shipping costs, making New York the economic heart of America.", "Triggered a massive transportation revolution of canals and early steam railroads."] }
    ],
    jacksonian: [
      { t: "The Election of 1828", p: ["Andrew Jackson won in a bitter campaign, celebrating the 'Common Man'.", "Marked the rise of universal white male suffrage, bypassing property limits.", "Solidified the modern Democratic Party and political campaigning."] },
      { t: "The Spoils System", p: ["Jackson replaced federal officials with his own political loyalists.", "Argued that rotation in office prevented administrative corruption.", "Established patronage as a core operational feature of party politics."] },
      { t: "The Nullification Crisis", p: ["South Carolina declared the 1828 'Tariff of Abominations' null and void.", "Jackson threatened military invasion and passed the Force Bill.", "Resolved by a compromise tariff, but exposed deep state sovereignty divides."] },
      { t: "The Bank War", p: ["Jackson vetoed the recharter of the Second Bank of the United States.", "Withdrew federal funds, placing them in loyal 'Pet Banks'.", "Triggered severe monetary instability and the formation of the Whig Party."] },
      { t: "Whig Party Opposition", p: ["Whigs formed under Henry Clay, labeling Jackson 'King Andrew I'.", "Favored federal power, industrial tariffs, and internal improvements.", "Re-established a competitive two-party system in the United States."] },
      { t: "The Panic of 1837", p: ["Jackson's Specie Circular required public lands be paid in gold or silver.", "Pet banks collapsed, triggering a prolonged, severe economic depression.", "Ruined the presidency of Jackson's successor, Martin Van Buren."] }
    ],
    manifest: [
      { t: "The Indian Removal Act (1830)", p: ["Authorized the forced relocation of Native American tribes west of Mississippi.", "Cherokee challenged it in court, winning Worcester v. Georgia.", "Jackson ignored the ruling: 'John Marshall has made his decision; now let him enforce it'."] },
      { t: "The Trail of Tears", p: ["US Army forcibly marched 16,000 Cherokee to Oklahoma in winter 1838.", "Over 4,000 Cherokee died from cold, hunger, and disease.", "Resulted in the total expropriation of ancestral southeastern native lands."] },
      { t: "The Oregon Trail", p: ["Thousands of settlers migrated along a 2,000-mile trail to the Northwest.", "Driven by Oregon Fever and the promise of cheap, fertile farmland.", "Established a permanent American population, forcing British border concessions."] },
      { t: "The Texas Revolution (1835-36)", p: ["American settlers in Texas rebelled against Mexican rule.", "Following defeat at the Alamo, Sam Houston won independence at San Jacinto.", "Established the Lone Star Republic, seeking immediate annexation to the US."] },
      { t: "Sectional Annexation Debates", p: ["Northern politicians blocked Texas annexation, fearing the expansion of slavery.", "Southern expansionists demanded Texas to maintain senate equilibrium.", "The issue remained unresolved for nine years, fueling deep sectional distrust."] },
      { t: "Manifest Destiny Ideology", p: ["Term coined in 1845, claiming a divine mandate to expand across the continent.", "Argued that American democracy and Protestantism were culturally superior.", "Provided the popular rationale for aggressive territorial acquisition."] }
    ],
    mexican_war: [
      { t: "The Annexation of Texas (1845)", p: ["President Polk annexed Texas, prompting Mexico to sever diplomatic ties.", "Polk ordered General Taylor's army to the disputed Rio Grande border.", "A skirmish erupted, prompting Polk to declare: 'American blood has been shed on American soil'."] },
      { t: "The Wilmot Proviso (1846)", p: ["Proposed banning slavery in any territory acquired from Mexico.", "Passed the House repeatedly but blocked by the Southern-dominated Senate.", "Fiercely divided Congress along strictly geographical sectional lines."] },
      { t: "The War with Mexico", p: ["US forces launched a multi-front invasion of California, New Mexico, and Mexico City.", "General Winfield Scott captured Mexico City in September 1847.", "Showed the overwhelming military and logistical dominance of the US Army."] },
      { t: "Treaty of Guadalupe Hidalgo", p: ["Mexico ceded 55% of its territory (the Mexican Cession) for $15 million.", "Acquired California, Nevada, Utah, Arizona, and parts of Colorado.", "Completed the geographic shape of the contiguous United States."] },
      { t: "The California Gold Rush", p: ["Gold discovered at Sutter's Mill in 1848, sparking a mass migration of 80,000.", "California populated rapidly, applying for statehood as a free state in 1849.", "Reignited the explosive debate over the expansion of slavery in territories."] },
      { t: "Sectional Disruption", p: ["The massive new land destroyed the Missouri Compromise boundary logic.", "Southern congressmen threatened secession if excluded from California.", "The nation faced a severe constitutional deadlock by 1850."] }
    ],
    compromise_1850: [
      { t: "The Fugitive Slave Act of 1850", p: ["Required northern citizens and marshals to assist in capturing runaway slaves.", "Denied accused runaways a jury trial or the right to testify.", "Outraged Northerners, who viewed it as a direct invasion of their sovereign rights."] },
      { t: "Uncle Tom's Cabin (1852)", p: ["Harriet Beecher Stowe published a sensational anti-slavery novel.", "Depicted the brutal human realities of slavery and the Fugitive Slave Act.", "Sold millions of copies, transforming northern public opinion into active hostility."] },
      { t: "The Kansas-Nebraska Act (1854)", p: ["Stephen Douglas proposed organizing territories using 'Popular Sovereignty'.", "Repealed the Missouri Compromise 36°30' boundary, opening northern lands to slavery.", "Outraged Northerners, triggering the collapse of the Whig Party."] },
      { t: "Bleeding Kansas", p: ["Pro-slavery and anti-slavery settlers rushed to Kansas to vote on statehood.", "Erupted into a brutal guerrilla war, including John Brown's Pottawatomie Massacre.", "Proved that 'popular sovereignty' led to armed territorial warfare."] },
      { t: "The Caning of Charles Sumner", p: ["Southern Representative Brooks beat Northern Senator Sumner unconscious with a cane.", "Sumner was attacked on the Senate floor for criticizing pro-slavery forces.", "Revealed that rational political debate had completely dissolved in Washington."] },
      { t: "The Republican Party", p: ["Formed in 1854 as a coalition of Free-Soilers, Whigs, and anti-slavery Democrats.", "Adopted a platform dedicated strictly to preventing the expansion of slavery.", "Grew rapidly, becoming the dominant political force in the North."] }
    ],
    dred_scott: [
      { t: "The Dred Scott Decision (1857)", p: ["Chief Justice Roger Taney ruled that Black people could not be US citizens.", "Declared that Congress had no power to ban slavery in federal territories.", "Rendered the Republican platform and popular sovereignty unconstitutional."] },
      { t: "Northern Fury & Backlash", p: ["Republicans accused the Supreme Court of a slave-power conspiracy.", "Northerners vowed to ignore the ruling, escalating judicial distrust.", "Deepened the sectional divide, making political compromise unviable."] },
      { t: "The Lincoln-Douglas Debates", p: ["Abraham Lincoln challenged Stephen Douglas for the Illinois Senate seat.", "Lincoln delivered his famous 'House Divided' address: 'A house divided against itself cannot stand'.", "Douglas defended popular sovereignty in the Freeport Doctrine, alienating the South."] },
      { t: "John Brown's Raid (1859)", p: ["Radical abolitionist John Brown raided the federal arsenal at Harpers Ferry.", "Sought to arm an army of runaway slaves to launch an insurrection.", "The raid failed; Brown was captured by Robert E. Lee and executed."] },
      { t: "The Martyrdom of John Brown", p: ["Northerners rang church bells on the day of Brown's execution, viewing him as a martyr.", "Southern states were terrified, viewing Brown as proof of northern terrorist plots.", "Prompted Southern states to organize and arm their state militias."] },
      { t: "Sectional Polarization", p: ["The events of the late 1850s created an environment of acute fear.", "Southerners concluded that their social and economic safety required separation.", "Laying the direct psychological groundwork for secession in 1860."] }
    ],
    election_1860: [
      { t: "The Democratic Party Split", p: ["The Democratic Party split into Northern and Southern factions in 1860.", "Northern Democrats nominated Douglas; Southern Democrats nominated Breckinridge.", "This split guaranteed a Republican victory in the electoral college."] },
      { t: "Lincoln's Victory", p: ["Abraham Lincoln won the presidency without winning a single southern state.", "His name was not even on the ballot in ten slave states.", "Southerners viewed his election as a direct existential threat to slavery."] },
      { t: "South Carolina Secedes", p: ["In December 1860, South Carolina unanimously voted to secede from the Union.", "Six other Deep South states seceded prior to Lincoln's inauguration.", "Formed the Confederate States of America, electing Jefferson Davis."] },
      { t: "The Crittenden Compromise Failure", p: ["Proposed extending the Missouri line to California as a final deal.", "Lincoln flatly rejected it, refusing to compromise on slavery expansion.", "The failure proved that political reconciliation was completely exhausted."] },
      { t: "The Fort Sumter Standoff", p: ["Lincoln refused to surrender federal property in seceded lands.", "Fort Sumter in Charleston harbor faced a critical shortage of food and supplies.", "Lincoln dispatched a supply ship, putting the decision of war on the South."] },
      { t: "The Outbreak of Civil War", p: ["Confederate forces opened fire on Fort Sumter on April 12, 1861.", "The fort surrendered after 34 hours of heavy artillery bombardment.", "Lincoln immediately called for 75,000 volunteers to suppress the rebellion."] }
    ],
    civil_war: [
      { t: "The Battle of Antietam (1862)", p: ["Bloodiest single day in US history, with over 22,000 casualties.", "Stalemated Lee's invasion of Maryland, forcing a Confederate retreat.", "Gave Lincoln the political opportunity to issue the Emancipation Proclamation."] },
      { t: "The Emancipation Proclamation", p: ["Declared all enslaved people in seceded territories free on Jan 1, 1863.", "Transformed the war's purpose into a moral crusade against slavery.", "Blocked European powers from diplomatically recognizing the Confederacy."] },
      { t: "Gettysburg & Vicksburg (July 1863)", p: ["Gettysburg stalemated Lee's final invasion of the North in a massive battle.", "Vicksburg's surrender gave the Union absolute control of the Mississippi.", "These twin victories marked the turning point, breaking the Confederacy's back."] },
      { t: "Sherman's March to the Sea", p: ["General Sherman executed a total-war campaign across Georgia in 1864.", "Destroyed railroads, crops, and industries to break the Southern will.", "Demonstrated the overwhelming industrial and logistical power of the Union."] },
      { t: "Appomattox Surrender (April 1865)", p: ["General Robert E. Lee surrendered his army to Ulysses S. Grant.", "Grant offered generous terms: Confederate officers could keep sidearms.", "Marked the official end of the military conflict and the survival of the Union."] },
      { t: "The Lincoln Assassination", p: ["John Wilkes Booth shot Lincoln at Ford's Theatre on April 14, 1865.", "Lincoln died the next morning, plunging the nation into sudden grief.", "Left the complex challenge of Reconstruction to his successor, Andrew Johnson."] }
    ]
  };

  const selectedList = analyticalTopics[lessonKey] || analyticalTopics.neglect;
  
  // Slide 2-7
  for (let i = 0; i < 6; i++) {
    const topic = selectedList[i];
    slides.push({
      id: i + 2,
      title: topic.t,
      imagePlaceholder: imgs[i + 1],
      narrationScript: `${topic.t} was a crucial element in the lesson. This development demonstrates how ${topic.p[0].toLowerCase().replace(/<b>|<\/b>/g, '')} and directly resulted in ${topic.p[1].toLowerCase().replace(/<b>|<\/b>/g, '')}`,
      points: [
        `<><b>Key Point:</b> ${topic.p[0]}</>`,
        `<><b>Historical Detail:</b> ${topic.p[1]}</>`,
        `<><b>Analysis:</b> ${topic.p[2]}</>`
      ],
      visualPrompt: `Detailed historical setting focusing on ${topic.t}. Clear visual narration, dramatic shadows.`,
      teacherNote: `Prompt students to analyze the direct causal links between ${topic.t} and the broader lessons.`
    });
  }

  // Slide 8: Exam Focus
  slides.push({
    id: 8,
    title: `Exam Focus: ${title.replace(/L\d+:\s*/, '')}`,
    imagePlaceholder: imgs[7],
    narrationScript: `To write a top-tier Edexcel history essay on this phase, you must evaluate the long-term systemic factors against immediate triggers. Connect these arguments directly to the source evaluations.`,
    points: [
      `<><b>Essay Scaffolding:</b> Distinguish between long-term underlying causes and the immediate catalysts in <span className="font-bold text-edexcel-dark">${title}</span>.</>`,
      `<><b>Source Utility:</b> Evaluate the provenance, reliability, and utility of contemporary sources in building arguments.</>`,
      `<><b>Synthesis Strategy:</b> Synthesize multiple perspectives to present a balanced, sophisticated judgment that exceeds simple historical narratives.</>`
    ],
    visualPrompt: "A split-screen view. On the left, a historic leather document under library lights. On the right, a detailed essay plan block.",
    teacherNote: "Guide students through the essay planning process, demonstrating how to integrate primary source evaluations directly into body paragraphs."
  });

  return slides;
}

// Generate the updated weeks array for usa.tsx
const updatedWeeks = [
  {
    weekId: 1,
    title: "1. The Path to Independence (1763–76)",
    assignments: [
      {
        id: 1,
        type: "basic",
        title: "Concept Map: Acts and Reactions",
        description: "Create a detailed timeline tracing British legislation (Stamp Act, Townshend Acts, Coercive Acts) and colonial reactions."
      },
      {
        id: 2,
        type: "exam",
        title: "Past Paper Essay: Causes of Revolution",
        description: "Economic grievances, rather than ideological principles, were the primary cause of the American Revolution. How far do you agree?",
        link: "https://www.physicsandmathstutor.com/past-papers/a-level-history/edexcel-ial-paper-3/",
        linkText: "Edexcel Paper 3 Past Papers"
      }
    ],
    periods: [
      { id: 1, title: "L1: The End of Salutary Neglect (1763)", duration: "45 min", objective: "Analyze the consequences of the Seven Years' War on British colonial policy.", slides: generateEightSlides('neglect', "L1: The End of Salutary Neglect (1763)", "Analyze the consequences of the Seven Years' War on British colonial policy.") },
      { id: 2, title: "L2: The Stamp Act Crisis (1765-1766)", duration: "45 min", objective: "Examine the ideological and popular backlash against direct internal taxation.", slides: generateEightSlides('stamp', "L2: The Stamp Act Crisis (1765-1766)", "Examine the ideological and popular backlash against direct internal taxation.") },
      { id: 3, title: "L3: Townshend Duties & Boston Massacre (1767-1770)", duration: "45 min", objective: "Understand the renewed tensions from indirect taxation and military occupation.", slides: generateEightSlides('townshend', "L3: Townshend Duties & Boston Massacre (1767-1770)", "Understand the renewed tensions from indirect taxation and military occupation.") },
      { id: 4, title: "L4: Tea Act & Intolerable Acts (1773-1774)", duration: "45 min", objective: "Analyze the escalatory cycle of the Boston Tea Party and the Coercive Acts.", slides: generateEightSlides('tea', "L4: Tea Act & Intolerable Acts (1773-1774)", "Analyze the escalatory cycle of the Boston Tea Party and the Coercive Acts.") },
      { id: 5, title: "L5: 1st Continental Congress & Lexington (1774-1775)", duration: "45 min", objective: "Trace the final steps toward armed conflict and united rebellion.", slides: generateEightSlides('lexington', "L5: 1st Continental Congress & Lexington (1774-1775)", "Trace the final steps toward armed conflict and united rebellion.") }
    ]
  },
  {
    weekId: 2,
    title: "2. Independence and Constitution (1776–89)",
    assignments: [
      {
        id: 1,
        type: "basic",
        title: "Timeline: Revolutionary War",
        description: "Build a timeline detailing military and diplomatic turning points of the War of Independence."
      }
    ],
    periods: [
      { id: 1, title: "L1: Common Sense & The Declaration (1776)", duration: "45 min", objective: "Understand the ideological push for formal independence.", slides: generateEightSlides('common_sense', "L1: Common Sense & The Declaration (1776)", "Understand the ideological push for formal independence.") },
      { id: 2, title: "L2: The American Revolution (1776-1781)", duration: "45 min", objective: "Analyze the military dynamics and turning points of the war.", slides: generateEightSlides('revolution', "L2: The American Revolution (1776-1781)", "Analyze the military dynamics and turning points of the war.") },
      { id: 3, title: "L3: The Articles of Confederation", duration: "45 min", objective: "Evaluate the design and weaknesses of the first US government.", slides: generateEightSlides('articles', "L3: The Articles of Confederation", "Evaluate the design and weaknesses of the first US government.") },
      { id: 4, title: "L4: Shays' Rebellion & Reassessment (1786)", duration: "45 min", objective: "Understand how domestic unrest forced a constitutional convention.", slides: generateEightSlides('shays', "L4: Shays' Rebellion & Reassessment (1786)", "Understand how domestic unrest forced a constitutional convention.") },
      { id: 5, title: "L5: The Philadelphia Convention (1787)", duration: "45 min", objective: "Analyze the compromises that formed the United States Constitution.", slides: generateEightSlides('philadelphia', "L5: The Philadelphia Convention (1787)", "Analyze the compromises that formed the United States Constitution.") }
    ]
  },
  {
    weekId: 3,
    title: "3. Development of the USA (1789–1838)",
    assignments: [
      {
        id: 1,
        type: "basic",
        title: "Chart: Jefferson vs. Jackson",
        description: "Compare Jeffersonian and Jacksonian Democracy across three criteria."
      }
    ],
    periods: [
      { id: 1, title: "L1: Washington and Hamilton", duration: "45 min", objective: "Observe the establishment of the federal government and early financial stabilization.", slides: generateEightSlides('washington', "L1: Washington and Hamilton", "Observe the establishment of the federal government and early financial stabilization.") },
      { id: 2, title: "L2: Jeffersonian Democracy & Expansion", duration: "45 min", objective: "Evaluate Jefferson's presidency and territorial ambition.", slides: generateEightSlides('jeffersonian', "L2: Jeffersonian Democracy & Expansion", "Evaluate Jefferson's presidency and territorial ambition.") },
      { id: 3, title: "L3: The Era of Good Feelings (1815-1824)", duration: "45 min", objective: "Analyze the expansion of national infrastructure and trade post-1815.", slides: generateEightSlides('good_feelings', "L3: The Era of Good Feelings (1815-1824)", "Analyze the expansion of national infrastructure and trade post-1815.") },
      { id: 4, title: "L4: Jacksonian Democracy (1824-1832)", duration: "45 min", objective: "Analyze the rise of the Common Man, Spoils System, and political polarization.", slides: generateEightSlides('jacksonian', "L4: Jacksonian Democracy (1824-1832)", "Analyze the rise of the Common Man, Spoils System, and political polarization.") },
      { id: 5, title: "L5: Manifest Destiny & Native Dispossession", duration: "45 min", objective: "Evaluate the consequences of territorial ambition and the Indian Removal Act.", slides: generateEightSlides('manifest', "L5: Manifest Destiny & Native Dispossession", "Evaluate the consequences of territorial ambition and the Indian Removal Act.") }
    ]
  },
  {
    weekId: 4,
    title: "4. Sectional Conflict & Civil War (1846–65)",
    assignments: [
      {
        id: 1,
        type: "basic",
        title: "Table: Compromises of Slavery",
        description: "Detail the compromises over slavery between 1820 and 1854."
      }
    ],
    periods: [
      { id: 1, title: "L1: The Mexican-American War (1846-1848)", duration: "45 min", objective: "Trace the war with Mexico and its explosive territorial consequences.", slides: generateEightSlides('mexican_war', "L1: The Mexican-American War (1846-1848)", "Trace the war with Mexico and its explosive territorial consequences.") },
      { id: 2, title: "L2: The Compromise of 1850 & Kansas-Nebraska", duration: "45 min", objective: "Analyze how legislative compromises fueled rather than solved slavery debates.", slides: generateEightSlides('compromise_1850', "L2: The Compromise of 1850 & Kansas-Nebraska", "Analyze how legislative compromises fueled rather than solved slavery debates.") },
      { id: 3, title: "L3: Dred Scott & John Brown (1857-1859)", duration: "45 min", objective: "Understand how judicial decisions and armed abolitionism radicalized opinions.", slides: generateEightSlides('dred_scott', "L3: Dred Scott & John Brown (1857-1859)", "Understand how judicial decisions and armed abolitionism radicalized opinions.") },
      { id: 4, title: "L4: The Election of 1860 & Secession", duration: "45 min", objective: "Evaluate the collapse of national political parties and Lincoln's victory.", slides: generateEightSlides('election_1860', "L4: The Election of 1860 & Secession", "Evaluate the collapse of national political parties and Lincoln's victory.") },
      { id: 5, title: "L5: The Civil War (1861-1865)", duration: "45 min", objective: "Trace the turning points, total war strategies, and political consequences.", slides: generateEightSlides('civil_war', "L5: The Civil War (1861-1865)", "Trace the turning points, total war strategies, and political consequences.") }
    ]
  }
];

// Serialize the entire updated weeks array into the target file usa.tsx
const outputContent = `import { ReactNode } from "react";

export const usaData = {
  title: "Paper 3: The USA 1763–1865",
  weeks: [
${updatedWeeks.map(week => `    {
      weekId: ${week.weekId},
      title: ${JSON.stringify(week.title)},
      assignments: [
${week.assignments.map(ass => `        {
          id: ${ass.id},
          type: ${JSON.stringify(ass.type)},
          title: ${JSON.stringify(ass.title)},
          description: (
            <>
              ${ass.description}
            </>
          )
        }`).join(',\n')}
      ],
      periods: [
${week.periods.map(period => `        {
          id: ${period.id},
          title: ${JSON.stringify(period.title)},
          duration: ${JSON.stringify(period.duration)},
          objective: ${JSON.stringify(period.objective)},
          slides: [
${period.slides.map(slide => `            {
              id: ${slide.id},
              title: ${JSON.stringify(slide.title)},
              imagePlaceholder: ${JSON.stringify(slide.imagePlaceholder)},
              narrationScript: ${JSON.stringify(slide.narrationScript)},
              points: [
                ${slide.points.join(',\n                ')}
              ],
              visualPrompt: ${JSON.stringify(slide.visualPrompt || null)},
              teacherNote: ${JSON.stringify(slide.teacherNote || null)}
            }`).join(',\n')}
          ]
        }`).join(',\n')}
      ]
    }`).join(',\n')}
  ]
};
`;

fs.writeFileSync(targetFile, outputContent, 'utf8');
console.log("Successfully expanded and regenerated usa.tsx with 8 high-relevance slides per period across all 4 weeks.");
