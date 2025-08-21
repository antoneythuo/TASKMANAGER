import React from 'react';
import { Droppable } from 'react-beautiful-dnd';
import TaskCard from './TaskCard';

const KanbanColumn = ({ column, tasks, onTaskClick }) => {
  return (
    <div className="kanban-column">
      <div className="mb-4">
        <h3 className={`text-lg font-semibold text-gray-800 ${column.color} px-3 py-2 rounded-lg`}>
          {column.title}
        </h3>
        <span className="text-sm text-gray-500">
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </span>
      </div>
      
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`min-h-[400px] transition-colors duration-200 ${
              snapshot.isDraggingOver ? 'bg-gray-100' : ''
            }`}
          >
            {tasks.map((task, index) => (
              <TaskCard
                key={task._id}
                task={task}
                index={index}
                onClick={() => onTaskClick(task)}
              />
            ))}
            {provided.placeholder}
            
            {tasks.length === 0 && (
              <div className="text-center text-gray-400 py-8">
                <p>No tasks yet</p>
                <p className="text-sm">Drag tasks here or create new ones</p>
              </div>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default KanbanColumn; 