import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ArticlesService } from './articles.service';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';

describe('ArticlesService', () => {
  const API = 'http://localhost:8080/api/articulos';
  let service: ArticlesService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [], providers: [provideHttpClient(withXhr(), withInterceptorsFromDi()), provideHttpClientTesting()] });
    service = TestBed.inject(ArticlesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('lista los artículos', () => {
    service.getArticles().subscribe((res: any) => expect(res.articulos.length).toBe(1));
    const req = httpMock.expectOne(API);
    expect(req.request.method).toBe('GET');
    req.flush({ message: 'ok', articulos: [{ sku: 'A001' }] });
  });

  it('busca por modelo', () => {
    service.getArticlesByModel('E14').subscribe();
    httpMock.expectOne(`${API}/search/modelo/E14`).flush({ articulos: [] });
  });

  it('obtiene, crea, actualiza y elimina un artículo con el método HTTP correcto', () => {
    service.getArticleById('x').subscribe();
    service.postArticle({ sku: 'A099' }).subscribe();
    service.putArticle('x', { marca: 'Dell' }).subscribe();
    service.deleteArticle('x').subscribe();

    const reqs = httpMock.match(r => r.url.startsWith(API));
    expect(reqs.map(r => `${r.request.method} ${r.request.url}`)).toEqual([
      `GET ${API}/x`,
      `POST ${API}`,
      `PUT ${API}/x`,
      `DELETE ${API}/x`
    ]);
    reqs.forEach(r => r.flush({}));
  });
});
