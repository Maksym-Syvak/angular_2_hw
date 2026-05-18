import { Routes } from '@angular/router';
import { CoursesManagerPageComponent } from './pages/courses-manager-page/courses-manager-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: CoursesManagerPageComponent },
];
