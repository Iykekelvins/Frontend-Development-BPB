import { Component, OnInit, OnChanges, OnDestroy, AfterViewInit, SimpleChanges, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lifecycle',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h1>Component Lifecycle Examples</h1>

      <div class="example-section">
        <h2>Lifecycle Events Log</h2>
        <div class="log-container">
          <div *ngFor="let log of lifecycleLogs" class="log-entry">
            {{ log }}
          </div>
        </div>
        <button (click)="triggerChange()">Trigger Change</button>
        <button (click)="clearLogs()">Clear Logs</button>
      </div>

      <div class="example-section">
        <h2>Current State</h2>
        <p>Component ID: {{ componentId }}</p>
        <p>Counter: {{ counter }}</p>
        <p>Data loaded: {{ dataLoaded ? 'Yes' : 'No' }}</p>
      </div>

      <div class="example-section">
        <h2>Lifecycle Methods</h2>
        <ul>
          <li><strong>ngOnChanges</strong>: Called when input properties change</li>
          <li><strong>ngOnInit</strong>: Called once after first ngOnChanges</li>
          <li><strong>ngAfterViewInit</strong>: Called after view initialization</li>
          <li><strong>ngOnDestroy</strong>: Called before component is destroyed</li>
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
      max-height: 400px;
      overflow-y: auto;
      font-family: monospace;
      font-size: 0.9rem;
      margin-bottom: 15px;
    }

    .log-entry {
      margin-bottom: 5px;
      padding: 5px;
      border-bottom: 1px solid #eee;
    }
  `]
})
export class LifecycleComponent implements OnInit, OnChanges, AfterViewInit, OnDestroy {
  @Input() externalData?: string;
  
  lifecycleLogs: string[] = [];
  componentId = this.generateId();
  counter = 0;
  dataLoaded = false;

  constructor() {
    this.addLog('Constructor called');
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.addLog(`ngOnChanges called - Changes: ${JSON.stringify(changes)}`);
  }

  ngOnInit(): void {
    this.addLog('ngOnInit called - Component initialized');
    // Simulate data loading
    setTimeout(() => {
      this.dataLoaded = true;
      this.addLog('Data loaded in ngOnInit');
    }, 1000);
  }

  ngAfterViewInit(): void {
    this.addLog('ngAfterViewInit called - View initialized');
  }

  ngOnDestroy(): void {
    this.addLog('ngOnDestroy called - Component about to be destroyed');
    console.log(`Component ${this.componentId} destroyed`);
  }

  triggerChange(): void {
    this.counter++;
    this.addLog(`Counter incremented to ${this.counter}`);
  }

  clearLogs(): void {
    this.lifecycleLogs = [];
  }

  private addLog(message: string): void {
    const timestamp = new Date().toLocaleTimeString();
    this.lifecycleLogs.unshift(`[${timestamp}] ${message}`);
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2, 10);
  }
}