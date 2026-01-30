import { useTodos } from './hooks/useTodos';
import { useFilter } from './hooks/useFilter';
import { TodoInput } from './components/TodoInput/TodoInput';
import { FilterBar } from './components/FilterBar/FilterBar';
import { TodoList } from './components/TodoList/TodoList';
import { TodoStats } from './components/TodoStats/TodoStats';
import { LanguageSwitcher } from './components/LanguageSwitcher/LanguageSwitcher';
import { useTranslation } from './i18n/useTranslation';
import styles from './App.module.css';

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, clearCompleted } = useTodos();
  const { currentFilter, setCurrentFilter, getFilteredTodos } = useFilter();
  const { t } = useTranslation();

  const filteredTodos = getFilteredTodos(todos);
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className={styles.container}>
      <div className={styles.decorativeCircle + ' ' + styles.decorativeCircle1} />
      <div className={styles.decorativeCircle + ' ' + styles.decorativeCircle2} />
      <LanguageSwitcher />
      <h1 className={styles.title}>{t('app.title')}</h1>
      <TodoInput onAdd={addTodo} />
      <FilterBar currentFilter={currentFilter} onFilterChange={setCurrentFilter} />
      <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
      <TodoStats total={todos.length} completed={completedCount} onClearCompleted={clearCompleted} />
    </div>
  );
}

export default App;
