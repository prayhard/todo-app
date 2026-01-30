export type Language = 'zh' | 'en';

export interface Translations {
  app: {
    title: string;
  };
  input: {
    placeholder: string;
    addButton: string;
  };
  priority: {
    high: string;
    medium: string;
    low: string;
  };
  filter: {
    all: string;
    active: string;
    completed: string;
  };
  todoItem: {
    deleteButton: string;
  };
  stats: {
    text: string;
    clearButton: string;
    completed: string;
  };
  emptyState: {
    message: string;
    subMessage: string;
  };
}

export const translations: Record<Language, Translations> = {
  zh: {
    app: { title: '📝 待办事项' },
    input: {
      placeholder: '添加新的待办事项...',
      addButton: '添加',
    },
    priority: {
      high: '高',
      medium: '中',
      low: '低',
    },
    filter: {
      all: '全部',
      active: '未完成',
      completed: '已完成',
    },
    todoItem: { deleteButton: '删除' },
    stats: {
      text: '共 {total} 项待办，{completed} 项已完成',
      clearButton: '清除已完成',
      completed: '已完成',
    },
    emptyState: {
      message: '暂无待办事项',
      subMessage: '添加你的第一个任务，开始高效的一天吧！',
    },
  },
  en: {
    app: { title: '📝 Todo List' },
    input: {
      placeholder: 'Add a new todo...',
      addButton: 'Add',
    },
    priority: {
      high: 'High',
      medium: 'Medium',
      low: 'Low',
    },
    filter: {
      all: 'All',
      active: 'Active',
      completed: 'Completed',
    },
    todoItem: { deleteButton: 'Delete' },
    stats: {
      text: '{total} total, {completed} completed',
      clearButton: 'Clear Completed',
      completed: 'completed',
    },
    emptyState: {
      message: 'No todos yet',
      subMessage: 'Add your first task and start a productive day!',
    },
  },
};
