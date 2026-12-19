const mongoose = require('mongoose')
const Task = require('../models/Task')

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 })
    res.json(tasks)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.createTask = async (req, res) => {
  try {
    const { title, description, deadline, priority, status } = req.body

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: 'Task title is required'
      })
    }

    const task = await Task.create({
      title,
      description,
      deadline,
      priority,
      status
    })

    res.status(201).json(task)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

exports.updateTask = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: 'Invalid task ID' })
    }
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!task) return res.status(404).json({ message: 'Task not found' })
    res.json(task)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

exports.deleteTask = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: 'Invalid task ID' })
    }
    const task = await Task.findByIdAndDelete(req.params.id)

    if (!task) return res.status(404).json({ message: 'Task not found' })
    res.json({ message: 'Task deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}