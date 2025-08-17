import { Component, OnInit } from '@angular/core';
import { SurveysService } from '../../../../shared/services/surveys.service';
import { map, Observable } from 'rxjs';
import { SurveysListResponseType } from '../../../../shared/types/responses/surveys-list-response.type';

@Component({
  selector: 'app-cards',
  templateUrl: './cards.component.html',
  styleUrls: ['./cards.component.scss']
})
export class CardsComponent implements OnInit {

  surveysList$: Observable<SurveysListResponseType[]> = this.surveysService.surveysList$
    .pipe(map((surveysList) => surveysList));

  surveysListIsLoading$: Observable<boolean> = this.surveysService.surveysListIsLoading$
    .pipe(map((surveysListIsLoading) => surveysListIsLoading));

  constructor(private surveysService: SurveysService) {}

  ngOnInit(): void {
    this.surveysService.getSurveysList();
  }

}
