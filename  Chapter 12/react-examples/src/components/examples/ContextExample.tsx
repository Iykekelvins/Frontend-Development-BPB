import React from 'react';
import { ThemeProvider, useTheme } from '../shared/ThemeProvider';

function Toolbar() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const themeStyles = {
    padding: '20px',
    backgroundColor: theme === "light" ? "#ffffff" : "#282c34",
    color: theme === "light" ? "#000000" : "#ffffff",
    borderRadius: '8px',
    border: `2px solid ${theme === "light" ? "#ddd" : "#61dafb"}`
  };

  return (
    <div style={themeStyles}>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}

function ContextExample() {
  return (
    <div>
      <h1>Context API Examples</h1>

      <div className="example-section">
        <h2>Theme Context</h2>
        <p>This example demonstrates using Context API to share theme state without prop drilling.</p>
        <ThemeProvider>
          <Toolbar />
        </ThemeProvider>
      </div>

      <div className="example-section">
        <h2>How It Works</h2>
        <ul>
          <li><code>createContext</code> - Creates a context object</li>
          <li><code>Provider</code> - Supplies the value to descendants</li>
          <li><code>useContext</code> - Consumes the value in any child component</li>
        </ul>
        <p>No need to pass props through intermediate components!</p>
      </div>
    </div>
  );
}

export default ContextExample;