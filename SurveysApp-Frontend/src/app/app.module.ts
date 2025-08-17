import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LoginComponent } from './pages/login/login.component';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { WelcomeComponent } from './pages/welcome/welcome.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { ToolbarComponent } from './pages/dashboard/components/toolbar/toolbar.component';
import { CardsComponent } from './pages/dashboard/components/cards/cards.component';
import { CardComponent } from './pages/dashboard/components/cards/card/card.component';
import { NewFormComponent } from './pages/new-form/new-form.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpClientModule } from '@angular/common/http';
import { AuthInterceptorProvider } from './shared/utils/auth.interceptor';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ProgressSpinnerComponent } from './shared/components/progress-spinner/progress-spinner.component';
import { SurveyDetailsComponent } from './pages/survey-details/survey-details.component';
import { AnswersFormsComponent } from './pages/answers-forms/answers-forms.component';
import { MatSliderModule } from '@angular/material/slider';
import { NgChartsModule } from 'ng2-charts';

// biblioteka do wykresów
// https://swimlane.github.io/ngx-charts/#/ngx-charts/bar-vertical
// https://swimlane.gitbook.io/ngx-charts/

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    WelcomeComponent,
    DashboardComponent,
    ToolbarComponent,
    CardsComponent,
    CardComponent,
    NewFormComponent,
    ProgressSpinnerComponent,
    SurveyDetailsComponent,
    AnswersFormsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    MatCardModule,
    MatInputModule,
    ReactiveFormsModule,
    MatIconModule,
    MatButtonModule,
    MatToolbarModule,
    MatMenuModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatSliderModule,
    NgChartsModule,
  ],
  providers: [AuthInterceptorProvider],
  bootstrap: [AppComponent],
})
export class AppModule {}
