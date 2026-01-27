import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManagerStatsComponent } from './stats.component';

describe('ManagerStatsComponent', () => {
  let component: ManagerStatsComponent;
  let fixture: ComponentFixture<ManagerStatsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ManagerStatsComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ManagerStatsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
