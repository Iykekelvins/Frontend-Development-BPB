import { Component, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signals',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h1>Angular Signals Examples</h1>

      <div class="example-section">
        <h2>Basic Signal</h2>
        <p>Count: {{ count() }}</p>
        <button (click)="increment()">Increment</button>
        <button (click)="decrement()">Decrement</button>
        <button (click)="reset()">Reset</button>
      </div>

      <div class="example-section">
        <h2>Computed Signal</h2>
        <p>Count: {{ count() }}</p>
        <p>Double Count (computed): {{ doubleCount() }}</p>
        <p>Is Even (computed): {{ isEven() ? 'Yes' : 'No' }}</p>
      </div>

      <div class="example-section">
        <h2>Multiple Signals</h2>
        <p>First Name: {{ firstName() }}</p>
        <p>Last Name: {{ lastName() }}</p>
        <p>Full Name (computed): {{ fullName() }}</p>
        <button (click)="changeName()">Change Name</button>
      </div>

      <div class="example-section">
        <h2>Effect Example</h2>
        <p>The effect runs automatically when count changes</p>
        <p>Check the browser console for effect logs</p>
        <div class="log-container">
          <div *ngFor="let log of effectLogs" class="log-entry">{{ log }}</div>
        </div>
      </div>

      <div class="example-section">
        <h2>What are Signals?</h2>
        <ul>
          <li>Signals are reactive primitives for managing state</li>
          <li>They automatically track dependencies</li>
          <li>Computed signals derive values from other signals</li>
          <li>Effects run side effects when signals change</li>
          <li>More efficient than Zone.js change detection</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .example-section {
      background: #f5f5f5;
      padding: 20px;
      margin-bottom: 20px;
      border-radius: 8px;
      border: 1px solid #ddd;
    }

    .example-section h2 {
      margin-top: 0;
      color: #1976d2;
    }

    button {
      padding: 8px 16px;
      background-color: #1976d2;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      margin-right: 10px;
    }

    button:hover {
      background-color: #1565c0;
    }

    .log-container {
      background: white;
      border: 1px solid #ddd;
      padding: 15px;
      max-height: 200px;
      overflow-y: auto;
      font-family: monospace;
      font-size: 0.9rem;
      margin-top: 15px;
    }

    .log-entry {
      margin-bottom: 5px;
      padding: 5px;
      border-bottom: 1px solid #eee;
    }
  `]
})
export class SignalsComponent {
  // Basic signal
  count = signal(0);

  // Computed signals
  doubleCount = computed(() => this.count() * 2);
  isEven = computed(() => this.count() % 2 === 0);

  // Multiple signals
  firstName = signal('John');
  lastName = signal('Doe');
  fullName = computed(() => `${this.firstName()} ${this.lastName()}`);

  effectLogs: string[] = [];

  constructor() {
    // Effect that runs when count changes
    effect(() => {
      const currentCount = this.count();
      const log = `Effect triggered: count = ${currentCount}`;
      console.log(log);
      this.effectLogs.unshift(`[${new Date().toLocaleTimeString()}] ${log}`);
    });
  }

  increment(): void {
    this.count.update(value => value + 1);
  }

  decrement(): void {
    this.count.update(value => value - 1);
  }

  reset(): void {
    this.count.set(0);
  }

  changeName(): void {
    const names = [
      { first: 'Alice', last: 'Smith' },
      { first: 'Bob', last: 'Johnson' },
      { first: 'Charlie', last: 'Brown' },
      { first: 'Diana', last: 'Prince' }
    ];
    const randomName = names[Math.floor(Math.random() * names.length)];
    this.firstName.set(randomName.first);
    this.lastName.set(randomName.last);
  }
}