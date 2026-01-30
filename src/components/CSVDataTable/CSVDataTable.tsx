import { useTranslation } from '../../i18n/useTranslation';
import styles from './CSVDataTable.module.css';

interface CSVDataTableProps {
  data: unknown[];
  headers: string[];
  onClose: () => void;
}

export const CSVDataTable = ({ data, headers, onClose }: CSVDataTableProps) => {
  const { t } = useTranslation();

  if (data.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>{t('csv.noData')}</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>
          📊 {t('csv.tableTitle')} ({data.length} {t('csv.rows')})
        </h3>
        <button onClick={onClose} className={styles.closeButton}>
          ✕
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th key={index} className={styles.th}>
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className={styles.tr}>
                {headers.map((header, colIndex) => (
                  <td key={colIndex} className={styles.td}>
                    {String((row as Record<string, unknown>)[header] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
