import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParamTresDuProfilSoftBlue } from './param-tres-du-profil-soft-blue';

describe('ParamTresDuProfilSoftBlue', () => {
  let component: ParamTresDuProfilSoftBlue;
  let fixture: ComponentFixture<ParamTresDuProfilSoftBlue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParamTresDuProfilSoftBlue],
    }).compileComponents();

    fixture = TestBed.createComponent(ParamTresDuProfilSoftBlue);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
