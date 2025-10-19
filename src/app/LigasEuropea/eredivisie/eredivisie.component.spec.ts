import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EredivisieComponent } from './eredivisie.component';

describe('EredivisieComponent', () => {
  let component: EredivisieComponent;
  let fixture: ComponentFixture<EredivisieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EredivisieComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EredivisieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
