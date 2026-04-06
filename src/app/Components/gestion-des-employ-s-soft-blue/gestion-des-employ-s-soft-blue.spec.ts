import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionDesEmploySSoftBlue } from './gestion-des-employ-s-soft-blue';

describe('GestionDesEmploySSoftBlue', () => {
  let component: GestionDesEmploySSoftBlue;
  let fixture: ComponentFixture<GestionDesEmploySSoftBlue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionDesEmploySSoftBlue],
    }).compileComponents();

    fixture = TestBed.createComponent(GestionDesEmploySSoftBlue);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
