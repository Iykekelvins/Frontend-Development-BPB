import React from 'react';

interface HelloProps {
  name: string;
}

function Greeting({ name }: HelloProps) {
  return <h2>Hello, {name}!</h2>;
}

export default Greeting;