
import { useState, useEffect } from 'react'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import {
  fetchTasks,
  createTask,
  updateTask as updateTaskAPI,
  deleteTask as deleteTaskAPI
} from '../services/taskService'

function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    fetchTasks()
      .then(data => {
        if (!ignore) {
          setTasks(data.map(task => ({ ...task, id: task._id })))
        }
      })
      .catch(() => {
        if (!ignore) setError('Failed to load tasks.')
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [])

  async function addTask(task) {
    const savedTask = await createTask(task)
    setTasks(current => [
      { ...savedTask, id: savedTask._id },
      ...current
    ])
  }

  async function updateStatus(id, status) {
    try {
      const updated = await updateTaskAPI(id, { status })
      setTasks(current => current.map(task =>
        task.id === id ? { ...updated, id: updated._id } : task
      ))
    } catch (error) {
      setError('Failed to update task status.')
    }
  }

  async function deleteTask(id) {
    try {
      await deleteTaskAPI(id)
      setTasks(current => current.filter(task => task.id !== id))
    } catch (error) {
      setError('Failed to delete task.')
    }
  }


  async function updateTask(id, updatedData) {
    try {
      const updated = await updateTaskAPI(id, updatedData)

      setTasks(current => current.map(task =>
        task.id === id ? { ...updated, id: updated._id } : task
      ))

      setError('')
    } catch (error) {
      setError('Failed to edit task.')
      throw error
    }
  }


  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase()) &&
    (filter === 'All' || task.status === filter)
  )

  const total = tasks.length
  const pending = tasks.filter(t => t.status === 'Pending').length
  const inProgress = tasks.filter(t => t.status === 'In Progress').length
  const completed = tasks.filter(t => t.status === 'Completed').length

  return (
    <div>
      <h1>TaskNest Dashboard</h1>

      {error && <p role="alert">{error}</p>}

      <div className="stats">
        <div>Total Tasks: {total}</div>
        <div>Pending: {pending}</div>
        <div>In Progress: {inProgress}</div>
        <div>Completed: {completed}</div>
      </div>

      <TaskForm onAddTask={addTask} />

      <input
        placeholder="Search tasks..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select value={filter} onChange={e => setFilter(e.target.value)}>
        <option>All</option>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <TaskList
          tasks={filteredTasks}
          onStatusChange={updateStatus}
          onDelete={deleteTask}
          onUpdate={updateTask}
          hasTasks={tasks.length > 0}
        />
      )}
    </div>
  )
}

export default Dashboard
