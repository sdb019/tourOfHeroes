import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SediongComponent } from './sediong.component';

describe('SediongComponent', () => {
  let component: SediongComponent;
  let fixture: ComponentFixture<SediongComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SediongComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SediongComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
