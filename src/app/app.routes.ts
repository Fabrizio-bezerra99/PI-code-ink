import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Services } from './pages/services/services';
import { Scheduling } from './pages/scheduling/scheduling';

export const routes: Routes = [
  { path: '', component: Home, title: 'InkFlow Studio | Home' },
  { path: 'login', component: Login, title: 'Entrar | InkFlow Studio' },
  { path: 'servicos', component: Services, title: 'Serviços | InkFlow Studio' },
  { path: 'agendamento', component: Scheduling, title: 'Agendamento | InkFlow Studio' },
  { path: '**', redirectTo: '' }
];
