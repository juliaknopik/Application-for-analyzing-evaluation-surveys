import { Component, Input } from '@angular/core';
import { SurveysListResponseType } from '../../../../../shared/types/responses/surveys-list-response.type';
import { SurveysService } from '../../../../../shared/services/surveys.service';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent {

  @Input() survey!: SurveysListResponseType;

  constructor(private surveysService: SurveysService) {}

  removeSurvey(id: number): void {
    this.surveysService.delSurvey(id);
  }

}
