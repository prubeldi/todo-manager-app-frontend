import { useState } from 'react';
import { Edit, Trash2, Check, X } from 'lucide-react';
import { tasksAPI } from '../services/api';

const TaskItem = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [isLoading, setIsLoading] = useState(false);

  const handleUpdate = async () => {
    if (!editedTitle.trim()) return;
    
    setIsLoading(true);
    try {
      const response = await tasksAPI.update(task.id, {
        title: editedTitle,
        completed: task.completed
      });
      onUpdate(response.data);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating task:', error);
    }
    setIsLoading(false);
  };

  const handleToggleComplete = async () => {
    setIsLoading(true);
    try {
      const response = await tasksAPI.update(task.id, {
        title: task.title,
        completed: !task.completed
      });
      onUpdate(response.data);
    } catch (error) {
      console.error('Error toggling task:', error);
    }
    setIsLoading(false);
  };

  const handleDelete = async () => {
    setIsLoading(true);
    try {
      await tasksAPI.delete(task.id);
      onDelete(task.id);
    } catch (error) {
      console.error('Error deleting task:', error);
    }
    setIsLoading(false);
  };

  return (
    <div className={`flex items-center justify-between p-4 border rounded-lg ${
      task.completed ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'
    }`}>
      <div className="flex items-center space-x-3 flex-1">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggleComplete}
          disabled={isLoading}
          className="h-5 w-5 text-blue-600 rounded"
        />
        
        {isEditing ? (
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            className="flex-1 border border-gray-300 rounded px-3 py-2"
            autoFocus
          />
        ) : (
          <span className={`flex-1 ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
            {task.title}
          </span>
        )}
      </div>

      <div className="flex space-x-2">
        {isEditing ? (
          <>
            <button
              onClick={handleUpdate}
              disabled={isLoading}
              className="p-2 text-green-600 hover:bg-green-100 rounded"
            >
              <Check size={18} />
            </button>
            <button
              onClick={() => {
                setIsEditing(false);
                setEditedTitle(task.title);
              }}
              disabled={isLoading}
              className="p-2 text-red-600 hover:bg-red-100 rounded"
            >
              <X size={18} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              disabled={isLoading}
              className="p-2 text-blue-600 hover:bg-blue-100 rounded"
            >
              <Edit size={18} />
            </button>
            <button
              onClick={handleDelete}
              disabled={isLoading}
              className="p-2 text-red-600 hover:bg-red-100 rounded"
            >
              <Trash2 size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TaskItem;