import { CommitteeHypothesis, ExamMetadata, WeightageRow } from '../types';

export const EXAM_METADATA_EN: ExamMetadata = {
  commission: 'Uttar Pradesh Education Service Selection Commission (UPESSC), Prayagraj',
  advtNo: 'Advertisement No. 07/2026',
  postName: 'Trained Graduate Teacher (TGT)',
  subjectName: 'Social Science (History, Geography, Civics, Economics) + General Knowledge',
  subjectCode: 'Social Science (Bilingual: Hindi & English)',
  totalVacancies: 'Total 17,735 posts (2,482 posts in Social Science)',
  examDates: '23 & 24 December 2026 (Target Exam: 24 December 2026)',
  admitCardDate: 'Released on 20 December 2026 (available at upessc.up.gov.in)',
  citySlipDate: 'Released on 12 December 2026 (Exam City Intimation Slip)',
  totalQuestions: 120,
  gsQuestions: 30,
  mathQuestions: 90,
  totalMarks: 360,
  correctMarks: 3,
  wrongPenalty: '−1 mark (1/3 negative marking — introduced for the first time)',
  durationMinutes: 120,
  mode: 'Offline OMR-based (Black Ballpoint Pen only)',
  interview: 'No interview (100% selection based on the 360-mark written examination)',
  tieBreaker: [
    'First preference in case of a tie: Higher percentage of marks in Graduation.',
    'Second preference: Higher percentage of marks in Training Qualification (B.Ed. or equivalent).',
    'Third preference: Older candidate by age is given preference.'
  ],
  omrRules: [
    'Use only a Black Ballpoint Pen; whitener or gel pens are strictly prohibited.',
    'Darkening two bubbles for a single question will mark the answer wrong and incur a −1 mark penalty.',
    'Unanswered questions carry 0 marks; take calculated risks only when 50–50 options can be eliminated.',
    'The question paper will be bilingual (Hindi and English).'
  ]
};

export const COMMITTEE_PROFILE_EN = {
  header: 'UPESSC 2026 Administrative & Paper-Setting Committee Profile (Prayagraj)',
  leadershipTimeline: [
    {
      period: 'September 2024 – September 2025',
      title: 'Prof. Kirti Pandey (First Chairperson)',
      detail: 'Laid the foundation of the unified UPESSC and designed the revised 120-question pattern along with the General Knowledge section.'
    },
    {
      period: 'October 2025 – November 2025',
      title: 'Ram Suchit (Acting Chairperson)',
      detail: 'Managed interim operations as senior member and advanced the Assistant Professor (Advt. 51) and TGT examination calendar.'
    },
    {
      period: 'December 2025 – Present (2026)',
      title: 'Prashant Kumar (Retd. IPS & Former DGP, Uttar Pradesh) — Current Chairperson',
      detail: 'Enforced a Zero-Tolerance Anti-Leak Protocol, AI monitoring, and rigorous fact-based evaluation through a multi-university subject-expert panel.'
    }
  ],
  paperSetterDNA: [
    'Moving away from the erstwhile UPSESSB pattern (125 subject questions, 0 negative marking), UPESSC has introduced 30 GS + 90 Social Science questions with −1/3 negative marking.',
    'In History and Civics, professors from Prayagraj/BHU/Lucknow Universities emphasize Chronology, Code Matching, and exact statements or books of political thinkers.',
    'In Geography and Economics, direct conceptual traps are built around ocean currents, local winds, the Indian monsoon, RBI monetary tools, and elasticity of demand.'
  ]
};

export const COMMITTEE_HYPOTHESES_EN: CommitteeHypothesis[] = [
  {
    id: 'H1',
    title: 'The Chronology & Matching Trap',
    subtitle: 'Missing a single fact in History or Constitution ruins the entire code',
    reasoning: 'Alongside one-liner facts, the committee frequently sets questions requiring ordering 4 events chronologically (e.g., Champaran, Non-Cooperation, Dandi March, Quit India) or matching 4 thinkers with their books.',
    actionRule: 'Keep the exact year sequence clear for every movement, Sultanate dynasty, constitutional amendment, and Five-Year Plan.'
  },
  {
    id: 'H2',
    title: 'Negative-Marking Confusion Pairs',
    subtitle: 'Swapping similar-sounding articles, currents, and theories',
    reasoning: 'Candidates lose −1 mark on look-alike pairs such as Money Bill (110) vs. Financial Bill (117), cold Labrador Current vs. warm Gulf Stream, Ryotwari vs. Mahalwari, or CRR vs. SLR.',
    actionRule: 'Revise the "Trap Alerts" of every chapter separately.'
  },
  {
    id: 'H3',
    title: 'Civics: 50–50 Balance Between Political Thinkers & Indian Constitution',
    subtitle: 'Guaranteed questions from Plato, Aristotle, Hobbes, Locke, Rousseau, Marx & Kautilya',
    reasoning: 'Relying solely on constitutional articles is not enough; 8–10 questions are assured from sovereignty (Austin), General Will (Rousseau), justice (Rawls), and Saptanga theory (Kautilya).',
    actionRule: 'Memorize the primary book and core theory of all 8 major political thinkers.'
  },
  {
    id: 'H4',
    title: 'Practical Application in Geography & Economics',
    subtitle: 'Local winds, river projects, Multiplier & National Income',
    reasoning: 'Economics features direct problems on deriving NNP (FC) from GDP, Keynes’ multiplier k = 1/(1−MPC), and RBI’s repo/CRR policy during inflation.',
    actionRule: 'Master the 3 conversion formulas for GDP/GNP and MP/FC (NFIA, Depreciation, NIT).'
  },
  {
    id: 'H5',
    title: 'UPESSC Advt. 51 Style GS Blueprint (30 Questions / 90 Marks)',
    subtitle: 'Triad of 2026 Current Affairs + UP Special + Education Laws/ICT',
    reasoning: 'Most of the 30 GS questions come from UP Budget 2026–27, UP’s 14 Ramsar sites (Sauj Lake & Suraha Tal 100th), Padma/Nobel 2026, Asian Games 2026, RTE/NEP 2020, and SWAYAM/DIKSHA.',
    actionRule: 'Do not take GS1–GS3 lightly; scoring 24+ correct answers here will put you ahead in the merit list.'
  },
  {
    id: 'H6',
    title: '3-Pass OMR Safety Rule (Target 260–290+)',
    subtitle: 'Tie-breaker decided by Graduation %, B.Ed. %, and Age',
    reasoning: 'With negative marking, 100–106 accurate attempts (85%+ accuracy) yielding 260–285 marks ensure a safe selection.',
    actionRule: 'Skip questions where all 4 options are unfamiliar; attempt whenever 2 options can be eliminated.'
  }
];

export const WEIGHTAGE_MATRIX_EN: WeightageRow[] = [
  { unitId: 'GS1', unitName: 'GS-1: 2026 Current Affairs & Uttar Pradesh Special', section: 'gs', pyq2016Count: '0 (No GS)', pyq2021Count: '0 (No GS)', predicted2026: 10, marks2026: 30, priority: 'अति उच्च', committeeReason: 'UP Budget 2026–27, 14 Ramsar sites, Padma/Nobel 2026, Asian Games 2026 & ISRO.' },
  { unitId: 'GS2', unitName: 'GS-2: History, Constitution, Education Laws & Geography', section: 'gs', pyq2016Count: '0 (No GS)', pyq2021Count: '0 (No GS)', predicted2026: 11, marks2026: 33, priority: 'अति उच्च', committeeReason: 'UP in 1857, Article 21A/RTE/NEP 2020, Census 2011 & Indian Economy.' },
  { unitId: 'GS3', unitName: 'GS-3: General Science, Health, Environment & ICT', section: 'gs', pyq2016Count: '0 (No GS)', pyq2021Count: '0 (No GS)', predicted2026: 9, marks2026: 27, priority: 'उच्च', committeeReason: 'Vitamins/hormones, environmental protocols & educational ICT (SWAYAM, DIKSHA).' },
  { unitId: 'H1', unitName: 'H1: Ancient India (Indus, Vedic, Mauryan, Gupta)', section: 'math', pyq2016Count: '9–11', pyq2021Count: '9–11', predicted2026: 8, marks2026: 24, priority: 'अति उच्च', committeeReason: 'Harappan sites, Buddhist Councils, Ashokan edicts & Gupta-era art.' },
  { unitId: 'H2', unitName: 'H2: Medieval India (Sultanate, Mughal, Bhakti-Maratha)', section: 'math', pyq2016Count: '9–11', pyq2021Count: '9–11', predicted2026: 8, marks2026: 24, priority: 'अति उच्च', committeeReason: 'Alauddin’s market control, Akbar’s Mansabdari, Bhakti saints & Shivaji’s Ashtapradhan.' },
  { unitId: 'H3', unitName: 'H3: Modern India (1857–1947) & World History', section: 'math', pyq2016Count: '11–13', pyq2021Count: '11–13', predicted2026: 8, marks2026: 24, priority: 'अति उच्च', committeeReason: 'Reform movements, Gandhian phase, constitutional acts & French/Russian Revolutions.' },
  { unitId: 'G1', unitName: 'G1: Physical Geography (Lithosphere, Atmosphere, Oceans)', section: 'math', pyq2016Count: '10–12', pyq2021Count: '10–12', predicted2026: 8, marks2026: 24, priority: 'अति उच्च', committeeReason: 'Rocks, local winds, atmospheric layers, ocean currents & seismic waves.' },
  { unitId: 'G2', unitName: 'G2: Geography of India (Drainage, Monsoon, Soils, Minerals)', section: 'math', pyq2016Count: '10–12', pyq2021Count: '10–12', predicted2026: 8, marks2026: 24, priority: 'अति उच्च', committeeReason: 'Himalayan/Peninsular rivers, monsoon, Regur soil, river projects & minerals.' },
  { unitId: 'G3', unitName: 'G3: World Geography & Cartography', section: 'math', pyq2016Count: '7–9', pyq2021Count: '7–9', predicted2026: 6, marks2026: 18, priority: 'उच्च', committeeReason: 'Major canals, straits, longitude–time calculations, deserts & tribes.' },
  { unitId: 'P1', unitName: 'P1: Political Theory & Major Thinkers', section: 'math', pyq2016Count: '9–11', pyq2021Count: '9–11', predicted2026: 8, marks2026: 24, priority: 'अति उच्च', committeeReason: 'Sovereignty, justice, Hobbes–Locke–Rousseau, Marx, Gandhi & Kautilya.' },
  { unitId: 'P2', unitName: 'P2: Indian Constitution & Union–State Governance', section: 'math', pyq2016Count: '10–12', pyq2021Count: '10–12', predicted2026: 8, marks2026: 24, priority: 'अति उच्च', committeeReason: 'Fundamental Rights, DPSP, Parliament, President, Emergency & Constitutional Amendments.' },
  { unitId: 'P3', unitName: 'P3: Local Self-Government & International Relations', section: 'math', pyq2016Count: '7–9', pyq2021Count: '7–9', predicted2026: 6, marks2026: 18, priority: 'उच्च', committeeReason: 'Panchayati Raj (73rd/74th), UN organs, Panchsheel & Non-Aligned Movement.' },
  { unitId: 'E1', unitName: 'E1: Microeconomics (Demand, Utility, Markets)', section: 'math', pyq2016Count: '9–11', pyq2021Count: '9–11', predicted2026: 8, marks2026: 24, priority: 'अति उच्च', committeeReason: 'Indifference curve, elasticity of demand, cost curves & monopoly/perfect competition.' },
  { unitId: 'E2', unitName: 'E2: Macroeconomics, Money & Banking (RBI)', section: 'math', pyq2016Count: '9–11', pyq2021Count: '9–11', predicted2026: 7, marks2026: 21, priority: 'उच्च', committeeReason: 'National Income, Keynes multiplier, inflation & RBI monetary policy tools.' },
  { unitId: 'E3', unitName: 'E3: Indian Economy, Planning & Public Finance', section: 'math', pyq2016Count: '8–10', pyq2021Count: '8–10', predicted2026: 7, marks2026: 21, priority: 'उच्च', committeeReason: 'Five-Year Plans, NITI Aayog, poverty committees, fiscal deficit & GST.' }
];
