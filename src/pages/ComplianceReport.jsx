import { useState } from 'react';
import { Download, Search } from 'lucide-react';
import { COMPLIANCE_REPORT } from '../data/mockData.js';
import styles from './ComplianceReport.module.css';

export default function ComplianceReport() {
  const [search, setSearch] = useState('');

  const filtered = COMPLIANCE_REPORT.filter(
    (r) =>
      r.patientId.toLowerCase().includes(search.toLowerCase()) ||
      r.description.toLowerCase().includes(search.toLowerCase()),
  );

  function handleExport() {
    const header = 'SI.No,Patient ID,Spell ID,Description,Date\n';
    const rows = filtered
      .map((r) => `${r.id},${r.patientId},${r.spellId},"${r.description}",${r.date}`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = 'eras_compliance_report.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className={styles.page}>
      {/*Toolbar*/}
      <div className={styles.toolbar}>
        <div>
          <h2 className={styles.title}>Colorectal Compliance Report</h2>
          <p className={styles.subtitle}>{filtered.length} issues found</p>
        </div>

        <div className={styles.toolbarRight}>
          <div className={styles.searchWrap}>
            <Search size={13} className={styles.searchIcon} />
            <input
              className={styles.searchInput}
              placeholder="Search…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className={styles.exportBtn} onClick={handleExport}>
            <Download size={14} />
            Export CSV
          </button>
        </div>
      </div>

      {/*Table */}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>#</th>
              <th>Patient ID</th>
              <th>Spell ID</th>
              <th>Description</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id} className={styles.tableRow}>
                <td className={styles.tdNum}>{row.id}</td>
                <td className={`${styles.tdId} mono`}>{row.patientId}</td>
                <td className={`${styles.tdId} mono`}>{row.spellId}</td>
                <td className={styles.tdDesc}>{row.description}</td>
                <td className={styles.tdDate}>{row.date}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className={styles.empty}>No matching records found.</div>
        )}
      </div>
    </div>
  );
}
