import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Navigation from './components/Navigation';
import JSXSyntax from './components/examples/JSXSyntax';
import StateExample from './components/examples/StateExample';
import HooksExample from './components/examples/HooksExample';
import ContextExample from './components/examples/ContextExample';
import EventHandling from './components/examples/EventHandling';

function Home() {
  return (
    <div className="home">
      <h1>React Examples</h1>
      <p>Welcome to the React examples collection. This application demonstrates key concepts from the React chapter.</p>
      
      <div className="examples-grid">
        <div className="example-card">
          <h3>JSX Syntax</h3>
          <p>JavaScript XML syntax, expressions, and fragments.</p>
          <Link to="/jsx-syntax" className="btn">View Example</Link>
        </div>

        <div className="example-card">
          <h3>State Management</h3>
          <p>useState, useReducer, and immutable updates.</p>
          <Link to="/state" className="btn">View Example</Link>
        </div>

        <div className="example-card">
          <h3>Hooks</h3>
          <p>Built-in hooks and custom hooks.</p>
          <Link to="/hooks" className="btn">View Example</Link>
        </div>

        <div className="example-card">
          <h3>Context API</h3>
          <p>Sharing state without prop drilling.</p>
          <Link to="/context" className="btn">View Example</Link>
        </div>

        <div className="example-card">
          <h3>Event Handling</h3>
          <p>SyntheticEvents and event delegation.</p>
          <Link to="/events" className="btn">View Example</Link>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="app">
        <Navigation />
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jsx-syntax" element={<JSXSyntax />} />
            <Route path="/state" element={<StateExample />} />
            <Route path="/hooks" element={<HooksExample />} />
            <Route path="/context" element={<ContextExample />} />
            <Route path="/events" element={<EventHandling />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;