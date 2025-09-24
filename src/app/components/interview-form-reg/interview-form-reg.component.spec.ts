import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterviewFormRegComponent } from './interview-form-reg.component';

describe('InterviewFormRegComponent', () => {
  let component: InterviewFormRegComponent;
  let fixture: ComponentFixture<InterviewFormRegComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterviewFormRegComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InterviewFormRegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
