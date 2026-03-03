import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditJardin } from './edit-jardin';

describe('EditJardin', () => {
  let component: EditJardin;
  let fixture: ComponentFixture<EditJardin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditJardin],
    }).compileComponents();

    fixture = TestBed.createComponent(EditJardin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
