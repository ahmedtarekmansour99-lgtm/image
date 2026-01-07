import { TestBed } from '@angular/core/testing';

import { Getimg } from './getimg';

describe('Getimg', () => {
  let service: Getimg;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Getimg);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
