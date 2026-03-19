import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <div class="app-container">
      <nav class="sidebar">
        <h3>Angular Examples</h3>
        <ul>
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a></li>
          <li><a routerLink="/typescript" routerLinkActive="active">TypeScript Basics</a></li>
          <li><a routerLink="/data-binding" routerLinkActive="active">Data Binding</a></li>
          <li><a routerLink="/lifecycle" routerLinkActive="active">Lifecycle</a></li>
          <li><a routerLink="/di" routerLinkActive="active">Dependency Injection</a></li>
          <li><a routerLink="/signals" routerLinkActive="active">Signals</a></li>
        </ul>
      </nav>
      
      <main class="content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      display: flex;
      min-height: 100vh;
    }

    .sidebar {
      width: 250px;
      background-color: #1976d2;
      padding: 20px;
      color: white;
    }

    .sidebar h3 {
      margin-bottom: 20px;
      color: white;
    }

    .sidebar ul {
      list-style: none;
      padding: 0;
    }

    .sidebar li {
      margin-bottom: 10px;
    }

    .sidebar a {
      color: white;
      text-decoration: none;
      display: block;
      padding: 8px 12px;
      border-radius: 4px;
    }

    .sidebar a:hover,
    .sidebar a.active {
      background-color: #1565c0;
    }

    .content {
      flex: 1;
      padding: 20px;
    }
  `]
})
export class AppComponent {
  title = 'angular-examples';
}