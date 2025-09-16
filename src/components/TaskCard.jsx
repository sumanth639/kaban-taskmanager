import React from 'react';
import { motion } from 'framer-motion';
import { GripVertical, Calendar } from 'lucide-react';

export default function TaskCard({ task, onDragStart, onDragEnd }) {
  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -1 }}
      draggable
      onDragStart={(e) => onDragStart(e, task)}
      onDragEnd={onDragEnd}
      className="bg-gray-800 border border-gray-700 rounded-lg p-4 shadow-sm hover:shadow-md  transition-all duration-200 cursor-grab active:cursor-grabbing group"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-medium text-white flex-1 leading-tight">{task.title}</h3>
        <GripVertical className="w-4 h-4 text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {task.description && (
        <p className="text-gray-400 text-sm mb-3 leading-relaxed">{task.description}</p>
      )}

      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          <span>{formatDate(task.createdAt)}</span>
        </div>
      </div>
    </motion.div>
  );
}
