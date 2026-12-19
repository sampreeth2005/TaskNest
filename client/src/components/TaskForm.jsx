import { useState } from 'react'

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [deadline, setDeadline] = useState('')
  const [priority, setPriority] = useState('Medium')

  function handleSubmit(event) {
    event.preventDefault()

    onAddTask({
      title,
      description,
      deadline,
      priority,
      status: 'Pending'
    })

    setTitle('')
    setDescription('')
    setDeadline('')
    setPriority('Medium')
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Task</h2>

      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title" required />

      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />

      <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button type="submit">Add Task</button>
    </form>
  )
}

export default TaskForm