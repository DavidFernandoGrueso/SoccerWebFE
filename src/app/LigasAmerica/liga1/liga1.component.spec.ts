import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Liga1Component } from './liga1.component';

describe('Liga1Component', () => {
  let component: Liga1Component;
  let fixture: ComponentFixture<Liga1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Liga1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Liga1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
