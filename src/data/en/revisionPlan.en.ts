import { DayPlan } from '../types';

export const SEVEN_DAY_PLAN_EN: DayPlan[] = [
  {
    day: 1,
    dateLabel: '21 December 2026 (Today — 72-Hour Mega Revision Begins)',
    badge: 'Day 1 • 3 Days Left',
    theme: 'History Mega-Cycle (H1–H3) + Civics Theory (P1–P2) + GS1',
    goalSummary: 'Complete all three periods of History, key Articles of the Indian Constitution, and 2026 Current Affairs including audiobooks.',
    tasks: [
      { id: 's1-t1', timeBlock: 'Morning (3 hrs)', title: 'H1, H2, H3: Ancient, Medieval & Modern India', detail: 'Revise Indus sites, Sultanate reforms, Mughal Mansabdari, 1857, and the chronology of Gandhian movements.', targetUnits: ['H1', 'H2', 'H3'] },
      { id: 's1-t2', timeBlock: 'Afternoon (2.5 hrs)', title: 'P1 & P2: Political Thinkers + Indian Constitution', detail: 'Lock down Hobbes–Locke–Rousseau books and Articles 12–51A, 108, 110, and 352–368.', targetUnits: ['P1', 'P2'] },
      { id: 's1-t3', timeBlock: 'Evening (2 hrs)', title: 'GS1 Audiobook + 2026 Budget & 14 Ramsar Sites', detail: 'Listen and revise UP Budget ₹9.12 lakh crore, Sauj Lake, and Padma/Nobel 2026 awards.', targetUnits: ['GS1'] }
    ]
  },
  {
    day: 2,
    dateLabel: '22 December 2026',
    badge: 'Day 2 • 2 Days Left',
    theme: 'Geography (G1–G3) + Economics (E1–E3) + First 120-Question Mock Test',
    goalSummary: 'Complete Physical/Indian Geography, Micro-Macro Economics, and the 120-question OMR simulator.',
    tasks: [
      { id: 's2-t1', timeBlock: 'Morning (3 hrs)', title: 'G1, G2, G3: Physical, Indian & World Geography', detail: 'Local winds, ocean currents, rivers, monsoon, soils, and Suez/Panama Canals.', targetUnits: ['G1', 'G2', 'G3'] },
      { id: 's2-t2', timeBlock: 'Afternoon (2.5 hrs)', title: 'E1, E2, E3: Micro, Macro (RBI) & Indian Economy', detail: 'Elasticity of demand, GDP–NNP formulas, Keynes multiplier, RBI Repo/CRR/SLR, and Five-Year Plans.', targetUnits: ['E1', 'E2', 'E3'] },
      { id: 's2-t3', timeBlock: 'Evening (2 hrs)', title: 'Full 120-Question OMR Mock Test + GS2/GS3', detail: 'Solve 30 GS + 90 SST with a timer and audit your −1/3 negative marking.', targetUnits: ['GS2', 'GS3'] }
    ]
  },
  {
    day: 3,
    dateLabel: '23 December 2026 (Final Push + 24 Dec Morning Checklist)',
    badge: 'Day 3 • Exam Tomorrow!',
    theme: '56 Flashcards, 60 PYQs, Rapid Audiobook Play & Exam Hall Kit',
    goalSummary: 'Revise only high-weightage facts, confusion pairs, audiobooks & Trap Alerts, and get a full night’s sleep.',
    tasks: [
      { id: 's3-t1', timeBlock: 'Morning (2.5 hrs)', title: 'Final Cycle of All 60 PYQs + 56 Flashcards', detail: 'Focus on Trap Alerts for chronology, constitutional articles, and Economics graphs/formulas.', targetUnits: ['P3', 'H3', 'G2', 'E2'] },
      { id: 's3-t2', timeBlock: 'Afternoon (2 hrs)', title: 'Listen to All 15 Audiobook Chapters (1.15x Speed)', detail: 'Do rapid revision through Hindi/English audiobooks while resting your eyes.', targetUnits: ['GS1', 'GS2', 'GS3'] },
      { id: 's3-t3', timeBlock: 'Evening 6:00 PM', title: 'Prepare Exam Hall Kit (For 24 Dec Morning)', detail: 'Pack 2 black ballpoint pens, admit card, original Aadhaar/ID, 2 photos; sleep at least 7 hours.', targetUnits: [] }
    ]
  }
];
