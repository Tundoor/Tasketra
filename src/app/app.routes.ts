import { Routes } from '@angular/router';
import { Homepage } from './pages/homepage/homepage';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { LandingPage } from './pages/landing-page/landing-page';
import { Stale } from './pages/stale/stale';
import { Unsuccessful } from './pages/unsuccessful/unsuccessful';
import { Starred } from './pages/starred/starred';
import { Applications } from './pages/applications/applications';
import { Profile } from './pages/profile/profile';

export const routes: Routes = [
    { path: '', component: LandingPage },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'homepage', component: Homepage },
    { path: 'stale', component: Stale },
    { path: 'unsuccesful', component: Unsuccessful },
    { path: 'starred', component: Starred },
    { path: 'all', component: Applications },
    { path: 'profile', component: Profile }
];
