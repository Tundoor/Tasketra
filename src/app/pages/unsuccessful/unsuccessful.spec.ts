import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Unsuccessful } from './unsuccessful';

describe('Unsuccessful', () => {
  let component: Unsuccessful;
  let fixture: ComponentFixture<Unsuccessful>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Unsuccessful],
    }).compileComponents();

    fixture = TestBed.createComponent(Unsuccessful);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
