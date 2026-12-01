import { TestBed } from '@angular/core/testing';
import { HTTP_INTERCEPTORS, HttpClient, provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { InterceptorService } from './interceptor.service';

describe('InterceptorService', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
    imports: [RouterTestingModule],
    providers: [{ provide: HTTP_INTERCEPTORS, useClass: InterceptorService, multi: true }, provideHttpClient(withXhr(), withInterceptorsFromDi()), provideHttpClientTesting()]
});
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
  });

  it('antes de llamar al API de Spring comprueba la sesión y reenvía la cookie del JWT', () => {
    http.get('http://localhost:8080/api/articulos').subscribe();

    const check = httpMock.expectOne('http://localhost:3000/users/check');
    expect(check.request.withCredentials).toBeTrue();
    check.flush({ message: 'ok' });

    const api = httpMock.expectOne('http://localhost:8080/api/articulos');
    expect(api.request.withCredentials)
      .withContext('sin withCredentials la cookie no llega y el backend responde 401')
      .toBeTrue();
    api.flush({ articulos: [] });
    httpMock.verify();
  });

  it('no altera las peticiones que no van al API de Spring', () => {
    http.post('http://localhost:3000/users', {}).subscribe();

    const req = httpMock.expectOne('http://localhost:3000/users');
    expect(req.request.withCredentials).toBeFalse();
    req.flush({});
    httpMock.verify();
  });

  it('si la sesión no es válida redirige a /session', () => {
    const navigate = spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
    http.get('http://localhost:8080/api/proveedores/page/0').subscribe({ error: () => {} });

    httpMock.expectOne('http://localhost:3000/users/check')
      .flush({ message: 'Acceso denegado' }, { status: 403, statusText: 'Forbidden' });

    expect(navigate).toHaveBeenCalledWith(['/session']);
  });
});
