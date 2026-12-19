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

  useEffect(() => {
    fetchTasks()
      .then(data => setTasks(data.map(task => ({ ...task, id: task._id }))))
      .catch(error => console.error(error))
  }, [])

  async function addTask(task) {
    try {
      const savedTask = await createTask(task)
      setTasks([...tasks, { ...savedTask, id: savedTask._id }])
    } catch (error) {
      console.error(error)
    }
  }

  async function updateStatus(id, status) {
    try {
      const updated = await updateTaskAPI(id, { status })
      setTasks(tasks.map(task =>
        task.id === id ? { ...updated, id: updated._id } : task
      ))
    } catch (error) {
      console.error(error)
    }
  }

  async function deleteTask(id) {
    try {
      await deleteTaskAPI(id)
      setTasks(tasks.filter(task => task.id !== id))
    } catch (error) {
      console.error(error)
    }
  }

  async function updateTask(id, updatedData) {
    try {
      const updated = await updateTaskAPI(id, updatedData)
      setTasks(tasks.map(task =>
        task.id === id ? { ...updated, id: updated._id } : task
      ))
    } catch (error) {
      console.error(error)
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

      <TaskList
        tasks={filteredTasks}
        onStatusChange={updateStatus}
        onDelete={deleteTask}
        onUpdate={updateTask}
      />
    </div>
  )
}

export default Dashboard