import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionTest } from './gestion-test';

describe('GestionTest', () => {
  let component: GestionTest;
  let fixture: ComponentFixture<GestionTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionTest],
    }).compileComponents();

    fixture = TestBed.createComponent(GestionTest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
