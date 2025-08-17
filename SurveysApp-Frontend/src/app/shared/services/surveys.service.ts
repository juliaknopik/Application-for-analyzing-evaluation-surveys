import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, first, Observable } from 'rxjs';
import { SurveysListResponseType } from '../types/responses/surveys-list-response.type';
import { ConfigAPI } from '../utils/config';
import { environment } from '../../../environments/environment';
import { DefaultHttpResponseType } from '../types/responses/default-http-response.type';
import { SurveyAddRequestType } from '../types/requests/survey-add-request.type';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class SurveysService {

  // Pobieranie listy
  private surveysList: BehaviorSubject<SurveysListResponseType[]> = new BehaviorSubject<SurveysListResponseType[]>([]);
  private surveysListIsLoading: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  // Dodawanie listy
  private addSurveyIsLoading: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  // Usuwanie listy
  private delSurveyIsLoading: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  // Pobieranie szczegółów listy
  private surveyDetails: BehaviorSubject<SurveysListResponseType | null> = new BehaviorSubject<SurveysListResponseType | null>(null);
  private surveyDetailsIsLoading: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  get surveysList$(): Observable<SurveysListResponseType[]> {
    return this.surveysList.asObservable();
  }

  get surveysListIsLoading$(): Observable<boolean> {
    return this.surveysListIsLoading.asObservable();
  }

  get surveyDetails$(): Observable<SurveysListResponseType | null> {
    return this.surveyDetails.asObservable();
  }

  get surveyDetailsIsLoading$(): Observable<boolean> {
    return this.surveyDetailsIsLoading.asObservable();
  }

  constructor(
    private http: HttpClient,
    private snackbar: MatSnackBar,
    private router: Router,
  ) {}

  getSurveysList(): void {
    this.surveysListIsLoading.next(true);

    this.getSurveysListHttp()
      .pipe(first())
      .subscribe((surveysList) => {
        this.surveysList.next(surveysList);
        this.surveysListIsLoading.next(false);
      });
  }

  getSurveysListHttp(): Observable<SurveysListResponseType[]> {
    const url = `${environment.apiUrl}/surveys`;
    return this.http.get<SurveysListResponseType[]>(url, ConfigAPI.headers);
  }

  addSurvey(survey: SurveyAddRequestType): void {
    this.addSurveyIsLoading.next(true);

    this.addSurveyHttp(survey)
      .pipe(first())
      .subscribe((success) => {
        this.addSurveyIsLoading.next(false);
        this.snackbar.open(success.message, 'Ok', {
          duration: 2000,
        });
        this.router.navigate(['dashboard']);
      });
  }

  addSurveyHttp(survey: SurveyAddRequestType): Observable<DefaultHttpResponseType> {
    const url = `${environment.apiUrl}/surveys/add`;
    return this.http.post<DefaultHttpResponseType>(url, survey, ConfigAPI.headers);
  }

  delSurvey(id: number): void {
    this.delSurveyIsLoading.next(true);

    this.delSurveyHttp(id)
      .pipe(first())
      .subscribe((success) => {
        this.delSurveyIsLoading.next(false);
        this.snackbar.open(success.message, 'Ok', {
          duration: 2000,
        });

        // odświeżenie widoku
        this.getSurveysList();
      });
  }

  delSurveyHttp(id: number): Observable<DefaultHttpResponseType> {
    const url = `${environment.apiUrl}/surveys/delete/${id}`;
    return this.http.delete<DefaultHttpResponseType>(url, ConfigAPI.headers);
  }

  getDetailsSurvey(id: number): void {
    this.surveyDetailsIsLoading.next(true);

    this.getDetailsSurveyHttp(id)
      .pipe(first())
      .subscribe((surveyDetails) => {
        this.surveyDetails.next(surveyDetails);
        this.surveyDetailsIsLoading.next(false);
      });
  }

  getDetailsSurveyHttp(id: number): Observable<SurveysListResponseType> {
    const url = `${environment.apiUrl}/surveys/${id}`;
    return this.http.get<SurveysListResponseType>(url, ConfigAPI.headers);
  }

  clearDetailsSurvey(): void {
    this.surveyDetails.next(null);
  }

}
