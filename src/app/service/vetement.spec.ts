import { TestBed } from '@angular/core/testing';
import{ vetementService } from './vetement';

describe('vetementService', () => {
  let service: vetementService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(vetementService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});