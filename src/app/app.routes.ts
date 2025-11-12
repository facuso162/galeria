import { Routes } from '@angular/router';
import { AddPicturePage } from '@gallery/pages/add-picture-page/add-picture-page';
import { HomePage } from '@gallery/pages/home-page/home-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'add-picture',
    component: AddPicturePage,
  },
  {
    path: '**',
    component: HomePage,
  },
];
