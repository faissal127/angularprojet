import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Registre } from './registre/registre';
import { Accueil } from './accueil/accueil';
import { Router } from '@angular/router';
export const routes: Routes = [
    {path:'login',component:Login},
       {path:'accueil',component:Accueil},
          {path:'',component:Registre},
];
