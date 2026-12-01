import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { VendorsService } from 'src/app/services/vendors.service';
import { VendorsDashboardComponent } from './vendors-dashboard.component';

describe('VendorsDashboardComponent', () => {
  let fixture: ComponentFixture<VendorsDashboardComponent>;
  let component: VendorsDashboardComponent;
  let vendorsService: jasmine.SpyObj<VendorsService>;

  const pagina = {
    content: [
      { id: 'v1', cif: 'B10000006', nombre: 'CloudParts Europe', localidad: 'Barcelona', email: 'hello@cloudparts.eu' },
      { id: 'v2', cif: 'B10000003', nombre: 'Redes y Sistemas del Norte', localidad: 'Bilbao', email: 'comercial@redesnorte.es' }
    ],
    totalPages: 2,
    first: true,
    last: false
  };

  beforeEach(async () => {
    vendorsService = jasmine.createSpyObj<VendorsService>('VendorsService', ['getVendors', 'deleteVendor']);
    vendorsService.getVendors.and.returnValue(of(pagina));
    vendorsService.deleteVendor.and.returnValue(of({ message: 'El proveedor fue eliminado correctamente' }));

    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [VendorsDashboardComponent],
      providers: [{ provide: VendorsService, useValue: vendorsService }],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(VendorsDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('carga la primera página al entrar y la pinta en la tabla', () => {
    expect(vendorsService.getVendors).toHaveBeenCalledWith(0);
    const texto = fixture.nativeElement.textContent;
    expect(texto).toContain('CloudParts Europe');
    expect(texto).toContain('Redes y Sistemas del Norte');
    expect(texto).toContain('1 de 2');
  });

  it('el icono de ver selecciona el proveedor correcto para la ficha', () => {
    component.showVendor(1);

    expect(component.vendorIndex).toBe(1);
    // La ficha (modal) se enlaza a vendors[vendorIndex]: debe ser el proveedor pulsado.
    expect(component.vendors[component.vendorIndex].email).toBe('comercial@redesnorte.es');
    expect(component.vendors[component.vendorIndex].nombre).toBe('Redes y Sistemas del Norte');
  });

  it('al confirmar el borrado elimina el proveedor y recarga la página', fakeAsync(() => {
    component.setVendorDeleteId('v2');
    tick(200);
    component.deleteVendor();
    tick(700);

    expect(vendorsService.deleteVendor).toHaveBeenCalledWith('v2');
    expect(vendorsService.getVendors).toHaveBeenCalledTimes(2);
  }));

  it('la paginación pide la página siguiente', () => {
    component.nextPage();
    expect(vendorsService.getVendors).toHaveBeenCalledWith(1);
  });
});
