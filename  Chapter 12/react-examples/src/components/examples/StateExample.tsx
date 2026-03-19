import React, { useState, useReducer } from 'react';
import Counter from '../shared/Counter';
import LoginForm from '../shared/LoginForm';

// Reducer for useReducer example
interface State {
  count: number;
}

type Action = 
  | { type: 'increment' }
  | { type: 'decrement' }
  | { type: 'reset' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return { count: 0 };
    default:
      return state;
  }
}

function StateExample() {
  const [message, setMessage] = useState("Hello");
  const [items, setItems] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  const [loginResult, setLoginResult] = useState("");

  const addItem = () => {
    if (inputValue.trim()) {
      // Immutable update
      setItems(prev => [...prev, inputValue]);
      setInputValue("");
    }
  };

  const removeItem = (index: number) => {
    // Immutable update
    setItems(prev => prev.filter((_, i) => i !== index));
  };

  const handleLogin = (username: string, password: string) => {
    setLoginResult(`Logged in as: ${username}`);
  };

  return (
    <div>
      <h1>State Management Examples</h1>

      <div className="example-section">
        <h2>useState - Simple State</h2>
        <p>Message: {message}</p>
        <button onClick={() => setMessage("Hello World!")}>
          Change Message
        </button>
      </div>

      <div className="example-section">
        <h2>useState - Counter Component</h2>
        <Counter />
      </div>

      <div className="example-section">
        <h2>useState - Immutable Array Updates</h2>
        <div style={{ marginBottom: '10px' }}>
          <input 
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder="Add item"
          />
          <button onClick={addItem}>Add Item</button>
        </div>
        <ul>
          {items.map((item, index) => (
            <li key={index}>
              {item}
              <button onClick={() => removeItem(index)} style={{ marginLeft: '10px' }}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="example-section">
        <h2>useReducer - Complex State</h2>
        <p>Count: {state.count}</p>
        <button onClick={() => dispatch({ type: 'increment' })}>+</button>
        <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
        <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
      </div>

      <div className="example-section">
        <h2>Lifting State Up</h2>
        <LoginForm onLogin={handleLogin} />
        {loginResult && <p style={{ marginTop: '10px', color: 'green' }}>{loginResult}</p>}
      </div>
    </div>
  );
}

export default StateExample;