import { Component } from 'react'

function withEmptyState(WrappedComponent) {
  class WithEmptyState extends Component {
    render() {
      if (this.props.tasks.length === 0) {
        return <p className="empty-message">No tasks to display</p>
      }

      return <WrappedComponent {...this.props} />
    }
  }

  return WithEmptyState
}

export default withEmptyState
