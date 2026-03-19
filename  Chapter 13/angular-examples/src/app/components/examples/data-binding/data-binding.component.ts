import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './data-binding.component.html',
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

    input {
      padding: 8px;
      border: 1px solid #ccc;
      border-radius: 4px;
      margin-right: 10px;
    }

    .active {
      font-weight: bold;
      border: 2px solid #1976d2;
    }

    img {
      border-radius: 8px;
      border: 1px solid #ddd;
    }
  `]
})
export class DataBindingComponent {
  userName = 'Alice';
  currentDate = new Date();
  imageUrl = 'https://angular.io/assets/images/logos/angular/angular.png';
  imageAlt = 'Angular Logo';
  imageFilter = 'none';
  clickMessage = '';
  userInput = '';
  isActive = false;
  backgroundColor = '#e3f2fd';
  textColor = '#1976d2';
  isVisible = true;
  items = ['TypeScript', 'Angular', 'RxJS', 'Components'];
  logoColors = [
    { url: 'https://angular.io/assets/images/logos/angular/angular.png', color: 'ff6b6b' },
    { url: 'https://angular.io/assets/images/logos/angular/angular_solidBlack.png', color: '4ecdc4' },
    { url: 'https://angular.io/assets/images/logos/angular/angular.png', color: '45b7d1', filter: 'invert(1)' },
    { url: 'https://angular.io/assets/images/logos/angular/angular.png', color: 'f9ca24', filter: 'saturate(1.5) brightness(0.9)' }
  ];

  onButtonClick(): void {
    this.clickMessage = `Button clicked at ${new Date().toLocaleTimeString()}`;
  }

  onButtonClickWithEvent(event: MouseEvent): void {
    this.clickMessage = `Clicked at coordinates (${event.clientX}, ${event.clientY})`;
  }

  changeImage(): void {
    const colors = ['ff6b6b', '4ecdc4', '45b7d1', 'f9ca24'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const logoIndex = Math.floor(Math.random() * this.logoColors.length);
    const logo = this.logoColors[logoIndex];
    this.imageUrl = logo.url;
    this.imageFilter = logo.filter || 'none';
  }

  toggleActive(): void {
    this.isActive = !this.isActive;
  }

  changeColors(): void {
    const backgrounds = ['#e3f2fd', '#f3e5f5', '#e8f5e9', '#fff3e0'];
    const texts = ['#1976d2', '#7b1fa2', '#388e3c', '#f57c00'];
    const index = Math.floor(Math.random() * backgrounds.length);
    this.backgroundColor = backgrounds[index];
    this.textColor = texts[index];
  }

  toggleVisibility(): void {
    this.isVisible = !this.isVisible;
  }
}