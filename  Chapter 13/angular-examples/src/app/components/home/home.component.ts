import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="home">
      <h1>Angular Examples</h1>
      <p>Welcome to the Angular examples collection. This application demonstrates key concepts from the Angular chapter.</p>
      
      <div class="examples-grid">
        <div class="example-card" *ngFor="let example of examples">
          <h3>{{ example.title }}</h3>
          <p>{{ example.description }}</p>
          <a [routerLink]="example.route" class="btn">View Example</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home {
      padding: 20px;
    }

    .examples-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
      margin-top: 30px;
    }

    .example-card {
      background: #f5f5f5;
      padding: 20px;
      border-radius: 8px;
      border: 1px solid #ddd;
    }

    .example-card h3 {
      margin-top: 0;
      color: #1976d2;
    }

    .example-card p {
      color: #666;
      margin-bottom: 15px;
    }

    .btn {
      display: inline-block;
      padding: 8px 16px;
      background-color: #1976d2;
      color: white;
      text-decoration: none;
      border-radius: 4px;
    }

    .btn:hover {
      background-color: #1565c0;
    }
  `]
})
export class HomeComponent {
  examples = [
    {
      title: 'TypeScript Basics',
      description: 'Type declarations, interfaces, classes, and generics.',
      route: '/typescript'
    },
    {
      title: 'Data Binding',
      description: 'Interpolation, property binding, event binding, and two-way binding.',
      route: '/data-binding'
    },
    {
      title: 'Lifecycle Hooks',
      description: 'Component lifecycle methods and their execution order.',
      route: '/lifecycle'
    },
    {
      title: 'Dependency Injection',
      description: 'Services, providers, and hierarchical injectors.',
      route: '/di'
    },
    {
      title: 'Signals',
      description: 'Reactive state management with Angular Signals.',
      route: '/signals'
    }
  ];
}