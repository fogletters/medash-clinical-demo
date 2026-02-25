import styles from './StatusBadge.module.css';

const LABELS = { stable: 'Stable', monitoring: 'Monitoring', alert: 'Alert' };

export default function StatusBadge({ status }) {
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      <span className={styles.dot} />
      {LABELS[status] ?? status}
    </span>
  );
}
