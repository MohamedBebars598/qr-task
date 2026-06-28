import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'scan',
    loadComponent: () =>
      import('./pages/scan/scan.component').then((m) => m.ScanComponent),
  },
  { path: '**', redirectTo: '' },
];
