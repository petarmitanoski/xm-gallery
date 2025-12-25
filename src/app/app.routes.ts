import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/photos/photos.component').then(m => m.PhotosComponent)
  },
  {
    path: 'favorites',
    loadComponent: () =>
      import('./components/favorites/favorites.component').then(m => m.FavoritesComponent)
  },
  {
    path: 'photo/:id',
    loadComponent: () =>
      import('./components/photo-details/photo-details.component').then(m => m.PhotoDetailsComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
