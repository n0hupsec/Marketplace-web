import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  let guard: AuthGuard;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [RouterTestingModule] });
    guard = TestBed.inject(AuthGuard);
    router = TestBed.inject(Router);
  });

  afterEach(() => localStorage.removeItem('auth'));

  it('deja entrar si hay sesión iniciada', () => {
    localStorage.setItem('auth', 'true');
    expect(guard.canActivate()).toBeTrue();
  });

  it('sin sesión bloquea la ruta y redirige a /session', () => {
    const navigate = spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
    expect(guard.canActivate()).toBeFalse();
    expect(navigate).toHaveBeenCalledWith(['/session']);
  });
});
