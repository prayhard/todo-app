import { useTranslation } from '../../i18n/useTranslation';
import styles from './EmptyState.module.css';

export function EmptyState() {
  const { t } = useTranslation();

  return (
    <div className={styles.emptyState}>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="emptyStateGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d4ff" />
            <stop offset="100%" stopColor="#7b2ff7" />
          </linearGradient>
        </defs>
      </svg>
      <div className={styles.icon}>
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div className={styles.message}>{t('emptyState.message')}</div>
      <div className={styles.subMessage}>{t('emptyState.subMessage')}</div>
    </div>
  );
}
