import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Layout } from './pages/layout/layout';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [

    { path: '', component: Login },
    { path: 'dashboard', component: Dashboard },
    {
        path:'',
        redirectTo:'login',
        pathMatch:'full'
    },
    {
        path:'login',
        component:Login
    },
    {
        path:'',
      //  component:Layout,
        children: [
            {
                path:'dashboard',
                component:Dashboard
            }
        ]
    },
    

    { 

    path: '', 
    component: Login

    },
    {
    path: 'dashboard', 
    component: Dashboard

    }

];




