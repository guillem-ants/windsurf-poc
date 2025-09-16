import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/tasklist/tasklist.component').then(m => m.TasklistComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
