import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { MeubleGuard } from './Meuble-guard';

describe('MeubleGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => MeubleGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
