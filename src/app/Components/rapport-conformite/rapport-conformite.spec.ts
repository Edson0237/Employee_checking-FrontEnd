import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RapportConformite } from './rapport-conformite';

describe('RapportConformite', () => {
  let component: RapportConformite;
  let fixture: ComponentFixture<RapportConformite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RapportConformite],
    }).compileComponents();

    fixture = TestBed.createComponent(RapportConformite);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
