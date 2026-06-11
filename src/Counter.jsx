import React from 'react';

class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { value: props.initialValue ?? 0 };
  }

  render() {
    const { value } = this.state;
    return React.createElement(
      'div',
      { className: 'counter' },
      React.createElement(
        'button',
        { className: 'counter__btn', onClick: () => this.setState(s => ({ value: s.value - 1 })) },
        '−'
      ),
      React.createElement('span', { className: 'counter__value' }, value),
      React.createElement(
        'button',
        { className: 'counter__btn', onClick: () => this.setState(s => ({ value: s.value + 1 })) },
        '+'
      )
    );
  }
}

export default Counter;
