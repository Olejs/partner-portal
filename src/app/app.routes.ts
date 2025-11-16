import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'partners',
    pathMatch: 'full'
  },
  {
    path: 'partners',
    loadComponent: () =>
      import('./features/partners/partners').then(m => m.PartnersComponent)
  },
  {
    path: '**',
    redirectTo: 'partners'
  }
];
