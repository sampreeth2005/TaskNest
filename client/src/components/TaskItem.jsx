
import { useState } from 'react'

function TaskItem({ task, onStatusChange, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description)
  const [deadline, setDeadline] = useState(task.deadline || '')
  const [priority, setPriority] = useState(task.priority)

  function handleEdit() {
    setTitle(task.title)
    setDescription(task.description)
    setDeadline(task.deadline || '')
    setPriority(task.priority)
    setEditing(true)
  }

  function handleCancel() {
    handleEdit()
    setEditing(false)
  }

  async function handleSave() {
    await onUpdate(task.id, { title, description, deadline, priority })
    setEditing(false)
  }

  return (
    <div className="task-card">
      {editing ? (
        <>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            maxLength={100}
            placeholder="Task title"
          />

          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            maxLength={500}
            placeholder="Description"
          />

          <input
            type="date"
            value={deadline}
            onChange={e => setDeadline(e.target.value)}
          />

          <select value={priority} onChange={e => setPriority(e.target.value)}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button onClick={handleSave} disabled={!title.trim()}>
            Save
          </button>
          <button onClick={handleCancel}>Cancel</button>
        </>
      ) : (
        <>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <p>Deadline: {task.deadline || 'Not set'}</p>
          <p>Priority: {task.priority}</p>

          <select
            value={task.status}
            onChange={e => onStatusChange(task.id, e.target.value)}
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <button onClick={handleEdit}>Edit</button>
          <button onClick={() => onDelete(task.id)}>Delete</button>
        </>
      )}
    </div>
  )
}

export default TaskItem
