import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImpectNumbers } from './impect-numbers';

describe('ImpectNumbers', () => {
  let component: ImpectNumbers;
  let fixture: ComponentFixture<ImpectNumbers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImpectNumbers],
    }).compileComponents();

    fixture = TestBed.createComponent(ImpectNumbers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
