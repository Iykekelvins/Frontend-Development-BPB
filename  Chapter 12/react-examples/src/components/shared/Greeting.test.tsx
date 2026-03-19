import React from 'react';
import { render, screen } from '@testing-library/react';
import Greeting from './Greeting';

test('Greeting displays the given name', () => {
  render(<Greeting name="Alice" />);
  expect(screen.getByText('Hello, Alice!')).toBeInTheDocument();
});

test('Greeting displays different names', () => {
  const { rerender } = render(<Greeting name="Bob" />);
  expect(screen.getByText('Hello, Bob!')).toBeInTheDocument();
  
  rerender(<Greeting name="Charlie" />);
  expect(screen.getByText('Hello, Charlie!')).toBeInTheDocument();
});