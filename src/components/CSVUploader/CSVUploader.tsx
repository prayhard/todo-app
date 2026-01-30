import { useRef } from 'react';
import Papa from 'papaparse';
import { useTranslation } from '../../i18n/useTranslation';
import styles from './CSVUploader.module.css';

interface CSVUploaderProps {
  onDataLoaded: (data: unknown[], headers: string[]) => void;
  onError?: (error: string) => void;
}

export const CSVUploader = ({ onDataLoaded, onError }: CSVUploaderProps) => {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // 验证文件类型
    if (!file.name.endsWith('.csv')) {
      onError?.(t('csv.errorInvalidType'));
      return;
    }

    // 使用 papaparse 解析 CSV
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          onError?.(t('csv.errorParsing'));
          console.error('CSV parsing errors:', results.errors);
          return;
        }

        const headers = results.meta.fields || [];
        onDataLoaded(results.data, headers);
      },
      error: (error) => {
        onError?.(t('csv.errorReading'));
        console.error('CSV reading error:', error);
      }
    });

    // 重置 input 以允许重新上传同一文件
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={styles.container}>
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className={styles.fileInput}
      />
      <button onClick={handleButtonClick} className={styles.uploadButton}>
        📁 {t('csv.uploadButton')}
      </button>
    </div>
  );
};
