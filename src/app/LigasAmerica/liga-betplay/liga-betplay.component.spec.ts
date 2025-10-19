import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LigaBetplayComponent } from './liga-betplay.component';

describe('LigaBetplayComponent', () => {
  let component: LigaBetplayComponent;
  let fixture: ComponentFixture<LigaBetplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LigaBetplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LigaBetplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
