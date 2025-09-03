import styles from './StatusBadge.module.css';

function StatusBadge({ status }) {
  const badgeClass = status === "Active" ? styles.active : styles.inactive;
  return <span className={`${styles.badge} ${badgeClass}`}>{status}</span>;
}

export default StatusBadge;
