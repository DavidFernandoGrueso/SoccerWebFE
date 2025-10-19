import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BelgianProLeagueComponent } from './belgian-pro-league.component';

describe('BelgianProLeagueComponent', () => {
  let component: BelgianProLeagueComponent;
  let fixture: ComponentFixture<BelgianProLeagueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BelgianProLeagueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BelgianProLeagueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
