import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RapportsDeConformitSoftBlue } from './rapports-de-conformit-soft-blue';

describe('RapportsDeConformitSoftBlue', () => {
  let component: RapportsDeConformitSoftBlue;
  let fixture: ComponentFixture<RapportsDeConformitSoftBlue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RapportsDeConformitSoftBlue],
    }).compileComponents();

    fixture = TestBed.createComponent(RapportsDeConformitSoftBlue);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
