import { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { AlertTriangle, Info } from 'lucide-react';
import Card from '../components/Card.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import {
  PATIENTS, VITALS_DATA, LAB_DATA, GUT_DATA, ANALGESIA_DATA, ALERTS,
} from '../data/mockData.js';
import styles from './PatientDetail.module.css';

const POD_COLORS = {
  0: 'var(--pod0)',
  1: 'var(--pod1)',
  2: 'var(--pod2)',
  3: 'var(--pod3)',
  default: 'var(--pod-plus)',
};
function podColor(i) { return POD_COLORS[i] ?? POD_COLORS.default; }

const CHART_THEME = {
  gridStroke: 'var(--border-muted)',
  axisStroke: 'var(--text-muted)',
};

export default function PatientDetail({ patientId }) {
  const patient = PATIENTS.find((p) => p.id === patientId) ?? PATIENTS[0];

  // Build POD tabs from POD 0 → currentPOD
  const pods = Array.from({ length: patient.currentPOD + 1 }, (_, i) => i);
  const [activePOD, setActivePOD] = useState(patient.currentPOD);

  // derive a fake date for each POD tab
  const baseDate = new Date(patient.admissionDate);
  function podDate(pod) {
    const d = new Date(baseDate);
    d.setDate(d.getDate() + pod);
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  return (
    <div className={styles.page}>
      {/* ── Patient header ── */}
      <section className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.headerMeta}>
            <span className={`${styles.patientId} mono`}>{patient.id}</span>
            <StatusBadge status={patient.status} />
          </div>
          <h1 className={styles.procedure}>{patient.procedure}</h1>
        </div>

        <div className={styles.headerFields}>
          <Field label="Age"              value={patient.age} />
          <Field label="Gender"           value={patient.gender} />
          <Field label="BMI"              value={patient.bmi ?? '—'} />
          <Field label="Approach"         value={patient.approach} />
          <Field label="Stoma"            value={patient.stoma} />
          <Field label="Urinary Catheter" value={patient.urinaryCatheter ? 'Yes' : '—'} />
          <Field label="Wound Drain"      value={patient.woundDrain ? 'Yes' : '—'} />
          <Field
            label="Comorbidities"
            value={patient.comorbidities.length ? patient.comorbidities.join(', ') : '—'}
          />
        </div>
      </section>

      {/* ── POD tabs ── */}
      <div className={styles.podRow}>
        {pods.map((pod) => (
          <button
            key={pod}
            className={`${styles.podTab} ${activePOD === pod ? styles.podActive : ''}`}
            style={activePOD === pod ? { borderColor: podColor(pod), color: podColor(pod) } : {}}
            onClick={() => setActivePOD(pod)}
          >
            <span className={styles.podLabel}>POD {pod}</span>
            <span className={styles.podDate}>{podDate(pod)}</span>
          </button>
        ))}
      </div>

      {/* ── POD snapshot row ── */}
      <div className={styles.snapshotRow}>
        <div className={styles.snapshotItem}>
          <span className={styles.snapshotLabel}>MEWS Score</span>
          <div className={styles.snapshotValues}>
            {patient.mewsScores.slice(0, 3).map((m, i) => (
              <span key={i} className={styles.mewsEntry}>
                <span
                  className={styles.mewsBadge}
                  style={{ background: m.score >= 3 ? 'var(--red-dim)' : m.score >= 1 ? 'var(--amber-dim)' : 'var(--green-dim)',
                           color: m.score >= 3 ? 'var(--red)' : m.score >= 1 ? 'var(--amber)' : 'var(--green)' }}
                >
                  {m.score}
                </span>
                <span className={styles.mewsTime}>{m.time}</span>
              </span>
            ))}
          </div>
        </div>

        <div className={styles.snapshotItem}>
          <span className={styles.snapshotLabel}>Post-op Complications</span>
          <span className={styles.snapshotValue}>
            {patient.postOpComplications.length ? patient.postOpComplications.join(', ') : '—'}
          </span>
        </div>

        <div className={styles.snapshotItem}>
          <span className={styles.snapshotLabel}>At a Glance</span>
          <span className={styles.snapshotValue}>{patient.atAGlance}</span>
        </div>
      </div>

      {/* ── Charts + alerts ── */}
      <div className={styles.chartsArea}>
        {/* Row 1: Temp, Heart Rate, Alerts */}
        <div className={styles.row3}>
          <Card title="Temperature (°C)">
            <VitalsChart dataKey="temperature" color="var(--amber)" data={VITALS_DATA} unit="°C" />
          </Card>
          <Card title="Heart Rate (BPM)">
            <VitalsChart dataKey="heartRate" color="var(--teal)" data={VITALS_DATA} unit="bpm" />
          </Card>
          <Card title="Alerts">
            <AlertsList alerts={ALERTS} />
          </Card>
        </div>

        {/* Row 2: O2, Resp, BP */}
        <div className={styles.row3}>
          <Card title="O₂ Saturation (%)">
            <VitalsChart dataKey="o2Sat" color="var(--coral)" data={VITALS_DATA} unit="%" domain={[85, 100]} />
          </Card>
          <Card title="Respiratory Rate">
            <VitalsChart dataKey="respRate" color="var(--blue)" data={VITALS_DATA} unit="/min" />
          </Card>
          <Card title="Blood Pressure (mmHg)">
            <BPChart data={VITALS_DATA} />
          </Card>
        </div>

        {/* Row 3: CRP, WCC, Analgesia */}
        <div className={styles.row3}>
          <Card title="CRP Trends (mg/L)">
            <LabChart dataKey="crp" color="var(--coral)" data={LAB_DATA} />
          </Card>
          <Card title="WCC Trends (10⁹/L)">
            <LabChart dataKey="wcc" color="var(--teal)" data={LAB_DATA} />
          </Card>
          <Card title="Analgesia Ladder">
            <AnalgesiaChart data={ANALGESIA_DATA} />
          </Card>
        </div>

        {/* Row 4: Gut recovery full width */}
        <div className={styles.row1}>
          <Card title="Gut Recovery Trends">
            <GutChart data={GUT_DATA} />
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ── Sub-components ─────────────────────────────────────────────────────── */

function Field({ label, value }) {
  return (
    <div className={styles.field}>
      <dt className={styles.fieldLabel}>{label}</dt>
      <dd className={styles.fieldValue}>{value}</dd>
    </div>
  );
}

function VitalsChart({ data, dataKey, color, unit, domain }) {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <LineChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={CHART_THEME.gridStroke} />
        <XAxis dataKey="time" tick={{ fontSize: 9 }} interval={2} />
        <YAxis domain={domain} tick={{ fontSize: 10 }} />
        <Tooltip
          formatter={(v) => [`${v} ${unit}`, dataKey]}
          contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '6px', fontSize: 12 }}
        />
        <Line
          type="monotone"
          dataKey={dataKey}
          stroke={color}
          strokeWidth={2}
          dot={{ r: 3, fill: color }}
          activeDot={{ r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

function BPChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <LineChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={CHART_THEME.gridStroke} />
        <XAxis dataKey="time" tick={{ fontSize: 9 }} interval={2} />
        <YAxis tick={{ fontSize: 10 }} />
        <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '6px', fontSize: 12 }} />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Line type="monotone" dataKey="sysBP"  stroke="var(--amber)"  strokeWidth={2} dot={{ r: 2 }} name="Systolic" />
        <Line type="monotone" dataKey="diasBP" stroke="var(--teal)"   strokeWidth={2} dot={{ r: 2 }} name="Diastolic" />
      </LineChart>
    </ResponsiveContainer>
  );
}

function LabChart({ data, dataKey, color }) {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <LineChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={CHART_THEME.gridStroke} />
        <XAxis dataKey="date" tick={{ fontSize: 10 }} />
        <YAxis tick={{ fontSize: 10 }} />
        <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '6px', fontSize: 12 }} />
        <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={{ r: 4, fill: color }} activeDot={{ r: 6 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

function AnalgesiaChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={CHART_THEME.gridStroke} />
        <XAxis dataKey="date" tick={{ fontSize: 10 }} />
        <YAxis tick={{ fontSize: 10 }} />
        <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '6px', fontSize: 12 }} />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Bar dataKey="opioid"      stackId="a" fill="var(--red)"    name="Opioid"      />
        <Bar dataKey="nsaid"       stackId="a" fill="var(--blue)"   name="NSAID"       />
        <Bar dataKey="paracetamol" stackId="a" fill="var(--green)"  name="Paracetamol" />
        <Line type="monotone" dataKey="painScore" stroke="var(--amber)" strokeWidth={2} dot={{ r: 3 }} name="Pain Score" />
      </BarChart>
    </ResponsiveContainer>
  );
}

const GUT_NUTRITION_LABELS  = ['', 'Clear Fluids', 'Free Fluids', 'Sips & Pieces', 'Light Diet', 'Normal Diet'];
const GUT_ELIMINATION_LABELS = ['', 'BNO', 'Flatus Only', 'Bowels Open'];

function GutChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 4, right: 24, left: 10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={CHART_THEME.gridStroke} />
        <XAxis dataKey="time" tick={{ fontSize: 9 }} />
        <YAxis
          yAxisId="nutrition"
          orientation="left"
          tickFormatter={(v) => GUT_NUTRITION_LABELS[v] ?? v}
          tick={{ fontSize: 9 }}
          domain={[0, 5]}
          label={{ value: 'Nutrition', angle: -90, position: 'insideLeft', style: { fill: 'var(--text-muted)', fontSize: 10 } }}
        />
        <YAxis
          yAxisId="elimination"
          orientation="right"
          tickFormatter={(v) => GUT_ELIMINATION_LABELS[v] ?? v}
          tick={{ fontSize: 9 }}
          domain={[0, 3]}
          label={{ value: 'Elimination', angle: 90, position: 'insideRight', style: { fill: 'var(--text-muted)', fontSize: 10 } }}
        />
        <Tooltip
          formatter={(v, name) =>
            name === 'Nutrition'
              ? [GUT_NUTRITION_LABELS[v] ?? v, name]
              : [GUT_ELIMINATION_LABELS[v] ?? v, name]
          }
          contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '6px', fontSize: 12 }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Bar yAxisId="nutrition"   dataKey="nutritionLevel"   fill="var(--coral)" name="Nutrition"   radius={[3,3,0,0]} />
        <Bar yAxisId="elimination" dataKey="eliminationLevel" fill="var(--teal)"  name="Elimination" radius={[3,3,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

function AlertsList({ alerts }) {
  const icon = { warning: <AlertTriangle size={13} />, info: <Info size={13} /> };
  const color = { warning: 'var(--amber)', info: 'var(--blue)' };

  return (
    <div className={styles.alertsList}>
      <div className={styles.alertsHeader}>
        <span>POD</span>
        <span>Alert</span>
        <span>Date</span>
      </div>
      {alerts.map((a, i) => (
        <div key={i} className={styles.alertRow}>
          <span className={styles.alertPOD}>{a.pod}</span>
          <span className={styles.alertMsg} style={{ color: color[a.severity] }}>
            {icon[a.severity]}
            {a.message}
          </span>
          <span className={styles.alertDate}>{a.date}</span>
        </div>
      ))}
    </div>
  );
}
