import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BehaviorSubject, first, Observable } from 'rxjs';
import { DefaultHttpResponseType } from '../types/responses/default-http-response.type';
import { environment } from '../../../environments/environment';
import { ConfigAPI } from '../utils/config';
import { AnswerAddPayloadType } from '../types/requests/answer-add-payload.type';
import { AnswersListResponseType } from '../types/responses/answers-list.response.type';
import { isNull } from 'lodash';

@Injectable({
  providedIn: 'root',
})
export class AnswersService {

  // Pobieranie listy
  private answersList: BehaviorSubject<AnswersListResponseType[]> = new BehaviorSubject<AnswersListResponseType[]>([]);
  private answersListIsLoading: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  // Dodawanie odpowiedzi
  private addAnswerIsLoading: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  private addAnswerSuccess: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  constructor(
    private http: HttpClient,
    private snackbar: MatSnackBar,
  ) {}

  get answersList$(): Observable<AnswersListResponseType[]> {
    return this.answersList.asObservable();
  }

  get answersListIsLoading$(): Observable<boolean> {
    return this.answersListIsLoading.asObservable();
  }

  getAnswersList(_surveyId?: number): void {
    this.answersListIsLoading.next(true);

    this.getAnswersListHttp()
      .pipe(first())
      .subscribe((answersList: AnswersListResponseType[]) => {
        const filteredAnswersList = _surveyId
          ? answersList.filter((answer: AnswersListResponseType) => answer.surveyId === _surveyId)
          : answersList;

        this.answersList.next(filteredAnswersList);
        this.answersListIsLoading.next(false);
      });
  }

  getAnswersListHttp(): Observable<AnswersListResponseType[]> {
    const url = `${environment.apiUrl}/answers`;
    return this.http.get<AnswersListResponseType[]>(url, ConfigAPI.headers);
  }

  addAnswer(answer: AnswerAddPayloadType): void {
    this.addAnswerIsLoading.next(true);

    this.addAnswerHttp(answer)
      .pipe(first())
      .subscribe((success) => {
        this.addAnswerIsLoading.next(false);
        this.snackbar.open(success.message, 'Ok', {
          duration: 2000,
        });
        this.saveExpiredInLocalStorage(answer);
      });
  }

  addAnswerHttp(answer: AnswerAddPayloadType): Observable<DefaultHttpResponseType> {
    const url = `${environment.apiUrl}/answers/add`;
    return this.http.post<DefaultHttpResponseType>(url, answer, ConfigAPI.headers);
  }

  clearDetailsSurvey(): void {
    this.answersList.next([]);
  }

  private saveExpiredInLocalStorage(answer: AnswerAddPayloadType): void {
    const expiredSurveysLocalStorage = localStorage.getItem('expiredSurveys');
    const expiredSurveys = isNull(expiredSurveysLocalStorage) ? [] : JSON.parse(expiredSurveysLocalStorage);
    expiredSurveys.push(answer.surveyId);
    localStorage.setItem('expiredSurveys', JSON.stringify(expiredSurveys));
    location.reload();
  }

}
