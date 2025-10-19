import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LigaAUFComponent } from './liga-auf.component';

describe('LigaAUFComponent', () => {
  let component: LigaAUFComponent;
  let fixture: ComponentFixture<LigaAUFComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LigaAUFComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LigaAUFComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
