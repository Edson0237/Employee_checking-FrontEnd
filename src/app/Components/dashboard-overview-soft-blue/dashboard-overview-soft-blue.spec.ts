import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardOverviewSoftBlue } from './dashboard-overview-soft-blue';

describe('DashboardOverviewSoftBlue', () => {
  let component: DashboardOverviewSoftBlue;
  let fixture: ComponentFixture<DashboardOverviewSoftBlue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardOverviewSoftBlue],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardOverviewSoftBlue);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
