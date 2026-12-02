import React, { Component } from 'react'
import TaskDashboard from './components/TaskDashboard.jsx'
import './App.css'
const storageKey = 'student-tracker-tasks' 
class App extends Component {
  constructor(props) {
    super(props)

    const savedTasks = localStorage.getItem(storageKey)

    this.state = {
      tasks: savedTasks ? JSON.parse(savedTasks) : [],
      searchText: '',
      filter: 'all',
    }

    this.titleInput = React.createRef()
  }

  componentDidMount() {
    this.titleInput.current.focus()

    window.addEventListener('keydown', this.handleKeyDown)
  }

  componentDidUpdate() {
    localStorage.setItem(
      storageKey,
      JSON.stringify(this.state.tasks)
    )
  }

  componentWillUnmount() {
    window.removeEventListener('keydown', this.handleKeyDown)
  }

  handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      this.setState({ searchText: '' })
    }
  }

  addTask = (title, subject) => {
    const newTask = {
      id: Date.now(),
      title,
      subject,
      completed: false,
    }

    this.setState({
      tasks: [...this.state.tasks, newTask],
    })
  }

  toggleTask = (id) => {
    const updatedTasks = this.state.tasks.map((task) => {
      if (task.id === id) {
        return { ...task, completed: !task.completed }
      }

      return task
    })

    this.setState({ tasks: updatedTasks })
  }

  deleteTask = (id) => {
    const updatedTasks = this.state.tasks.filter(
      (task) => task.id !== id
    )

    this.setState({ tasks: updatedTasks })
  }

  changeSearch = (event) => {
    this.setState({ searchText: event.target.value })
  }

  changeFilter = (event) => {
    this.setState({ filter: event.target.value })
  }

  render() {
    return (
      <TaskDashboard
        tasks={this.state.tasks}
        searchText={this.state.searchText}
        filter={this.state.filter}
        titleInput={this.titleInput}
        onAddTask={this.addTask}
        onToggleTask={this.toggleTask}
        onDeleteTask={this.deleteTask}
        onSearchChange={this.changeSearch}
        onFilterChange={this.changeFilter}
      />
    )
  }
}

export default App
