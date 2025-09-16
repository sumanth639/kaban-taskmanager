import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Circle, Clock, CheckCircle, Trash2 } from 'lucide-react';
import { StorageManager } from '../utils/StorageManager';
import TaskForm from './TaskForm';
import KanbanColumn from './KanbanColumn';

export default function KanbanBoard() {
  
  const [tasks, setTasks] = useState(StorageManager.getTasks());
  const [draggedTask, setDraggedTask] = useState(null);
  const [isOverDelete, setIsOverDelete] = useState(false);

  useEffect(() => {
    setTasks(StorageManager.getTasks());
  }, []);

  useEffect(() => {
    StorageManager.saveTasks(tasks);
  }, [tasks]);
  
  const handleAddTask = (newTask) => {
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const handleDragStart = (e, task) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = 'move';
  };
  const handleDragEnd = () => setDraggedTask(null);

  const handleDrop = (e, newStatus) => {
    if (!draggedTask) return;
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === draggedTask.id ? { ...task, status: newStatus } : task
      )
    );
  };

  const handleDeleteDragOver = (e) => {
    e.preventDefault();
    if (!draggedTask) return;
    setIsOverDelete(true);
  };

  const handleDeleteDragLeave = () => {
    setIsOverDelete(false);
  };

  const handleDeleteDrop = (e) => {
    e.preventDefault();
    if (!draggedTask) return;
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== draggedTask.id));
    setDraggedTask(null);
    setIsOverDelete(false);
  };

  const columns = [
    { status: 'todo', title: 'To Do', icon: Circle },
    { status: 'inprogress', title: 'In Progress', icon: Clock },
    { status: 'done', title: 'Done', icon: CheckCircle },
  ];

  return (
    <div className="min-h-screen bg-black p-4 sm:p-6">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Kanban Board
          </h1>
          <p className="text-gray-400">Organize your tasks efficiently</p>
        </motion.div>
        <div className="mb-8">
          <TaskForm onAddTask={handleAddTask} />
        </div>
        {/* Delete Drop Zone */}
        <div
          onDragOver={handleDeleteDragOver}
          onDragLeave={handleDeleteDragLeave}
          onDrop={handleDeleteDrop}
          className={`mb-6 rounded-lg border transition-all duration-200 ${
            isOverDelete ? 'border-red-500 bg-red-500/10' : 'border-gray-800 bg-gray-900'
          }`}
        >
          <div className="flex items-center justify-center gap-3 py-3">
            <Trash2 className={`w-5 h-5 ${isOverDelete ? 'text-red-400' : 'text-gray-400'}`} />
            <span className={`text-sm ${isOverDelete ? 'text-red-300' : 'text-gray-400'}`}>
              Drag here to delete task
            </span>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 overflow-x-auto pb-6">
          {columns.map((column, index) => (
            <motion.div
              key={column.status}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="min-w-full lg:min-w-[300px] flex-1"
            >
              <KanbanColumn
                status={column.status}
                title={column.title}
                icon={column.icon}
                tasks={tasks}
                onDrop={handleDrop}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
              />
            </motion.div>
          ))}
        </div>
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-gray-600 text-sm mt-12"
        >
          Built with React • Drag & drop to organize • Data persists automatically
        </motion.footer>
      </div>
    </div>
  );
}
