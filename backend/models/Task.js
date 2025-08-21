const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['todo', 'in-progress', 'done'],
    default: 'todo'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  dueDate: {
    type: Date
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  history: [{
    action: {
      type: String,
      enum: ['created', 'updated', 'status-changed', 'priority-changed', 'due-date-changed']
    },
    field: String,
    oldValue: mongoose.Schema.Types.Mixed,
    newValue: mongoose.Schema.Types.Mixed,
    timestamp: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Add history entry before saving
taskSchema.pre('save', function(next) {
  if (this.isNew) {
    this.history.push({
      action: 'created',
      timestamp: new Date()
    });
  } else if (this.isModified()) {
    const modifiedFields = this.modifiedPaths();
    modifiedFields.forEach(field => {
      if (field !== 'history' && field !== 'updatedAt') {
        this.history.push({
          action: 'updated',
          field: field,
          oldValue: this._original[field],
          newValue: this[field],
          timestamp: new Date()
        });
      }
    });
  }
  next();
});

// Method to change status with history tracking
taskSchema.methods.changeStatus = function(newStatus) {
  const oldStatus = this.status;
  this.status = newStatus;
  this.history.push({
    action: 'status-changed',
    field: 'status',
    oldValue: oldStatus,
    newValue: newStatus,
    timestamp: new Date()
  });
  return this.save();
};

// Method to change priority with history tracking
taskSchema.methods.changePriority = function(newPriority) {
  const oldPriority = this.priority;
  this.priority = newPriority;
  this.history.push({
    action: 'priority-changed',
    field: 'priority',
    oldValue: oldPriority,
    newValue: newPriority,
    timestamp: new Date()
  });
  return this.save();
};

module.exports = mongoose.model('Task', taskSchema); 