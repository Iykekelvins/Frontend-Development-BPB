import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

test('Counter increments when button is clicked', () => {
  render(<Counter />);
  
  expect(screen.getByText(/current count: 0/i)).toBeInTheDocument();
  
  fireEvent.click(screen.getByText('Increment'));
  
  expect(screen.getByText(/current count: 1/i)).toBeInTheDocument();
});

test('Counter decrements when decrement button is clicked', () => {
  render(<Counter />);
  
  fireEvent.click(screen.getByText('Decrement'));
  
  expect(screen.getByText(/current count: -1/i)).toBeInTheDocument();
});

test('Counter resets when reset button is clicked', () => {
  render(<Counter />);
  
  fireEvent.click(screen.getByText('Increment'));
  fireEvent.click(screen.getByText('Increment'));
  fireEvent.click(screen.getByText('Reset'));
  
  expect(screen.getByText(/current count: 0/i)).toBeInTheDocument();
});