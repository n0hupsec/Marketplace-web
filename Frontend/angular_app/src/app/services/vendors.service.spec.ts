import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { VendorsService } from './vendors.service';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';

describe('VendorsService', () => {
  const API = 'http://localhost:8080/api/proveedores';
  let service: VendorsService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [], providers: [provideHttpClient(withXhr(), withInterceptorsFromDi()), provideHttpClientTesting()] });
    service = TestBed.inject(VendorsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('pide una página de proveedores', () => {
    service.getVendors(1).subscribe(res => expect(res.content.length).toBe(1));
    const req = httpMock.expectOne(`${API}/page/1`);
    expect(req.request.method).toBe('GET');
    req.flush({ content: [{ id: 'a' }] });
  });

  it('busca proveedores por nombre', () => {
    service.searchVendors('Tecno').subscribe();
    httpMock.expectOne(`${API}/search/Tecno`).flush([]);
  });

  it('crea un proveedor con POST', () => {
    const nuevo = { nombre: 'Tecno', cif: 'B10000002', email: 'a@b.es' };
    service.postVendor(nuevo).subscribe();
    const req = httpMock.expectOne(API);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(nuevo);
    req.flush({ message: 'creado' });
  });

  it('obtiene un proveedor por su id', () => {
    service.getVendor('abc').subscribe(v => expect(v.nombre).toBe('Tecno'));
    const req = httpMock.expectOne(`${API}/abc`);
    expect(req.request.method).toBe('GET');
    req.flush({ id: 'abc', nombre: 'Tecno' });
  });

  it('actualiza un proveedor con PUT enviando los datos', () => {
    service.updateVendor('abc', { localidad: 'Sevilla' }).subscribe();
    const req = httpMock.expectOne(`${API}/abc`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({ localidad: 'Sevilla' });
    req.flush({});
  });

  it('elimina un proveedor con DELETE', () => {
    service.deleteVendor('abc').subscribe();
    const req = httpMock.expectOne(`${API}/abc`);
    expect(req.request.method).toBe('DELETE');
    req.flush({ message: 'eliminado' });
  });
});
