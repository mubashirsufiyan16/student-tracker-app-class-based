import { Component } from 'react'
import TaskForm from './TaskForm.jsx'
import TaskFilters from './TaskFilters.jsx'
import TaskSummary from './TaskSummary.jsx'
import TaskList from './TaskList.jsx'
import withEmptyState from './withEmptyState.jsx'

const TaskListWithEmptyState = withEmptyState(TaskList)

class TaskDashboard extends Component {
  getVisibleTasks() {
    const search = this.props.searchText.trim().toLowerCase()

    return this.props.tasks.filter((task) => {
      const matchesTitle = task.title.toLowerCase().includes(search)
      const matchesFilter =
        this.props.filter === 'all' ||
        (this.props.filter === 'completed' && task.completed) ||
        (this.props.filter === 'pending' && !task.completed)

      return matchesTitle && matchesFilter
    })
  }

  render() {
    const visibleTasks = this.getVisibleTasks()

    return (
      <main className="dashboard">
        <header className="dashboard-header">
          <p>STUDENT TASK TRACKER</p>
          <h1>Study Dashboard</h1>
          <span>Keep your study tasks in one place.</span>
        </header>

        <TaskSummary
          tasks={this.props.tasks}
          render={(counts) => (
            <section className="progress-cards">
              <article className="progress-card">
                <span>Total tasks</span>
                <strong>{counts.total}</strong>
              </article>
              <article className="progress-card">
                <span>Completed</span>
                <strong>{counts.completed}</strong>
              </article>
              <article className="progress-card">
                <span>Pending</span>
                <strong>{counts.pending}</strong>
              </article>
            </section>
          )}
        />

        <section className="dashboard-content">
          <TaskForm
            titleInput={this.props.titleInput}
            onAddTask={this.props.onAddTask}
          />

          <section className="task-section">
            <h2>My tasks</h2>

            <TaskFilters
              searchText={this.props.searchText}
              filter={this.props.filter}
              onSearchChange={this.props.onSearchChange}
              onFilterChange={this.props.onFilterChange}
            />

            <TaskListWithEmptyState
              tasks={visibleTasks}
              onToggleTask={this.props.onToggleTask}
              onDeleteTask={this.props.onDeleteTask}
            />
          </section>
        </section>
      </main>
    )
  }
}

export default TaskDashboard
