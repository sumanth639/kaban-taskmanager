const STORAGE_KEY = 'kanban-tasks';

export const StorageManager = {
  getTasks: () => {
    try {
      const stored = window.localStorage?.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.warn('Failed to load tasks from storage:', error);
      return [];
    }
  },

  saveTasks: (tasks) => {
    try {
      window.localStorage?.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.warn('Failed to save tasks to storage:', error);
    }
  }
};
