import { useTranslation } from '../../i18n/useTranslation';
import styles from './TodoStats.module.css';

interface TodoStatsProps {
  total: number;
  completed: number;
  onClearCompleted: () => void;
}

export function TodoStats({ total, completed, onClearCompleted }: TodoStatsProps) {
  const { t } = useTranslation();
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className={styles.stats}>
      <div className={styles.statsText}>
        {t('stats.text', { total, completed })}
      </div>
      <div className={styles.progressContainer}>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className={styles.progressText}>{progress}% {t('stats.completed')}</div>
      </div>
      <button
        className={styles.clearCompleted}
        onClick={onClearCompleted}
        disabled={completed === 0}
      >
        {t('stats.clearButton')}
      </button>
    </div>
  );
}
