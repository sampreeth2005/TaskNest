
import TaskItem from './TaskItem'

function TaskList({ tasks, onStatusChange, onDelete, onUpdate, hasTasks }) {
  return (
    <section>
      <h2>Your Tasks</h2>

      {tasks.length === 0 ? (
        <p>
          {hasTasks
            ? 'No matching tasks found.'
            : 'No tasks yet. Add your first task!'}
        </p>
      ) : (
        tasks.map(task => (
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
