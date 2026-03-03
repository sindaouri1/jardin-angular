import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListJardin } from './list-jardin';

describe('ListJardin', () => {
  let component: ListJardin;
  let fixture: ComponentFixture<ListJardin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListJardin],
    }).compileComponents();

    fixture = TestBed.createComponent(ListJardin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
