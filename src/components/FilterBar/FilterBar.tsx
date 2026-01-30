import { FilterType } from '../../types/todo';
import { useTranslation } from '../../i18n/useTranslation';
import styles from './FilterBar.module.css';

interface FilterBarProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export function FilterBar({ currentFilter, onFilterChange }: FilterBarProps) {
  const { t } = useTranslation();

  const filters: { value: FilterType; label: string }[] = [
    { value: 'all', label: t('filter.all') },
    { value: 'active', label: t('filter.active') },
    { value: 'completed', label: t('filter.completed') },
  ];

  return (
    <div className={styles.filterContainer}>
      {filters.map((filter) => (
        <button
          key={filter.value}
          data-filter={filter.value}
          className={`${styles.filterBtn} ${
            currentFilter === filter.value ? styles.active : ''
          }`}
          onClick={() => onFilterChange(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
