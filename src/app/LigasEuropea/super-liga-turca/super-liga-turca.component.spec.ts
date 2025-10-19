import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuperLigaTurcaComponent } from './super-liga-turca.component';

describe('SuperLigaTurcaComponent', () => {
  let component: SuperLigaTurcaComponent;
  let fixture: ComponentFixture<SuperLigaTurcaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuperLigaTurcaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuperLigaTurcaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
