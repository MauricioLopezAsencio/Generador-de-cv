import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/cv-builder/pages/cv-builder-page/cv-builder-page').then(
        m => m.CvBuilderPageComponent,
      ),
  },
];
