import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Testimonails } from './testimonails';

describe('Testimonails', () => {
  let component: Testimonails;
  let fixture: ComponentFixture<Testimonails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Testimonails],
    }).compileComponents();

    fixture = TestBed.createComponent(Testimonails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
