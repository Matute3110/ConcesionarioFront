import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Autodetalles } from './autodetalles';

describe('Autodetalles', () => {
  let component: Autodetalles;
  let fixture: ComponentFixture<Autodetalles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Autodetalles]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Autodetalles);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
