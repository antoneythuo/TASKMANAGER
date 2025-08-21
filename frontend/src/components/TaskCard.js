import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { Calendar, Flag, Clock } from 'lucide-react';
import { format, isOverdue } from 'date-fns';

const TaskCard = ({ task, index, onClick }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-100';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100';
      case 'low':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high':
        return '🔴';
      case 'medium':
        return '🟡';
      case 'low':
        return '🟢';
      default:
        return '⚪';
    }
  };

  const isTaskOverdue = task.dueDate && isOverdue(new Date(task.dueDate), new Date());

  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`task-card ${
            snapshot.isDragging ? 'shadow-lg rotate-2' : ''
          } ${isTaskOverdue ? 'border-red-300 bg-red-50' : ''}`}
          onClick={onClick}
        >
          {/* Task Header */}
          <div className="flex items-start justify-between mb-2">
            <h4 className="font-medium text-gray-900 line-clamp-2 flex-1">
              {task.title}
            </h4>
            <div className="flex items-center space-x-1 ml-2">
              <span className="text-sm">{getPriorityIcon(task.priority)}</span>
            </div>
          </div>

          {/* Task Description */}
          {task.description && (
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {task.description}
            </p>
          )}

          {/* Task Meta */}
          <div className="space-y-2">
            {/* Priority Badge */}
            <div className="flex items-center justify-between">
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                <Flag className="h-3 w-3 mr-1" />
                {task.priority}
              </span>
              
              {/* Due Date */}
              {task.dueDate && (
                <div className={`flex items-center text-xs ${
                  isTaskOverdue ? 'text-red-600' : 'text-gray-500'
                }`}>
                  <Calendar className="h-3 w-3 mr-1" />
                  <span className={isTaskOverdue ? 'font-medium' : ''}>
                    {format(new Date(task.dueDate), 'MMM dd')}
                  </span>
                  {isTaskOverdue && (
                    <span className="ml-1 text-red-600 font-medium">(Overdue)</span>
                  )}
                </div>
              )}
            </div>

            {/* Created Date */}
            <div className="flex items-center text-xs text-gray-400">
              <Clock className="h-3 w-3 mr-1" />
              Created {format(new Date(task.createdAt), 'MMM dd, yyyy')}
            </div>
          </div>

          {/* Drag Handle */}
          <div className="mt-3 pt-2 border-t border-gray-100">
            <div className="flex justify-center">
              <div className="w-8 h-1 bg-gray-300 rounded-full opacity-50"></div>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard; 