import { Routes } from '@angular/router';
import { ResumeFormComponent } from './pages/resume-form/resume-form.component';
import { ResultComponent } from './pages/result/result.component';

export const routes: Routes = [
  { path: '', component: ResumeFormComponent },
  { path: 'result', component: ResultComponent },
  { path: '**', redirectTo: '' }
];
