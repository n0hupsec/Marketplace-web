import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { OffersService } from './offers.service';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';

describe('OffersService', () => {
  const API = 'http://localhost:8080/api/ofertas';
  let service: OffersService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [], providers: [provideHttpClient(withXhr(), withInterceptorsFromDi()), provideHttpClientTesting()] });
    service = TestBed.inject(OffersService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('lista todas las ofertas', () => {
    service.getAllOffers().subscribe(ofertas => expect(ofertas.length).toBe(2));
    const req = httpMock.expectOne(API);
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1 }, { id: 2 }]);
  });

  it('filtra ofertas por artículo, por proveedor y por ambos', () => {
    service.getOffersByArticle('a1').subscribe();
    service.getOffersByVendor('p1').subscribe();
    service.getOffersByArticleAndVendor('a1', 'p1').subscribe();
    httpMock.expectOne(`${API}/articulo/a1`).flush([]);
    httpMock.expectOne(`${API}/proveedor/p1`).flush([]);
    httpMock.expectOne(`${API}/articulo-proveedor/a1/p1`).flush([]);
  });

  it('crea una oferta con POST', () => {
    const oferta = { precio: 912.99, plazoEntregaDias: 3 };
    service.postOffer(oferta).subscribe();
    const req = httpMock.expectOne(API);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(oferta);
    req.flush({});
  });
});
