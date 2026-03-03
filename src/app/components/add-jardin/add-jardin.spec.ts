import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddJardin } from './add-jardin';

describe('AddJardin', () => {
  let component: AddJardin;
  let fixture: ComponentFixture<AddJardin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddJardin],
    }).compileComponents();

    fixture = TestBed.createComponent(AddJardin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
