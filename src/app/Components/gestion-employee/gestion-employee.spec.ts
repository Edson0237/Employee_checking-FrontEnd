import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionEmployee } from './gestion-employee';

describe('GestionEmployee', () => {
  let component: GestionEmployee;
  let fixture: ComponentFixture<GestionEmployee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionEmployee],
    }).compileComponents();

    fixture = TestBed.createComponent(GestionEmployee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
