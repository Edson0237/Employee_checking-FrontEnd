import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RSultatsDesValuationsSoftBlue } from './r-sultats-des-valuations-soft-blue';

describe('RSultatsDesValuationsSoftBlue', () => {
  let component: RSultatsDesValuationsSoftBlue;
  let fixture: ComponentFixture<RSultatsDesValuationsSoftBlue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RSultatsDesValuationsSoftBlue],
    }).compileComponents();

    fixture = TestBed.createComponent(RSultatsDesValuationsSoftBlue);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
