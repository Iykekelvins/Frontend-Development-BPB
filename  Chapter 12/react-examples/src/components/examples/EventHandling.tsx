import React, { useState } from 'react';

function EventHandling() {
  const [clickInfo, setClickInfo] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [submitted, setSubmitted] = useState("");

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setClickInfo(`Button clicked at coordinates (${e.clientX}, ${e.clientY})`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(inputValue);
    setInputValue("");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <div>
      <h1>Event Handling Examples</h1>

      <div className="example-section">
        <h2>Mouse Events</h2>
        <button onClick={handleClick}>Click Me</button>
        <p>{clickInfo}</p>
      </div>

      <div className="example-section">
        <h2>Form Events</h2>
        <form onSubmit={handleSubmit}>
          <input 
            type="text"
            value={inputValue}
            onChange={handleChange}
            placeholder="Type something"
          />
          <button type="submit">Submit</button>
        </form>
        {submitted && <p>You submitted: {submitted}</p>}
      </div>

      <div className="example-section">
        <h2>Event Modifiers</h2>
        <button onClick={(e) => {
          e.stopPropagation();
          alert('Event propagation stopped');
        }}>
          Stop Propagation
        </button>
      </div>

      <div className="example-section">
        <h2>SyntheticEvent</h2>
        <p>React wraps browser events in SyntheticEvent for cross-browser compatibility.</p>
        <button onClick={(e) => {
          console.log('SyntheticEvent:', e);
          console.log('Native event:', e.nativeEvent);
        }}>
          Log Event (check console)
        </button>
      </div>
    </div>
  );
}

export default EventHandling;