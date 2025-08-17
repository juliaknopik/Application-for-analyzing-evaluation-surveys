import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { SurveysService } from '../../shared/services/surveys.service';
import { map, Observable, Subject, takeUntil } from 'rxjs';
import { SurveysListResponseType } from '../../shared/types/responses/surveys-list-response.type';
import { isNull } from 'lodash';
import { FormBuilder, Validators } from '@angular/forms';
import { AnswersService } from '../../shared/services/answers.service';

@Component({
  selector: 'app-answers-forms',
  templateUrl: './answers-forms.component.html',
  styleUrls: ['./answers-forms.component.scss']
})
export class AnswersFormsComponent implements OnInit, OnDestroy {

  answersForm = this.fb.group({});
  isExpired = false;

  surveyDetailsQuestions: any[] = [];

  surveyDetails$: Observable<SurveysListResponseType | null> = this.surveysService.surveyDetails$
    .pipe(map((surveyDetails) => surveyDetails));

  surveyDetailsIsLoading$: Observable<boolean> = this.surveysService.surveyDetailsIsLoading$
    .pipe(map((surveyDetailsIsLoading) => surveyDetailsIsLoading));

  private params: ParamMap = this.route.snapshot.paramMap;
  private unsubscribe$ = new Subject<boolean>();

  get surveyId(): number {
    return Number(this.params.get('id'));
  }

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private surveysService: SurveysService,
    private answersService: AnswersService,
  ) {}

  ngOnInit(): void {
    this.isExpired = this.getIsExpired();

    this.surveysService.getDetailsSurvey(this.surveyId);

    this.surveysService.surveyDetails$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((surveyDetails) => {
        if (isNull(surveyDetails)) return;

        for (const [key, value] of Object.entries(surveyDetails)) {
          if (key.includes('question')) {
            if (!isNull(value)) {
              this.surveyDetailsQuestions.push(value);
              this.answersForm.addControl(key, this.fb.control('0', Validators.required));
            }
          }
        }
      });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next(true);
    this.unsubscribe$.complete();

    this.surveysService.clearDetailsSurvey();
  }

  onSubmit(): void {
    let answer: any = {}

    for (let i = 1; i <= 20; i++) {
      const value = this.answersForm.value['question' + (i)] ?? null;
      answer[`question${i}`] = value;
    }

    this.answersService.addAnswer({
      surveyId: this.surveyId,
      ...answer,
    });
  }

  private getIsExpired(): boolean {
    const expiredSurveysLocalStorage = localStorage.getItem('expiredSurveys');
    const expiredSurveys = isNull(expiredSurveysLocalStorage) ? [] : JSON.parse(expiredSurveysLocalStorage);
    return expiredSurveys.includes(this.surveyId);
  }
}
