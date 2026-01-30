import { useState } from 'react';
import { Todo, FilterType } from '../types/todo';

export function useFilter() {
  const [currentFilter, setCurrentFilter] = useState<FilterType>('all');

  const getFilteredTodos = (todos: Todo[]): Todo[] => {
    switch (currentFilter) {
      case 'active':
        return todos.filter((todo) => !todo.completed);
      case 'completed':
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  };

  return {
    currentFilter,
    setCurrentFilter,
    getFilteredTodos,
  };
}
