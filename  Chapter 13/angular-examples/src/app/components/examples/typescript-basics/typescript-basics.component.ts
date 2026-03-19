import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Interface example
interface Point {
  x: number;
  y: number;
  description?: string;
}

// Class example
class Animal {
  constructor(public name: string) {}
  
  move(distance: number): void {
    console.log(`${this.name} moves ${distance} meters`);
  }
}

class Dog extends Animal {
  bark(): void {
    console.log("Woof! Woof!");
  }
}

@Component({
  selector: 'app-typescript-basics',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h1>TypeScript Basics Examples</h1>

      <div class="example-section">
        <h2>Type Declaration and Inference</h2>
        <p>Explicit: count = {{ count }} (type: number)</p>
        <p>Inferred: name = {{ name }} (type: string)</p>
        <p>Boolean: active = {{ active }} (type: boolean)</p>
      </div>

      <div class="example-section">
        <h2>Interfaces</h2>
        <p>Point: ({{ point.x }}, {{ point.y }})</p>
        <p *ngIf="point.description">Description: {{ point.description }}</p>
        <button (click)="updatePoint()">Update Point</button>
      </div>

      <div class="example-section">
        <h2>Classes and Inheritance</h2>
        <button (click)="createDog()">Create Dog</button>
        <button (click)="makeDogBark()">Make Dog Bark</button>
        <button (click)="makeDogMove()">Make Dog Move</button>
        <div class="log-container">
          <div *ngFor="let log of logs" class="log-entry">{{ log }}</div>
        </div>
      </div>

      <div class="example-section">
        <h2>Functions and Arrow Functions</h2>
        <p>Regular function result: {{ sum(5, 3) }}</p>
        <p>Arrow function result: {{ multiply(5, 3) }}</p>
        <button (click)="demonstrateArrowFunction()">Demonstrate Arrow Function</button>
      </div>

      <div class="example-section">
        <h2>Generic Types</h2>
        <p>Number box: {{ numberBox.getValue() }}</p>
        <p>String box: {{ stringBox.getValue() }}</p>
        <button (click)="updateBoxes()">Update Boxes</button>
      </div>

      <div class="example-section">
        <h2>Union and Intersection Types</h2>
        <p>ID (union): {{ displayId }}</p>
        <button (click)="toggleIdType()">Toggle ID Type</button>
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
      margin-bottom: 10px;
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
      margin-top: 15px;
      font-family: monospace;
      font-size: 0.9rem;
    }

    .log-entry {
      margin-bottom: 5px;
      padding: 5px;
      border-bottom: 1px solid #eee;
    }
  `]
})
export class TypeScriptBasicsComponent {
  // Type declarations
  count: number = 42;
  name = "Alice"; // inferred as string
  active = true; // inferred as boolean

  // Interface usage
  point: Point = { x: 10, y: 20, description: "Origin point" };

  // Class usage
  dog?: Dog;
  logs: string[] = [];

  // Generic class
  numberBox = new Box<number>(100);
  stringBox = new Box<string>("TypeScript");

  // Union type
  currentId: number | string = 123;
  displayId: string = '123';

  // Functions
  sum(a: number, b: number): number {
    return a + b;
  }

  // Arrow function
  multiply = (a: number, b: number): number => a * b;

  updatePoint(): void {
    this.point = { x: 50, y: 75, description: "Updated point" };
  }

  createDog(): void {
    this.dog = new Dog("Rex");
    this.addLog("Dog created: Rex");
  }

  makeDogBark(): void {
    if (this.dog) {
      this.dog.bark();
      this.addLog("Rex barks: Woof! Woof!");
    } else {
      this.addLog("No dog created yet");
    }
  }

  makeDogMove(): void {
    if (this.dog) {
      this.dog.move(10);
      this.addLog("Rex moves 10 meters");
    } else {
      this.addLog("No dog created yet");
    }
  }

  demonstrateArrowFunction(): void {
    const numbers = [1, 2, 3, 4];
    const doubled = numbers.map(n => n * 2);
    this.addLog(`Doubled: ${doubled.join(', ')}`);
  }

  updateBoxes(): void {
    this.numberBox = new Box<number>(Math.floor(Math.random() * 1000));
    this.stringBox = new Box<string>(`Value-${Math.floor(Math.random() * 100)}`);
  }

  toggleIdType(): void {
    if (typeof this.currentId === 'number') {
      this.currentId = 'ABC' + this.currentId;
    } else {
      this.currentId = parseInt(this.currentId.replace('ABC', ''));
    }
    this.displayId = String(this.currentId);
  }

  private addLog(message: string): void {
    this.logs.unshift(`[${new Date().toLocaleTimeString()}] ${message}`);
  }
}

// Generic class
class Box<T> {
  constructor(public value: T) {}
  
  getValue(): T {
    return this.value;
  }
}