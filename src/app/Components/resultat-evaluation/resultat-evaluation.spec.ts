import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResultatEvaluation } from './resultat-evaluation';

describe('ResultatEvaluation', () => {
  let component: ResultatEvaluation;
  let fixture: ComponentFixture<ResultatEvaluation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultatEvaluation],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultatEvaluation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
