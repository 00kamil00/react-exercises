import { Component } from 'react';

class Count extends Component {
    render() {
        return (
            <p>Tasks: {this.props.count}</p>
        )
    }
}

export default Count;
