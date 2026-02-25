import { useState } from 'react';
import { Search, Calendar, ChevronRight, X } from 'lucide-react';
import StatusBadge from '../components/StatusBadge.jsx';
import { PATIENTS, WARD_NAME, WARD_GRID } from '../data/mockData.js';
import styles from './WardOverview.module.css';

const DATES   = ['10-07-2025', '11-07-2025', '12-07-2025', '13-07-2025', '14-07-2025'];
const POD_COLS = [0, 1, 2, 3, 4, 5, 'plus'];

function podLabel(pod) { return pod === 'plus' ? 'POD+' : `POD${pod}`; }

function podColor(status) {
  if (status === 'alert')      return 'var(--red)';
  if (status === 'monitoring') return 'var(--amber)';
  return 'var(--green)';
}

function podBg(status) {
  if (status === 'alert')      return 'var(--red-dim)';
  if (status === 'monitoring') return 'var(--amber-dim)';
  return 'var(--green-dim)';
}

export default function WardOverview({ onNavigateToPatient }) {
  const [search, setSearch]         = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const selectedPatient = PATIENTS.find((p) => p.shortId === selectedId);
  const filteredPatients = PATIENTS.filter((p) =>
    p.shortId.toLowerCase().includes(search.toLowerCase()) ||
    p.procedure.toLowerCase().includes(search.toLowerCase()),
  );

  function cellEntries(date, pod) {
    return WARD_GRID.filter((e) => {
      if (e.date !== date) return false;
      if (pod === 'plus') return e.pod > 5;
      return e.pod === pod;
    });
  }

  return (
    <div className={styles.layout}>
      {/*  Left: patient list  */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h2 className={styles.wardName}>{WARD_NAME}</h2>
          <p className={styles.wardSub}>{PATIENTS.length} patients</p>
        </div>

        <div className={styles.searchWrap}>
          <Search size={14} className={styles.searchIcon} />
          <input
            className={styles.searchInput}
            placeholder="Search patients…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <ul className={styles.patientList}>
          {filteredPatients.map((p) => (
            <li
              key={p.id}
              className={`${styles.patientItem} ${selectedId === p.shortId ? styles.active : ''}`}
              onClick={() => setSelectedId(selectedId === p.shortId ? null : p.shortId)}
            >
              <div
                className={styles.patientAvatar}
                style={{ background: podBg(p.status), color: podColor(p.status) }}
              >
                {p.shortId.slice(0, 2)}
              </div>
              <div className={styles.patientInfo}>
                <span className={`${styles.patientShortId} mono`}>{p.shortId}</span>
                <span className={styles.patientProcedure}>{p.procedure}</span>
              </div>
              <div className={styles.patientRight}>
                <StatusBadge status={p.status} />
                <span className={styles.patientPOD}>POD {p.currentPOD}</span>
              </div>
            </li>
          ))}
        </ul>
      </aside>

      {/* Right: grid + optional detail panel */}
      <div className={styles.mainArea}>
        {/* Date range bar */}
        <div className={styles.topBar}>
          <div className={styles.topBarLeft}>
            <Calendar size={14} />
            <span>10/07/2023 – 14/07/2023</span>
          </div>
          <span className={styles.topBarHint}>Click a patient chip to see details</span>
        </div>

        {/* Grid */}
        <div className={styles.gridWrap}>
          <table className={styles.grid}>
            <thead>
              <tr>
                <th className={styles.thDate}>Date</th>
                {POD_COLS.map((pod) => (
                  <th key={pod} className={styles.thPod}>{podLabel(pod)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DATES.map((date) => (
                <tr key={date} className={styles.gridRow}>
                  <td className={styles.tdDate}>{date}</td>
                  {POD_COLS.map((pod) => {
                    const entries = cellEntries(date, pod);
                    return (
                      <td key={pod} className={styles.tdCell}>
                        <div className={styles.chips}>
                          {entries.map((e) => (
                            <button
                              key={e.patientShortId}
                              className={`${styles.chip} mono`}
                              style={{
                                borderColor: podColor(e.status),
                                color:       podColor(e.status),
                                background:  podBg(e.status),
                              }}
                              onClick={() =>
                                setSelectedId(selectedId === e.patientShortId ? null : e.patientShortId)
                              }
                            >
                              {e.patientShortId}
                            </button>
                          ))}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Inline detail panel */}
        {selectedPatient && (
          <div className={styles.detailPanel}>
            <div className={styles.detailHeader}>
              <div>
                <h3 className={`${styles.detailTitle} mono`}>{selectedPatient.shortId}</h3>
                <StatusBadge status={selectedPatient.status} />
              </div>
              <div className={styles.detailHeaderRight}>
                <button
                  className={styles.detailNavBtn}
                  onClick={() => onNavigateToPatient(selectedPatient.id)}
                >
                  Full Detail <ChevronRight size={14} />
                </button>
                <button className={styles.closeBtn} onClick={() => setSelectedId(null)}>
                  <X size={15} />
                </button>
              </div>
            </div>

            <div className={styles.detailGrid}>
              <Kv label="Age"               value={selectedPatient.age} />
              <Kv label="Gender"            value={selectedPatient.gender} />
              <Kv label="BMI"               value={selectedPatient.bmi ?? '—'} />
              <Kv label="Approach"          value={selectedPatient.approach} />
              <Kv label="Procedure"         value={selectedPatient.procedure} />
              <Kv label="Stoma"             value={selectedPatient.stoma} />
              <Kv label="Current POD"       value={selectedPatient.currentPOD} />
              <Kv label="Urinary Catheter"  value={selectedPatient.urinaryCatheter ? 'Yes' : 'No'} />
              <Kv label="Wound Drain"       value={selectedPatient.woundDrain ? 'Yes' : 'No'} />
              <Kv
                label="Comorbidities"
                value={selectedPatient.comorbidities.length ? selectedPatient.comorbidities.join(', ') : '—'}
                wide
              />
              <Kv
                label="Post-op Complications"
                value={selectedPatient.postOpComplications.length ? selectedPatient.postOpComplications.join(', ') : '—'}
                wide
              />
              <Kv label="At a glance" value={selectedPatient.atAGlance} wide />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Kv({ label, value, wide = false }) {
  return (
    <div className={`${styles.kv} ${wide ? styles.kvWide : ''}`}>
      <dt className={styles.kvLabel}>{label}</dt>
      <dd className={styles.kvValue}>{value}</dd>
    </div>
  );
}
