import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Nabvar } from './pages/nabvar/nabvar';
import { Formularios } from './pages/home/formularios/formularios';
import { Products } from './pages/home/products/products';

export const routes: Routes = [

    {
        path: 'home',
        component: Home
    },
    {
      path: 'nabvar',
      component: Nabvar
    },
    {
      path: 'formularios',
      component: Formularios
    },
    {
      path: 'products',
      component: Products
    },
    {
        path: '',
        redirectTo: '/home',
        pathMatch: 'full'
    }
];
