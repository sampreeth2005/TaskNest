
const mongoose = require('mongoose')

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    default: '',
    maxlength: 500
  },
  deadline: {
    type: String,
    default: '',
    validate: {
      validator: function (value) {
        return value === '' || /^\d{4}-\d{2}-\d{2}$/.test(value)
      },
      message: 'Deadline must be in YYYY-MM-DD format'
    }
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed'],
    default: 'Pending'
  }
}, { timestamps: true })

module.exports = mongoose.model('Task', taskSchema)
