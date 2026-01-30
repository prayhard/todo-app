import { Todo } from '../types/todo';

const STORAGE_KEY = 'todos';

export function loadTodos(): Todo[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];

    // Data migration: add priority field to old todos
    return parsed.map((todo: any) => ({
      id: todo.id,
      text: todo.text,
      completed: todo.completed,
      priority: todo.priority || 'medium', // Default to medium for old data
    }));
  } catch (error) {
    console.error('Failed to load todos from localStorage:', error);
    return [];
  }
}

export function saveTodos(todos: Todo[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Failed to save todos to localStorage:', error);
  }
}
