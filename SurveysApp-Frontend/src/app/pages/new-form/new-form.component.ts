import { Component, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { SurveysService } from '../../shared/services/surveys.service';

@Component({
  selector: 'app-new-form',
  templateUrl: './new-form.component.html',
  styleUrls: ['./new-form.component.scss'],
})
export class NewFormComponent implements OnInit {

  form: FormGroup = this.fb.group({
    title: ['Tytuł ankiety', Validators.required],
    questions: this.fb.array([
      this.fb.group({
        content: ['test1', Validators.required],
      }),
      this.fb.group({
        content: ['test2', Validators.required],
      }),
      this.fb.group({
        content: ['test3', Validators.required],
      }),
    ], [
      Validators.minLength(1),
      Validators.maxLength(20)
    ]),
  });

  constructor(
    private fb: FormBuilder,
    private surveysService: SurveysService,
  ) {}

  ngOnInit(): void {}

  get questions(): FormArray {
    return this.form.get('questions') as FormArray;
  }

  removeQuestion(index: number): void {
    this.questions.removeAt(index);
  }

  addQuestion(): void {
    this.questions.push(
      this.fb.group({
        content: ['', Validators.required],
      })
    );
  }

  onSubmit(): void {
    let survey: any = {
      title: this.form.get('title')?.value,
    }

    for (let i = 1; i <= 20; i++) {
      const value = this.form.value.questions[i - 1]?.content ?? null;
      survey[`question${i}`] = value;
    }

    this.surveysService.addSurvey(survey);
  }
}
