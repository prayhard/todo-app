import { Todo, PRIORITY_CONFIG } from '../../types/todo';
import { useTranslation } from '../../i18n/useTranslation';
import styles from './TodoItem.module.css';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const priorityConfig = PRIORITY_CONFIG[todo.priority];
  const { t } = useTranslation();

  return (
    <li
      className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}
      style={{
        borderLeftColor: priorityConfig.borderColor,
        backgroundColor: priorityConfig.backgroundColor,
      }}
    >
      <input
        type="checkbox"
        className={styles.checkbox}
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span className={styles.todoText}>{todo.text}</span>
      <span
        className={styles.priorityBadge}
        style={{ backgroundColor: priorityConfig.badgeColor }}
      >
        {t(`priority.${todo.priority}`)}
      </span>
      <button
        className={styles.deleteBtn}
        onClick={() => onDelete(todo.id)}
      >
        {t('todoItem.deleteButton')}
      </button>
    </li>
  );
}
