import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { SurveysService } from '../../shared/services/surveys.service';
import { combineLatest, map, Observable, Subject, takeUntil } from 'rxjs';
import { SurveysListResponseType } from '../../shared/types/responses/surveys-list-response.type';
import { ChartConfiguration } from 'chart.js';
import { isEmpty, isNull } from 'lodash';
import { AnswersService } from '../../shared/services/answers.service';
import { AnswersListResponseType } from '../../shared/types/responses/answers-list.response.type';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-survey-details',
  templateUrl: './survey-details.component.html',
  styleUrls: ['./survey-details.component.scss']
})
export class SurveyDetailsComponent implements OnInit, OnDestroy {

  // ------ Konfiguracja wykresu ------
  public barChartLegend = true;
  public barChartPlugins = [];

  public barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: []
  };

  public barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: false,
  };
  // ----------------------------------

  surveyDetailsQuestions: any[] = [];

  surveyDetails$: Observable<SurveysListResponseType | null> = this.surveysService.surveyDetails$
    .pipe(map((surveyDetails) => surveyDetails));

  surveyDetailsIsLoading$: Observable<boolean> = this.surveysService.surveyDetailsIsLoading$
    .pipe(map((surveyDetailsIsLoading) => surveyDetailsIsLoading));

  answersList$: Observable<AnswersListResponseType[]> = this.answersService.answersList$
    .pipe(map((answersList) => answersList));

  answersListIsLoading$: Observable<boolean> = this.answersService.answersListIsLoading$
    .pipe(map((answersListIsLoading) => answersListIsLoading));

  private params: ParamMap = this.route.snapshot.paramMap;
  private unsubscribe$ = new Subject<boolean>();

  get surveyId(): number {
    return Number(this.params.get('id'));
  }

  get answersFormLink(): string {
    return `/answers-forms/${this.surveyId}`;
  }

  get displayAnswersFormLink(): string {
    return `${environment.apiUrl}/answers-forms/${this.surveyId}`;
  }

  constructor(
    private route: ActivatedRoute,
    private surveysService: SurveysService,
    private answersService: AnswersService,
  ) {}

  ngOnInit(): void {
    this.surveysService.getDetailsSurvey(this.surveyId);
    this.answersService.getAnswersList(this.surveyId);

    combineLatest([
      this.answersList$,
      this.surveyDetails$,
    ])
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe(([answersList, surveyDetails]) => {
        if (isEmpty(answersList) || isNull(surveyDetails)) return;

        this.setSurveyDetailsQuestions(surveyDetails);
        this.setBarChartData();

        const answersListTemp: number[][] = answersList.map(() => []);

        this.surveyDetailsQuestions.forEach((survey, surveyIndex) => {
          answersList.forEach((answer, answerIndex) => {
            const key = `question${surveyIndex + 1}`;
            // @ts-ignore
            const value = answer[key];

            if (isNull(value)) return;
            answersListTemp[answerIndex].push(value);
          });
        });

        answersListTemp.forEach((answers, index) => {
          this.barChartData.datasets.push({
            data: answers,
            label: `Ankieta ${index + 1}`,
          });
        });
      });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next(true);
    this.unsubscribe$.complete();

    this.surveysService.clearDetailsSurvey();
    this.answersService.clearDetailsSurvey();
  }

  private setSurveyDetailsQuestions(surveyDetails: SurveysListResponseType): void {
    for (const [key, value] of Object.entries(surveyDetails)) {
      if (key.includes('question')) {
        if (!isNull(value)) {
          this.surveyDetailsQuestions.push(value);
        }
      }
    }
  }

  private setBarChartData(): void {
    this.surveyDetailsQuestions.forEach((survey, index) => {
      const label = `Pytanie ${index + 1}`;
      this.barChartData.labels?.push(label);
    })
  }

}
