import React from 'react';
import { Link } from 'react-router-dom';
import './Navigation.css';

function Navigation() {
  return (
    <nav className="sidebar">
      <h3>React Examples</h3>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/jsx-syntax">JSX Syntax</Link></li>
        <li><Link to="/state">State Management</Link></li>
        <li><Link to="/hooks">Hooks</Link></li>
        <li><Link to="/context">Context API</Link></li>
        <li><Link to="/events">Event Handling</Link></li>
      </ul>
    </nav>
  );
}

export default Navigation;