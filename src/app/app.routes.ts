// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';         // <-- revisa que exista src/app/login/login.ts
import { DashboardComponent } from './dashboard/dashboard'; 

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];
