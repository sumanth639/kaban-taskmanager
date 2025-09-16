import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TaskCard from './TaskCard';

export default function KanbanColumn({
  status,
  title,
  tasks,
  onDrop,
  onDragStart,
  onDragEnd,
  icon: Icon,
}) {
  const [isDragOver, setIsDragOver] = useState(false);
  const columnTasks = tasks.filter((task) => task.status === status);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };
  const handleDragLeave = () => setIsDragOver(false);
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    onDrop(e, status);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex-1 min-h-[500px] lg:min-h-[600px]"
    >
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`h-full bg-gray-900 border border-gray-700 rounded-lg p-3 sm:p-5 transition-all duration-300 ${
          isDragOver ? 'border-primary bg-gray-850' : ''
        }`}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Icon className="w-5 h-5 text-gray-400" />
            <h2 className="text-lg font-medium text-white">{title}</h2>
            <span className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded-full">
              {columnTasks.length}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {columnTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
              />
            ))}
          </AnimatePresence>

          {columnTasks.length === 0 && !isDragOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8 lg:py-12 text-gray-500"
            >
              <Icon className="w-8 h-8 mx-auto mb-2 text-primary opacity-50" />
              <p className="text-sm">No tasks</p>
            </motion.div>
          )}

          {isDragOver && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="border-2 border-dashed border-primary rounded-lg p-8 text-center text-primary bg-gray-800 bg-opacity-50"
            >
              Drop task here
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
