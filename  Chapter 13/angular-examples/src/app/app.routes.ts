import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'typescript',
    loadComponent: () => import('./components/examples/typescript-basics/typescript-basics.component').then(m => m.TypeScriptBasicsComponent)
  },
  {
    path: 'data-binding',
    loadComponent: () => import('./components/examples/data-binding/data-binding.component').then(m => m.DataBindingComponent)
  },
  {
    path: 'lifecycle',
    loadComponent: () => import('./components/examples/lifecycle/lifecycle.component').then(m => m.LifecycleComponent)
  },
  {
    path: 'di',
    loadComponent: () => import('./components/examples/dependency-injection/dependency-injection.component').then(m => m.DependencyInjectionComponent)
  },
  {
    path: 'signals',
    loadComponent: () => import('./components/examples/signals/signals.component').then(m => m.SignalsComponent)
  }
];