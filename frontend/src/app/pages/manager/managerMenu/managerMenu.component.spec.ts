import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagerMenuComponent } from './managerMenu.component';

describe('ManagerComponent', () => {
  let component: ManagerMenuComponent;
  let fixture: ComponentFixture<ManagerMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ManagerMenuComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManagerMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
