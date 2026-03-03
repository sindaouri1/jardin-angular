import { TestBed } from '@angular/core/testing';

import { Jardin } from './jardin';

describe('Jardin', () => {
  let service: Jardin;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Jardin);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
