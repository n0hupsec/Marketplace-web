import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthService } from './auth.service';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';

describe('AuthService', () => {
  const API = 'http://localhost:3000/users';
  let service: AuthService;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [RouterTestingModule], providers: [provideHttpClient(withXhr(), withInterceptorsFromDi()), provideHttpClientTesting()] });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.removeItem('auth');
  });

  it('registra un usuario con POST', () => {
    const user = { nombre: 'Ana', apellidos: 'Test', email: 'ana@test.com', password: 'Secreto123' };
    service.signUp(user).subscribe();
    const req = httpMock.expectOne(API);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(user);
    req.flush({ message: 'ok' });
  });

  it('el login pide la cookie de sesión (withCredentials) y publica el usuario', () => {
    let usuario: any;
    service.getUser().subscribe(u => (usuario = u));

    service.logIn({ email: 'ana@test.com', password: 'Secreto123' }).subscribe();
    const req = httpMock.expectOne(`${API}/login`);
    expect(req.request.method).toBe('POST');
    expect(req.request.withCredentials).toBeTrue();
    req.flush({ message: 'ok', user: { id: '1', nombre: 'Ana', apellidos: 'Test', email: 'ana@test.com' } });

    expect(usuario.email).toBe('ana@test.com');
  });

  it('el logout borra la sesión local y vuelve al inicio', () => {
    localStorage.setItem('auth', 'true');
    const navigate = spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));

    service.logOut();

    expect(localStorage.getItem('auth')).toBeNull();
    expect(navigate).toHaveBeenCalledWith(['/']);
  });
});
