import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Projects } from './projects/projects';
import { Resume } from './resume/resume';
import { Contact } from './contact/contact';

export const routes: Routes = [
    {path: 'home', component: Home},
    {path: 'about', component: About},
    {path: 'project', component: Projects},
    {path: 'resume', component: Resume},
    {path: 'contact', component: Contact},
    {path: '', redirectTo: '/home', pathMatch: 'full'}
];
