import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManagerSettingsComponent } from './settings.component';

describe('ManagerSettingsComponent', () => {
  let component: ManagerSettingsComponent;
  let fixture: ComponentFixture<ManagerSettingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ManagerSettingsComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ManagerSettingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
