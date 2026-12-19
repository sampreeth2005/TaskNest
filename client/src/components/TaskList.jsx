import TaskItem from './TaskItem'

function TaskList({ tasks, onStatusChange, onDelete, onUpdate }) {
  return (
    <section>
      <h2>Your Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks yet. Add your first task!</p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        ))
      )}
    </section>
  )
}

export default TaskList