export const generateId = () =>
  `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
