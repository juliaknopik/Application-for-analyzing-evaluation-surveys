import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnswersFormsComponent } from './answers-forms.component';

describe('WelcomeComponent', () => {
  let component: AnswersFormsComponent;
  let fixture: ComponentFixture<AnswersFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AnswersFormsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AnswersFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
