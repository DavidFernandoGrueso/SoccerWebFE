import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LigaMXComponent } from './liga-mx.component';

describe('LigaMXComponent', () => {
  let component: LigaMXComponent;
  let fixture: ComponentFixture<LigaMXComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LigaMXComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LigaMXComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
