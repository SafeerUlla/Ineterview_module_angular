import { Routes } from '@angular/router';
import { InterviewFormRegComponent } from './components/interview-form-reg/interview-form-reg.component';

export const routes: Routes = [
  { path: '', redirectTo: '/applicants', pathMatch: 'full' }, // Default route
  { path: 'applicants', component: InterviewFormRegComponent }, // Route for the form and table
];