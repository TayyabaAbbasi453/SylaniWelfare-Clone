import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaUpdates } from './media-updates';

describe('MediaUpdates', () => {
  let component: MediaUpdates;
  let fixture: ComponentFixture<MediaUpdates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediaUpdates],
    }).compileComponents();

    fixture = TestBed.createComponent(MediaUpdates);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
