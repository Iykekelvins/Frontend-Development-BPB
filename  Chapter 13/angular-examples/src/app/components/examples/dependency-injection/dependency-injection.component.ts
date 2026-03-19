import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../services/data.service';
import { LoggingService } from '../../../services/logging.service';

@Component({
  selector: 'app-dependency-injection',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h1>Dependency Injection Examples</h1>

      <div class="example-section">
        <h2>Service Injection</h2>
        <p>Message from DataService: {{ message }}</p>
        <p>Services are injected via constructor</p>
      </div>

      <div class="example-section">
        <h2>Items from DataService</h2>
        <ul>
          <li *ngFor="let item of items; let i = index">
            {{ item }}
            <button (click)="removeItem(i)">Remove</button>
          </li>
        </ul>
        <button (click)="addItem()">Add Item</button>
      </div>

      <div class="example-section">
        <h2>Logging Service</h2>
        <button (click)="logMessage()">Log Message</button>
        <button (click)="clearLogs()">Clear Logs</button>
        <div class="log-container">
          <div *ngFor="let log of logs" class="log-entry">{{ log }}</div>
        </div>
      </div>

      <div class="example-section">
        <h2>How DI Works in Angular</h2>
        <ul>
          <li>Services are declared with <code>@Injectable</code></li>
          <li><code>providedIn: 'root'</code> makes it a singleton</li>
          <li>Services are injected via constructor parameters</li>
          <li>Angular's injector resolves dependencies automatically</li>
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
      margin-bottom: 10px;
    }

    button:hover {
      background-color: #1565c0;
    }

    .log-container {
      background: white;
      border: 1px solid #ddd;
      padding: 15px;
      max-height: 300px;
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

    code {
      background-color: #f0f0f0;
      padding: 2px 6px;
      border-radius: 3px;
      font-family: monospace;
    }
  `]
})
export class DependencyInjectionComponent {
  message: string;
  items: string[];
  logs: string[];

  constructor(
    private dataService: DataService,
    private loggingService: LoggingService
  ) {
    this.message = this.dataService.getMessage();
    this.items = this.dataService.getItems();
    this.logs = this.loggingService.getLogs();
    this.loggingService.log('DependencyInjectionComponent initialized');
  }

  addItem(): void {
    const newItem = `Item ${this.items.length + 1}`;
    this.dataService.addItem(newItem);
    this.loggingService.log(`Added: ${newItem}`);
    this.updateItems();
  }

  removeItem(index: number): void {
    const item = this.items[index];
    this.dataService.removeItem(index);
    this.loggingService.log(`Removed: ${item}`);
    this.updateItems();
  }

  logMessage(): void {
    this.loggingService.log('Custom log message from component');
    this.updateLogs();
  }

  clearLogs(): void {
    this.loggingService.clearLogs();
    this.updateLogs();
  }

  private updateItems(): void {
    this.items = this.dataService.getItems();
  }

  private updateLogs(): void {
    this.logs = this.loggingService.getLogs();
  }
}