import { Component } from 'react'

class TaskFilters extends Component {
  render() {
    return (
      <div className="filters">
        <label className="search-box">
          <span className="visually-hidden">Search tasks by title</span>
          <input
            type="search"
            placeholder="Search tasks..."
            value={this.props.searchText}
            onChange={this.props.onSearchChange}
          />
        </label>

        <label>
          <span className="visually-hidden">Filter tasks</span>
          <select value={this.props.filter} onChange={this.props.onFilterChange}>
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
        </label>
      </div>
    )
  }
}

export default TaskFilters
