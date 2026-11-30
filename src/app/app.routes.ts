
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { List } from './pages/list/list';
import { Notfound } from './pages/notfound/notfound';
import { User } from './pages/user/user';
import { DetailConf } from './pages/detail-conf/detail-conf';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'list', component: List },
   { path: 'user', component: User },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {path: 'conference/:id', component: DetailConf },
  { path: '**', component: Notfound },


];
