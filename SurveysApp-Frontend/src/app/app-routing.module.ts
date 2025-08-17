import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LoginComponent } from './pages/login/login.component';
import { NewFormComponent } from './pages/new-form/new-form.component';
import { WelcomeComponent } from './pages/welcome/welcome.component';
import { AuthGuard } from './shared/guards/auth.guard';
import { SurveyDetailsComponent } from './pages/survey-details/survey-details.component';
import { AnswersFormsComponent } from './pages/answers-forms/answers-forms.component';

const routes: Routes = [
  { path: '', component: WelcomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'survey/:id', component: SurveyDetailsComponent, canActivate: [AuthGuard] },
  { path: 'dashboard/new-form', component: NewFormComponent, canActivate: [AuthGuard] },
  { path: 'answers-forms/:id', component: AnswersFormsComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
