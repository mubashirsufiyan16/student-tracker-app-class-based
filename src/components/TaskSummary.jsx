import { Component } from 'react'

class TaskSummary extends Component {
  render() {
    const counts = this.props.tasks.reduce(
      (summary, task) => {
        summary.total += 1
        if (task.completed) {
          summary.completed += 1
        } else {
          summary.pending += 1
        }
        return summary
      },
      { total: 0, completed: 0, pending: 0 },
    )

    return this.props.render(counts)
  }
}

export default TaskSummary
