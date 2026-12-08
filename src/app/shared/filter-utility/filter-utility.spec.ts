import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FilterUtility } from './filter-utility';

describe('FilterUtility', () => {
  let component: FilterUtility;
  let fixture: ComponentFixture<FilterUtility>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilterUtility],
    }).compileComponents();

    fixture = TestBed.createComponent(FilterUtility);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
