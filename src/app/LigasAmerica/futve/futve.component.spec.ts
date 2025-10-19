import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FUTVEComponent } from './futve.component';

describe('FUTVEComponent', () => {
  let component: FUTVEComponent;
  let fixture: ComponentFixture<FUTVEComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FUTVEComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FUTVEComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
