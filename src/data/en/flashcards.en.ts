import { FlashcardItem } from '../types';

export const FLASHCARDS_EN: FlashcardItem[] = [
  // GS Cards
  {
    id: 'FC-001',
    section: 'gs',
    unitId: 'GS1',
    unitName: '2026 Current Affairs & UP Special',
    category: 'Ramsar Sites 2026',
    front: 'How many total Ramsar sites are in Uttar Pradesh as of October 2026, and which is the 14th?',
    back: 'Total **14 Ramsar sites**. 14th: **Sauj Lake (Mainpuri, 15 October 2026)**. **Suraha Tal (Ballia)** is India’s **100th** Ramsar site. First: Upper Ganga River (2005).',
    trapNote: 'Do not select the old count of 10; after 2026, UP has 14 Ramsar sites!'
  },
  {
    id: 'FC-002',
    section: 'gs',
    unitId: 'GS1',
    unitName: '2026 Current Affairs & UP Special',
    category: 'UP & Union Budget 2026–27',
    front: 'What are the size and fiscal deficit of the UP Budget 2026–27, and the fiscal deficit of the Union Budget 2026–27?',
    back: 'UP Budget: **₹9,12,696.35 crore** (Education highest at ~12.8%, Fiscal Deficit **3.0%**). Union Budget: Fiscal Deficit **4.3% of GDP**.',
    trapNote: 'UP AI Mission = ₹225 Cr; Sardar Patel Industrial Zone = ₹575 Cr.'
  },
  {
    id: 'FC-003',
    section: 'gs',
    unitId: 'GS1',
    unitName: '2026 Current Affairs & UP Special',
    category: 'Padma, Nobel & Sports 2026',
    front: 'Who won Padma Vibhushan 2026 (UP), Nobel 2026 (Physics/Literature), and what was India’s medal tally in Asian Games 2026?',
    back: 'UP Padma Vibhushan: **N. Rajam (Violin)**. Physics Nobel: **Francis Halzen**; Literature: **Anne Carson**. Asian Games 2026: **85 medals (21 Gold, 4th place)**. T20 WC 2026: India defeated New Zealand by 96 runs.',
    trapNote: 'Padma Awards 2026 total = 131 (5 Vibhushan, 13 Bhushan, 113 Shri).'
  },
  {
    id: 'FC-004',
    section: 'gs',
    unitId: 'GS2',
    unitName: 'History, Constitution, Education Laws & Geography',
    category: 'Education Constitution',
    front: 'What are the 3 Articles of the 86th Amendment (2002), RTE enforcement date, and NEP 2020 structure?',
    back: '**Art 21A** (6–14 yrs Fundamental Right), **Art 45** (0–6 yrs), **Art 51A(k)** (11th Duty). RTE 2009: enforced **1 April 2010**. NEP 2020: **5+3+3+4**, **PARAKH**.',
    trapNote: '42nd Amendment (1976) moved Education from State to Concurrent List.'
  },
  {
    id: 'FC-005',
    section: 'gs',
    unitId: 'GS3',
    unitName: 'Science, Health, Environment & ICT',
    category: 'Vitamins, Environment & ICT',
    front: 'What are the metal in B₁₂, universal donor blood group, Montreal vs. Kyoto, SWAYAM, and DIKSHA?',
    back: 'B₁₂ contains **Cobalt**, universal donor **O⁻**. Montreal (1987) = **Ozone**, Kyoto (1997) = **Greenhouse gases**. **SWAYAM** = MOOC; **DIKSHA** = School teacher portal; Star topology is most reliable.',
    trapNote: 'RAM = Volatile; ROM/EEPROM/SSD = Non-Volatile.'
  },

  // History Cards
  {
    id: 'FC-006',
    section: 'math',
    unitId: 'H1',
    unitName: 'Ancient Indian History',
    category: 'Indus Valley & Buddhist Councils',
    front: 'What are the key findings of Harappa, Mohenjo-daro, Lothal, Kalibangan, and the sequence of the four Buddhist Councils?',
    back: 'Harappa (R-37), Mohenjo-daro (Great Bath, Bronze Dancing Girl), Lothal (Dockyard), Kalibangan (Ploughed field).\nCouncils: **Rajgriha (Ajatashatru) → Vaishali (Kalashoka) → Pataliputra (Ashoka) → Kundalavana (Kanishka)**.',
    trapNote: 'Ashoka’s Kharoshthi edicts = Shahbazgarhi & Mansehra!'
  },
  {
    id: 'FC-007',
    section: 'math',
    unitId: 'H1',
    unitName: 'Ancient Indian History',
    category: 'Mauryan & Gupta Periods',
    front: 'Who/what are Prayag Prashasti, Nalanda University, Shaka Era (78 CE), and Fa-Hien/Hiuen Tsang associated with?',
    back: 'Prayag Prashasti: **Harishena (Samudragupta)**. Nalanda: **Kumaragupta I**. Shaka Era: **Kanishka (78 CE)**. Fa-Hien: **Chandragupta II**; Hiuen Tsang: **Harshavardhana**.',
    trapNote: '13th Rock Edict = Kalinga War (261 BC), decoded by James Prinsep in 1837.'
  },
  {
    id: 'FC-008',
    section: 'math',
    unitId: 'H2',
    unitName: 'Medieval Indian History',
    category: 'Sultanate & Mughal Reforms',
    front: 'What are Chalisa Dal, Dagh–Huliya, Diwan-i-Kohi, Ain-i-Dahsala, and Ashtadiggajas vs. Ashtapradhan?',
    back: 'Chalisa: **Iltutmish (created), Balban (broke)**. Dagh–Huliya: **Alauddin Khilji**. Diwan-i-Kohi: **M.B. Tughlaq**. Dahsala: **Todar Mal**. Ashtadiggajas = Krishnadevaraya’s 8 poets; Ashtapradhan = Shivaji’s 8 ministers.',
    trapNote: 'Baburnama (Tuzuk-i-Babari) was written in Chagatai Turkish, NOT Persian!'
  },
  {
    id: 'FC-009',
    section: 'math',
    unitId: 'H3',
    unitName: 'Modern India & World History',
    category: 'Land Revenue, Reforms & Acts',
    front: 'What is the difference between Permanent Settlement, Ryotwari, Mahalwari, and the Dyarchy under the 1919 vs. 1935 Acts?',
    back: 'Permanent (19%, Cornwallis), Ryotwari (51%, Munro), Mahalwari (30%, Mackenzie). **1919:** Dyarchy in provinces; **1935:** Provincial autonomy & Dyarchy at the Centre.',
    trapNote: 'Vernacular Press Act: Imposed by Lytton (1878), repealed by Ripon (1882)!'
  },
  {
    id: 'FC-010',
    section: 'math',
    unitId: 'H3',
    unitName: 'Modern India & World History',
    category: 'World History Revolutions',
    front: 'What are the French Revolution (1789), Russian Revolution (1917), and Montesquieu’s book?',
    back: 'French Revolution: **14 July 1789 (Fall of Bastille, Louis XVI)**. Montesquieu: ***The Spirit of the Laws*** (Separation of Powers). Russian Revolution: **1917 (Lenin, April Theses)**.',
    trapNote: 'Renaissance started in Florence, Italy (Dante — Divine Comedy).'
  },

  // Geography Cards
  {
    id: 'FC-011',
    section: 'math',
    unitId: 'G1',
    unitName: 'Physical Geography',
    category: 'Earth, Rocks & Earthquakes',
    front: 'What are the Moho and Gutenberg discontinuities, metamorphic rocks, and which seismic wave travels only through solids?',
    back: '**Moho:** Crust–Mantle; **Gutenberg:** Mantle–Core. Limestone→Marble, Sandstone→Quartzite, Shale→Slate, Granite→Gneiss. **S-waves** travel only through solids.',
    trapNote: 'Temperature lapse rate in Troposphere = 1°C per 165m (6.5°C/km).'
  },
  {
    id: 'FC-012',
    section: 'math',
    unitId: 'G1',
    unitName: 'Physical Geography',
    category: 'Winds & Ocean Currents',
    front: 'Which are the major warm and cold local winds and ocean currents?',
    back: '**Warm Winds:** Chinook, Foehn, Harmattan (Doctor Wind), Loo. **Cold Winds:** Mistral (France), Bora.\n**Warm Currents:** Gulf Stream, Kuroshio, Agulhas. **Cold Currents:** Labrador, Humboldt/Peru, Canary.',
    trapNote: 'Grand Bank fishery = Gulf Stream (Warm) + Labrador (Cold) near Newfoundland!'
  },
  {
    id: 'FC-013',
    section: 'math',
    unitId: 'G2',
    unitName: 'Geography of India',
    category: 'Mountains, Prayags, Soils & Minerals',
    front: 'What are South India’s highest peak, Devprayag, Regur soil, and major mineral belts?',
    back: '**Anamudi (2,695 m)** highest. **Devprayag:** Alaknanda + Bhagirathi. **Black Soil (Regur):** Cotton, self-ploughing. **Khetri:** Copper, **Koderma:** Mica, **Bailadila:** Iron ore.',
    trapNote: 'Tropic of Cancer (8 states) & IST 82.5°E (5 states) intersect in Chhattisgarh!'
  },
  {
    id: 'FC-014',
    section: 'math',
    unitId: 'G3',
    unitName: 'World Geography & Cartography',
    category: 'Longitude, Canals & Rivers Crossing Lines Twice',
    front: 'What is the time per 1° longitude, Suez–Panama canals, grasslands, and rivers crossing the three major lines twice?',
    back: '$1^\\circ = 4$ minutes ($15^\\circ = 1$ hour). Suez: Mediterranean + Red Sea. **Rivers crossing twice:** Cancer (**Mahi**), Equator (**Congo**), Capricorn (**Limpopo**). Grasslands: Prairies (US), Pampas (Argentina), Veld (South Africa).',
    trapNote: '180° International Date Line runs parallel to Bering Strait!'
  },

  // Civics Cards
  {
    id: 'FC-015',
    section: 'math',
    unitId: 'P1',
    unitName: 'Political Theory & Thinkers',
    category: 'Thinkers & Books',
    front: 'What are the major books and theories of Plato, Aristotle, Hobbes, Locke, Rousseau, Mill, Rawls, and Kautilya?',
    back: 'Plato (*Republic*), Aristotle (*Politics*), Hobbes (*Leviathan*), Locke (*Two Treatises*), Rousseau (*Social Contract* — General Will), Mill (*On Liberty*), Rawls (*Theory of Justice* — Veil of Ignorance), Kautilya (*Arthashastra* — Saptanga).',
    trapNote: 'Word "Sovereignty" first used by Jean Bodin (1576); Legal Monism = John Austin!'
  },
  {
    id: 'FC-016',
    section: 'math',
    unitId: 'P2',
    unitName: 'Indian Constitution & Governance',
    category: 'Key Articles & Amendments',
    front: 'What are Articles 108, 110, 123, 129, 352–360, and the 42nd, 44th & 52nd Amendments?',
    back: '**108:** Joint Sitting (summoned by President, chaired by Speaker); **110:** Money Bill; **123:** Ordinance; **129:** SC Court of Record. **42nd (1976):** Preamble SSI; **44th (1978):** Property Art 300A & Arts 20–21 protected in Emergency; **52nd:** 10th Schedule.',
    trapNote: 'No Joint Sitting on Money Bill (110) or Constitutional Amendment Bill (368)!'
  },
  {
    id: 'FC-017',
    section: 'math',
    unitId: 'P3',
    unitName: 'Local Self-Government & International Relations',
    category: 'Panchayati Raj & UN',
    front: 'What are the launch of Panchayati Raj, 73rd/74th Amendments, election age, UN’s 5 permanent members, and ICJ?',
    back: '2 Oct 1959 Nagaur (Rajasthan). **73rd (11th):** 29 subjects, **74th (12th):** 18 subjects; minimum age **21 years**. UN (24 Oct 1945): P5 (USA, UK, France, Russia, China); **ICJ:** The Hague (15 judges, 9 years).',
    trapNote: 'IMF & World Bank HQ = Washington D.C.; WTO/WHO/ILO = Geneva!'
  },

  // Economics Cards
  {
    id: 'FC-018',
    section: 'math',
    unitId: 'E1',
    unitName: 'Microeconomics',
    category: 'Utility, Elasticity & Markets',
    front: 'What are the TU–MU relation, Indifference Curve, Robinson elasticity formula, MC–AC relation, and Sweezy model?',
    back: 'TU maximum $\\iff MU=0$. IC convex (diminishing MRS). $MR = AR(1 - 1/e)$. **MC curve cuts AC at its minimum point.** Rectangular hyperbola demand curve has $e_d = 1$. Oligopoly kinked curve: **Paul Sweezy**.',
    trapNote: 'Giffen Goods have upward sloping demand curve; Substitute goods have positive cross elasticity!'
  },
  {
    id: 'FC-019',
    section: 'math',
    unitId: 'E2',
    unitName: 'Macroeconomics, Money & Banking',
    category: 'National Income, Multiplier & RBI',
    front: 'What are the $NNP_{FC}$ formula, Keynes multiplier $k$, Gresham’s Law, Phillips Curve, and CRR vs. SLR?',
    back: '$NNP_{FC} = GDP_{MP} - \\text{Dep} + NFIA - NIT$. $k = \\frac{1}{1-MPC} = \\frac{1}{MPS}$. Gresham: Bad money drives out good. Phillips Curve: Inflation vs. Unemployment. **CRR** kept with RBI, **SLR** kept by banks themselves.',
    trapNote: 'RBI established 1 April 1935 (Hilton Young), Nationalized 1 Jan 1949!'
  },
  {
    id: 'FC-020',
    section: 'math',
    unitId: 'E3',
    unitName: 'Indian Economy & Public Finance',
    category: 'Plans, Unemployment & Deficits',
    front: 'What are the 1st/2nd Plan models, disguised unemployment, primary deficit, GST, and WTO?',
    back: '1st Plan: Harrod–Domar; 2nd Plan: **Mahalanobis**. Agriculture has **disguised unemployment** ($MP=0$). **Primary Deficit = Fiscal Deficit − Interest Payments**. **GST:** 101st Amend., 1 July 2017. **WTO:** 1 Jan 1995 (Marrakesh).',
    trapNote: 'NABARD = 12 July 1982 (Sivaraman Committee); Malthus: Pop=GP, Food=AP!'
  }
];
