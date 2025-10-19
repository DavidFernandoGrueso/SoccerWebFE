import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParaguayComponent } from './paraguay.component';

describe('ParaguayComponent', () => {
  let component: ParaguayComponent;
  let fixture: ComponentFixture<ParaguayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParaguayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParaguayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
