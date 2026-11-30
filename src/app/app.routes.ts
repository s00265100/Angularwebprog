import { Routes } from '@angular/router';
import { CarList } from './features/cars/pages/car-list/car-list';
import { CarDetails } from './features/cars/pages/car-details/car-details';
import { CarForm } from './features/cars/pages/car-form/car-form';
import { Register } from './features/auth/pages/register/register';
import { authGuard } from './core/auth/auth-guard';
import { Login } from './features/auth/pages/login/login';
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'cars',
    pathMatch: 'full'
  },
  {
    path: 'cars',
    component: CarList
  },
  {
    path: 'cars/new',
    component: CarForm
  },
  {
    path: 'cars/:id/edit',
    component: CarForm,
     canActivate: [authGuard]
  },
  {
    path: 'cars/:id',
    component: CarDetails
  },
  {
  path: 'login',
  component: Login
},
  {
    path:'register',
    component:Register
  }
];