import { TestBed } from '@angular/core/testing';

import { Brandservices } from './brandservices';

describe('Brandservices', () => {
  let service: Brandservices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Brandservices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
