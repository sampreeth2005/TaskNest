import { useState } from 'react'

function TaskItem({ task, onStatusChange, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description)

  function handleSave() {
    onUpdate(task.id, { title, description })
    setEditing(false)
  }

  return (
    <div className="task-card">
      {editing ? (
        <>
          <input value={title} onChange={e => setTitle(e.target.value)} />
          <textarea value={description} onChange={e => setDescription(e.target.value)} />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setEditing(false)}>Cancel</button>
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
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={() => onDelete(task.id)}>Delete</button>
        </>
      )}
    </div>
  )
}

export default TaskItem