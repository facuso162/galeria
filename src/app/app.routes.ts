import { Routes } from '@angular/router';
import { HomePage } from './galery/pages/home-page/home-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: '**',
    component: HomePage,
  },
];
