import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'admin',
    loadComponent: () => import('./admin/admin.component').then(m => m.AdminComponent)
  },
  {
    path: ':pageId',
    loadComponent: () => import('./components/page-renderer.component').then(m => m.PageRendererComponent)
  },
  { path: '', redirectTo: '/home', pathMatch: 'full' }
];
