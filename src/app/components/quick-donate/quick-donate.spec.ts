import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuickDonate } from './quick-donate';

describe('QuickDonate', () => {
  let component: QuickDonate;
  let fixture: ComponentFixture<QuickDonate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuickDonate],
    }).compileComponents();

    fixture = TestBed.createComponent(QuickDonate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
