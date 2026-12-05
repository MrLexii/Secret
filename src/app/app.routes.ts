import { Routes } from '@angular/router';
import { Accueil } from './pages/accueil/accueil';
import { PageDetail } from './pages/page-detail/page-detail';

export const routes: Routes = [
  { path: '', component: Accueil, title: 'Accueil' },
  { path: 'page/:id', component: PageDetail },
  { path: '**', redirectTo: '' }
];