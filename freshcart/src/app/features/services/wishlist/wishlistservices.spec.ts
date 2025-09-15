import { TestBed } from '@angular/core/testing';

import { Wishlistservices } from './wishlistservices';

describe('Wishlistservices', () => {
  let service: Wishlistservices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Wishlistservices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
