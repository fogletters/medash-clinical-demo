// Mock data for MeDash  prototype 
// Replace with real API responses when the backend is ready.

export const WARD_NAME = 'Wytham Ward (Colorectal)';

// Patients 
export const PATIENTS = [
  {
    id: 'PT-001',
    shortId: '58F08A',
    age: 62,
    gender: 'M',
    bmi: 27.4,
    approach: 'Laparoscopic',
    procedure: 'High anterior resection',
    stoma: 'Not Present',
    urinaryCatheter: false,
    woundDrain: false,
    comorbidities: [],
    admissionDate: '2023-07-10',
    currentPOD: 3,
    // 'stable' | 'monitoring' | 'alert'
    status: 'monitoring',
    mewsScores: [
      { time: '10 Jul, 12:48', score: 0 },
      { time: '10 Jul, 20:43', score: 1 },
      { time: '11 Jul, 08:00', score: 1 },
      { time: '12 Jul, 10:00', score: 2 },
      { time: '13 Jul, 09:00', score: 1 },
    ],
    postOpComplications: [],
    atAGlance: 'WCC = 18.38, CRP = 30.6',
  },
  {
    id: 'PT-002',
    shortId: 'A8F5EE',
    age: 71,
    gender: 'F',
    bmi: 24.1,
    approach: 'Open',
    procedure: 'Left hemicolectomy',
    stoma: 'Not Present',
    urinaryCatheter: true,
    woundDrain: false,
    comorbidities: ['Hypertension', 'T2DM'],
    admissionDate: '2023-07-10',
    currentPOD: 3,
    status: 'stable',
    mewsScores: [
      { time: '10 Jul, 09:00', score: 0 },
      { time: '11 Jul, 09:00', score: 0 },
      { time: '12 Jul, 09:00', score: 1 },
      { time: '13 Jul, 09:00', score: 0 },
    ],
    postOpComplications: [],
    atAGlance: 'WCC = 11.2, CRP = 12.4',
  },
  {
    id: 'PT-003',
    shortId: '6EAE3D',
    age: 55,
    gender: 'M',
    bmi: 31.2,
    approach: 'Laparoscopic',
    procedure: 'Right hemicolectomy',
    stoma: 'Present',
    urinaryCatheter: false,
    woundDrain: true,
    comorbidities: ['Obesity', 'Sleep apnoea'],
    admissionDate: '2023-07-12',
    currentPOD: 1,
    status: 'stable',
    mewsScores: [
      { time: '12 Jul, 10:00', score: 0 },
      { time: '13 Jul, 09:00', score: 0 },
    ],
    postOpComplications: [],
    atAGlance: 'WCC = 9.8, CRP = 44.2',
  },
  {
    id: 'PT-004',
    shortId: '1B9046',
    age: 79,
    gender: 'F',
    bmi: null,
    approach: 'Open',
    procedure: "Hartmann's procedure",
    stoma: 'Present',
    urinaryCatheter: true,
    woundDrain: true,
    comorbidities: ['AF', 'CKD Stage 3'],
    admissionDate: '2023-07-10',
    currentPOD: 5,
    status: 'alert',
    mewsScores: [
      { time: '10 Jul, 06:00', score: 2 },
      { time: '11 Jul, 06:00', score: 3 },
      { time: '12 Jul, 06:00', score: 4 },
      { time: '13 Jul, 06:00', score: 3 },
      { time: '14 Jul, 06:00', score: 3 },
    ],
    postOpComplications: ['SSI – superficial'],
    atAGlance: 'WCC = 22.1, CRP = 180.5',
  },
  {
    id: 'PT-005',
    shortId: '1D17A8',
    age: 67,
    gender: 'M',
    bmi: 26.0,
    approach: 'Laparoscopic',
    procedure: 'Anterior resection',
    stoma: 'Not Present',
    urinaryCatheter: false,
    woundDrain: false,
    comorbidities: ['Hypertension'],
    admissionDate: '2023-07-12',
    currentPOD: 1,
    status: 'stable',
    mewsScores: [
      { time: '12 Jul, 11:00', score: 0 },
      { time: '13 Jul, 11:00', score: 0 },
    ],
    postOpComplications: [],
    atAGlance: 'WCC = 10.1, CRP = 8.9',
  },
];

// Vitals (for the selected patient detail view)
export const VITALS_DATA = [
  { time: '10 Jul 10:00', temperature: 36.8, heartRate: 78, o2Sat: 98, respRate: 16, sysBP: 128, diasBP: 74 },
  { time: '10 Jul 14:00', temperature: 37.1, heartRate: 82, o2Sat: 97, respRate: 17, sysBP: 132, diasBP: 76 },
  { time: '10 Jul 20:00', temperature: 37.4, heartRate: 88, o2Sat: 97, respRate: 18, sysBP: 140, diasBP: 80 },
  { time: '11 Jul 06:00', temperature: 37.6, heartRate: 86, o2Sat: 96, respRate: 18, sysBP: 138, diasBP: 82 },
  { time: '11 Jul 12:00', temperature: 37.9, heartRate: 92, o2Sat: 96, respRate: 19, sysBP: 142, diasBP: 84 },
  { time: '11 Jul 20:00', temperature: 38.1, heartRate: 96, o2Sat: 95, respRate: 20, sysBP: 145, diasBP: 86 },
  { time: '12 Jul 06:00', temperature: 37.8, heartRate: 90, o2Sat: 96, respRate: 18, sysBP: 136, diasBP: 80 },
  { time: '12 Jul 12:00', temperature: 37.5, heartRate: 84, o2Sat: 97, respRate: 17, sysBP: 130, diasBP: 78 },
  { time: '12 Jul 20:00', temperature: 37.2, heartRate: 80, o2Sat: 97, respRate: 16, sysBP: 126, diasBP: 74 },
  { time: '13 Jul 06:00', temperature: 37.0, heartRate: 76, o2Sat: 98, respRate: 16, sysBP: 122, diasBP: 72 },
  { time: '13 Jul 12:00', temperature: 36.9, heartRate: 74, o2Sat: 98, respRate: 15, sysBP: 118, diasBP: 70 },
];

// Lab trends
export const LAB_DATA = [
  { date: '11 Jul', crp: 38, wcc: 18.4 },
  { date: '12 Jul', crp: 85, wcc: 15.2 },
  { date: '12 Jul', crp: 72, wcc: 13.8 },
  { date: '13 Jul', crp: 44, wcc: 11.1 },
];

// Gut recovery 
// nutrition: CF=Clear Fluids, FF=Free Fluids, S&P=Sips and Pieces, LD=Light Diet, ND=Normal Diet
// elimination: BNO=Bowels Not Open, FO=Flatus Only, BO=Bowels Open
export const GUT_DATA = [
  { time: '10 Jul 14:48', nutritionLevel: 1, eliminationLevel: 1 }, // CF / BNO
  { time: '10 Jul 17:32', nutritionLevel: 3, eliminationLevel: 3 }, // S&P / Bowels Open
  { time: '10 Jul 20:29', nutritionLevel: 2, eliminationLevel: 2 }, // FF / Flatus Only
  { time: '10 Jul 23:50', nutritionLevel: 2, eliminationLevel: 2 },
  { time: '13 Jul 02:44', nutritionLevel: 2, eliminationLevel: 1 },
  { time: '13 Jul 11:52', nutritionLevel: 4, eliminationLevel: 3 }, // LD / Bowels Open
];

export const NUTRITION_LABELS = { 1: 'CF', 2: 'FF', 3: 'S&P', 4: 'Light Diet', 5: 'Normal Diet' };
export const ELIMINATION_LABELS = { 1: 'BNO', 2: 'Flatus Only', 3: 'Bowels Open' };

// Analgesia ladder
export const ANALGESIA_DATA = [
  { date: '10 Jul', painScore: 2, opioid: 1, nsaid: 1, paracetamol: 1, localAnaesthetic: 0 },
  { date: '11 Jul', painScore: 3, opioid: 1, nsaid: 1, paracetamol: 1, localAnaesthetic: 1 },
  { date: '11 Jul', painScore: 2, opioid: 0, nsaid: 1, paracetamol: 1, localAnaesthetic: 0 },
  { date: '12 Jul', painScore: 1, opioid: 0, nsaid: 1, paracetamol: 1, localAnaesthetic: 0 },
  { date: '13 Jul', painScore: 1, opioid: 0, nsaid: 1, paracetamol: 1, localAnaesthetic: 0 },
];

// Alerts
export const ALERTS = [
  { pod: 3, message: 'Nutrition = CF, Bowels = BNO', date: '13 Jul, 02:44', severity: 'warning' },
  { pod: 2, message: 'Nutrition = NA, Bowels = BNO', date: '12 Jul, 11:28', severity: 'warning' },
  { pod: 1, message: 'WCC = 18.38, CRP = 30.6',     date: '11 Jul, 09:13', severity: 'info'    },
  { pod: 0, message: 'Slightly high pain score of 2', date: '10 Jul, 07:57', severity: 'info'    },
];

// Compliance report
export const COMPLIANCE_REPORT = [
  { id: 1, patientId: 'PT-001', spellId: 'SP-658B', description: 'WCC is missing on POD 0',        date: '10-07-2025' },
  { id: 2, patientId: 'PT-001', spellId: 'SP-658B', description: 'CRP is missing on POD 0',        date: '10-07-2025' },
  { id: 3, patientId: 'PT-001', spellId: 'SP-658B', description: 'Nutrition is missing on POD 0',  date: '10-07-2025' },
  { id: 4, patientId: 'PT-001', spellId: 'SP-658B', description: 'Elimination is missing on POD 0',date: '10-07-2025' },
  { id: 5, patientId: 'PT-001', spellId: 'SP-658B', description: 'Nutrition is missing on POD 1',  date: '11-07-2025' },
  { id: 6, patientId: 'PT-002', spellId: 'SP-A2C8', description: 'WCC is missing on POD 0',        date: '10-07-2025' },
  { id: 7, patientId: 'PT-002', spellId: 'SP-A2C8', description: 'CRP is missing on POD 0',        date: '10-07-2025' },
  { id: 8, patientId: 'PT-003', spellId: 'SP-C91F', description: 'Pain Score is missing on POD 0', date: '12-07-2025' },
  { id: 9, patientId: 'PT-004', spellId: 'SP-DD73', description: 'Nutrition is missing on POD 2',  date: '12-07-2025' },
  { id: 10,patientId: 'PT-004', spellId: 'SP-DD73', description: 'WCC is missing on POD 4',        date: '14-07-2025' },
];

//  Ward grid helper (patients by day × POD)
// Each entry: { date, pod, patientShortId, status }
export const WARD_GRID = [
  { date: '10-07-2025', pod: 0, patientShortId: '58F08A', status: 'stable'     },
  { date: '10-07-2025', pod: 0, patientShortId: 'A8F5EE', status: 'stable'     },
  { date: '10-07-2025', pod: 5, patientShortId: '1B9046', status: 'alert'      },
  { date: '11-07-2025', pod: 1, patientShortId: '58F08A', status: 'stable'     },
  { date: '11-07-2025', pod: 1, patientShortId: 'A8F5EE', status: 'stable'     },
  { date: '12-07-2025', pod: 0, patientShortId: '6EAE3D', status: 'stable'     },
  { date: '12-07-2025', pod: 0, patientShortId: '1D17A8', status: 'stable'     },
  { date: '12-07-2025', pod: 2, patientShortId: '58F08A', status: 'monitoring' },
  { date: '12-07-2025', pod: 2, patientShortId: 'A8F5EE', status: 'stable'     },
  { date: '13-07-2025', pod: 0, patientShortId: '116AD4', status: 'stable'     },
  { date: '13-07-2025', pod: 0, patientShortId: '0CEDDE', status: 'stable'     },
  { date: '13-07-2025', pod: 1, patientShortId: '6EAE3D', status: 'stable'     },
  { date: '13-07-2025', pod: 1, patientShortId: '1D17A8', status: 'monitoring' },
  { date: '13-07-2025', pod: 3, patientShortId: '58F08A', status: 'monitoring' },
  { date: '13-07-2025', pod: 3, patientShortId: 'A8F5EE', status: 'alert'      },
];
