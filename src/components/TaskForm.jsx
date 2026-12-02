import { Component } from 'react'

class TaskForm extends Component {
  constructor(props) {
    super(props)
    this.state = {
      title: '',
      subject: '',
      error: '',
    }
  }

  handleChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value,
      error: '',
    })
  }

  handleSubmit = (event) => {
    event.preventDefault()

    const title = this.state.title.trim()
    const subject = this.state.subject.trim()

    if (!title || !subject) {
      this.setState({ error: 'Please enter both a task title and subject.' })
      return
    }

    this.props.onAddTask(title, subject)
    this.setState(
      { title: '', subject: '', error: '' },
      () => this.props.titleInput.current.focus(),
    )
  }

  render() {
    return (
      <section className="task-form-card">
        <h2>Add a task</h2>
        <form onSubmit={this.handleSubmit}>
          <label htmlFor="task-title">Task title</label>
          <input
            ref={this.props.titleInput}
            id="task-title"
            name="title"
            value={this.state.title}
            onChange={this.handleChange}
            placeholder="Enter title..."
            required
          />

          <label htmlFor="task-subject">Subject</label>
          <input
            id="task-subject"
            name="subject"
            value={this.state.subject}
            onChange={this.handleChange}
            placeholder="Enter subject..."
            required
          />

          {this.state.error && <p className="form-error">{this.state.error}</p>}
          <button className="add-button" type="submit">Add task</button>
        </form>
      </section>
    )
  }
}

export default TaskForm
