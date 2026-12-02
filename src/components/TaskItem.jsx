import { Component } from 'react'

class TaskItem extends Component {

  handleToggle = () => {
    this.props.onToggleTask(this.props.task.id)
  }

  handleDelete = () => {
    this.props.onDeleteTask(this.props.task.id)
  }

  render() {
    const task = this.props.task

    return (
      <li className="task-row">

        <button
          className="complete-button"
          type="button"
          onClick={this.handleToggle}
        >
          {task.completed ? '✓' : '○'}
        </button>

        <div className="task-info">
          <strong className={task.completed ? 'completed' : ''}>
            {task.title}
          </strong>
          <span>{task.subject}</span>
        </div>

        <span className={`status ${task.completed ? 'status-complete' : ''}`}>
          {task.completed ? 'Completed' : 'Pending'}
        </span>

        <button
          className="delete-button"
          type="button"
          onClick={this.handleDelete}
        >
          Delete
        </button>

      </li>
    )
  }
}

export default TaskItem