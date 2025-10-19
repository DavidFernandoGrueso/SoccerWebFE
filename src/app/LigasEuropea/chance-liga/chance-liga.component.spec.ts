import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChanceLigaComponent } from './chance-liga.component';

describe('ChanceLigaComponent', () => {
  let component: ChanceLigaComponent;
  let fixture: ComponentFixture<ChanceLigaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChanceLigaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChanceLigaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
