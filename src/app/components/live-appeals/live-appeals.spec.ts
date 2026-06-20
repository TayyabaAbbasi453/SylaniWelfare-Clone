import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LiveAppeals } from './live-appeals';

describe('LiveAppeals', () => {
  let component: LiveAppeals;
  let fixture: ComponentFixture<LiveAppeals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiveAppeals],
    }).compileComponents();

    fixture = TestBed.createComponent(LiveAppeals);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
