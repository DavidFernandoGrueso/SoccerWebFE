import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LigaNosComponent } from './liga-nos.component';

describe('LigaNosComponent', () => {
  let component: LigaNosComponent;
  let fixture: ComponentFixture<LigaNosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LigaNosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LigaNosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
