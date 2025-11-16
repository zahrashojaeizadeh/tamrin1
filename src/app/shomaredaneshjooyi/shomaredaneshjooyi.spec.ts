import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Shomaredaneshjooyi } from './shomaredaneshjooyi';

describe('Shomaredaneshjooyi', () => {
  let component: Shomaredaneshjooyi;
  let fixture: ComponentFixture<Shomaredaneshjooyi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Shomaredaneshjooyi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Shomaredaneshjooyi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
