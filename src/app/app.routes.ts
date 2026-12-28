
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { List } from './pages/list/list';
import { Notfound } from './pages/notfound/notfound';
import { User } from './pages/user/user';
import { DetailConf } from './pages/detail-conf/detail-conf';
import { Organizers } from './pages/organizers/organizers';
import { FormOrganizers } from './pages/form-organizers/form-organizers';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'list', component: List },
   { path: 'user', component: User },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {path: 'organizers', component: Organizers },
  {path: 'conference/:id', component: DetailConf },
   {path: 'organizers/add', component: FormOrganizers },
  { path: '**', component: Notfound },


];
