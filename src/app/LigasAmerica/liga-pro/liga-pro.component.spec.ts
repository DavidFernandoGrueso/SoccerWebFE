import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LigaProComponent } from './liga-pro.component';

describe('LigaProComponent', () => {
  let component: LigaProComponent;
  let fixture: ComponentFixture<LigaProComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LigaProComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LigaProComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
