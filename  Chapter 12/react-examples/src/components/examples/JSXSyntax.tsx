import React, { useState } from 'react';
import Greeting from '../shared/Greeting';

interface Product {
  name: string;
  price: number;
}

function JSXSyntax() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const userName = "Alice";
  const number1 = 10;
  const number2 = 20;
  const userAge = 33;

  const products: Product[] = [
    { name: 'Laptop', price: 999.99 },
    { name: 'Mouse', price: 29.99 },
    { name: 'Keyboard', price: 79.99 }
  ];

  const formatName = (user: { firstName: string; lastName: string }) => {
    return user.firstName + ' ' + user.lastName;
  };

  const user = { firstName: 'Alice', lastName: 'Smith' };

  return (
    <div>
      <h1>JSX Syntax Examples</h1>

      <div className="example-section">
        <h2>Implicit Expressions</h2>
        <p>Current date and time: {new Date().toLocaleString()}</p>
        <p>User name: {userName}</p>
      </div>

      <div className="example-section">
        <h2>Explicit Expressions</h2>
        <p>Result: {number1 + number2}</p>
        <p>Age: {userAge}</p>
      </div>

      <div className="example-section">
        <h2>Function Calls</h2>
        <p>Formatted name: {formatName(user)}</p>
      </div>

      <div className="example-section">
        <h2>Conditional Rendering</h2>
        {isLoggedIn ? (
          <p>User is logged in.</p>
        ) : (
          <p>Guest user.</p>
        )}
        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
          Toggle Login State
        </button>
      </div>

      <div className="example-section">
        <h2>Loops with map()</h2>
        <ul>
          {products.map(product => (
            <li key={product.name}>
              Product: {product.name} - Price: {product.price} €
            </li>
          ))}
        </ul>
      </div>

      <div className="example-section">
        <h2>Fragments</h2>
        <>
          <h3>Title in Fragment</h3>
          <p>Paragraph in Fragment</p>
        </>
      </div>

      <div className="example-section">
        <h2>Component Usage</h2>
        <Greeting name="Dario" />
        <Greeting name={userName} />
      </div>
    </div>
  );
}

export default JSXSyntax;