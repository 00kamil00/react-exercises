import { Component } from 'react';
import Count from './Count.jsx'

class ClassInput extends Component {
  constructor(props) {
    super(props);

    this.state = {
      todos: ['Just some demo tasks', 'As an example'],
      inputVal: '',
      editVal: '',
      editingIndex: null,
    };

    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.handleEdit = this.handleEdit.bind(this);
    this.handleEditChange = this.handleEditChange.bind(this);
    this.handleResubmit = this.handleResubmit.bind(this);
  }

  handleInputChange(e) {
    this.setState((state) => ({
      ...state,
      inputVal: e.target.value,
    }));
  }

  handleSubmit(e) {
    e.preventDefault();
    this.setState((state) => ({
      todos: state.todos.concat(state.inputVal),
      inputVal: '',
    }));
  }

  handleDelete(todoToDelete) {
    this.setState((state) => ({
      todos: state.todos.filter((todo) => todo !== todoToDelete)
    }))
  }

  handleEdit(indexToEdit) {
    this.setState((state) => ({
      editVal: state.todos[indexToEdit],
      editingIndex: indexToEdit,
    }))
  }

  handleEditChange(e) {
    this.setState((state) => ({
      ...state,
      editVal: e.target.value
    }))
  }

  handleResubmit() {
    this.setState((state) => ({
      todos: state.todos.map((todo, index) => {
        if (index === state.editingIndex) {
          return state.editVal
        } else return todo
      }),
      editVal: '',
      editingIndex: null,
    }))
  }

  render() {
    return (
      <section>
        <h3>{this.props.name}</h3>
        {/* The input field to enter To-Do's */}
        <form onSubmit={this.handleSubmit}>
          <label htmlFor="task-entry">Enter a task: </label>
          <input
            type="text"
            name="task-entry"
            value={this.state.inputVal}
            onChange={this.handleInputChange}
          />
          <button type="submit">Submit</button>
        </form>
        <h4>All the tasks!</h4>
        {/* The list of all the To-Do's, displayed */}
        <ul>
          {this.state.todos.map((todo, index) => (
            <li key={todo}>
              {this.state.editingIndex === index ? 
              <>
                <input type='text' value={this.state.editVal} onChange={this.handleEditChange}/><button onClick={this.handleResubmit}>Resubmit</button>
              </> : <>
                {todo}<button onClick={() => this.handleEdit(index)}>Edit</button><button onClick={() => this.handleDelete(todo)}>Delete</button>
              </>}
            </li>
          ))}
        </ul>
        <Count count={this.state.todos.length}/>
      </section>
    );
  }
}

export default ClassInput;
