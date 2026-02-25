import { Activity, Bell, LayoutGrid, ClipboardList } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar({ activeView, setActiveView }) {
  return (
    <nav className={styles.nav}>
      {/* Brand */}
      <div className={styles.brand}>
        <Activity size={18} strokeWidth={2.5} className={styles.brandIcon} />
        <span className={styles.brandName}>MeDash</span>
        <span className={styles.brandSub}>Clinical Dashboard</span>
      </div>

      {/* Navigation tabs */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeView === 'ward' ? styles.active : ''}`}
          onClick={() => setActiveView('ward')}
        >
          <LayoutGrid size={15} />
          Ward Overview
        </button>
        <button
          className={`${styles.tab} ${activeView === 'patient' ? styles.active : ''}`}
          onClick={() => setActiveView('patient')}
        >
          <Activity size={15} />
          Patient Detail
        </button>
        <button
          className={`${styles.tab} ${activeView === 'compliance' ? styles.active : ''}`}
          onClick={() => setActiveView('compliance')}
        >
          <ClipboardList size={15} />
          Compliance Report
        </button>
      </div>

      {/* Right side */}
      <div className={styles.right}>
        <span className={styles.disclaimer}>
          For visual reference only — clinical responsibility remains with the user
        </span>
        <button className={styles.bell} aria-label="Notifications">
          <Bell size={16} />
          <span className={styles.bellBadge}>5</span>
        </button>
      </div>
    </nav>
  );
}
