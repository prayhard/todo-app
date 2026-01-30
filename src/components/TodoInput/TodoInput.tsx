import { useState } from 'react';
import { Priority } from '../../types/todo';
import { useTranslation } from '../../i18n/useTranslation';
import styles from './TodoInput.module.css';

interface TodoInputProps {
  onAdd: (text: string, priority: Priority) => void;
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const { t } = useTranslation();

  const handleSubmit = () => {
    const trimmedText = text.trim();
    if (trimmedText === '') return;

    onAdd(trimmedText, priority);
    setText('');
    setPriority('medium');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className={styles.inputContainer}>
      <input
        type="text"
        className={styles.todoInput}
        placeholder={t('input.placeholder')}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <div className={styles.priorityContainer}>
        {(['high', 'medium', 'low'] as Priority[]).map((p) => (
          <button
            key={p}
            type="button"
            className={`${styles.priorityBtn} ${priority === p ? styles.active : ''}`}
            data-priority={p}
            onClick={() => setPriority(p)}
          >
            {t(`priority.${p}`)}
          </button>
        ))}
      </div>
      <button className={styles.addBtn} onClick={handleSubmit}>
        {t('input.addButton')}
      </button>
    </div>
  );
}
