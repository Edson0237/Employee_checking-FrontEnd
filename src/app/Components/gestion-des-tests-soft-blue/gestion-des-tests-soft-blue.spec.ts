import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionDesTestsSoftBlue } from './gestion-des-tests-soft-blue';

describe('GestionDesTestsSoftBlue', () => {
  let component: GestionDesTestsSoftBlue;
  let fixture: ComponentFixture<GestionDesTestsSoftBlue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionDesTestsSoftBlue],
    }).compileComponents();

    fixture = TestBed.createComponent(GestionDesTestsSoftBlue);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
