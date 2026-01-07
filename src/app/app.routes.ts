import { Routes } from '@angular/router';
import { GetImg } from './pages/get-img/get-img';

export const routes: Routes = [

{ path: '', redirectTo: '/getimage', pathMatch: 'full' },
{path: 'getimage', component: GetImg},

];
