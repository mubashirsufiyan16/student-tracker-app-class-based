import { Component } from 'react'
import TaskItem from './TaskItem.jsx'

class TaskList extends Component {
  render() {
    return (
      <ul className="task-list">
        {this.props.tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleTask={this.props.onToggleTask}
            onDeleteTask={this.props.onDeleteTask}
          />
        ))}
      </ul>
    )
  }
}

export default TaskList
