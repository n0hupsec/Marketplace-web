import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { VendorsService } from 'src/app/services/vendors.service';
import { VendorFormComponent } from './vendor-form.component';

describe('VendorFormComponent', () => {
  let fixture: ComponentFixture<VendorFormComponent>;
  let component: VendorFormComponent;
  let vendorsService: jasmine.SpyObj<VendorsService>;
  let navigate: jasmine.Spy;

  const valido = {
    nombre: 'Distribuciones TecnoIberica',
    cif: 'B10000002',
    direccion: 'C/ Gran Via 12',
    localidad: 'Madrid',
    email: 'ventas@tecnoiberica.es',
    telefono: '+34 910 111 222'
  };

  beforeEach(async () => {
    vendorsService = jasmine.createSpyObj<VendorsService>('VendorsService', ['postVendor', 'updateVendor']);
    vendorsService.postVendor.and.returnValue(of({ message: 'El proveedor fue creado correctamente' }));
    vendorsService.updateVendor.and.returnValue(of({}));

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, RouterTestingModule],
      declarations: [VendorFormComponent],
      providers: [{ provide: VendorsService, useValue: vendorsService }]
    }).compileComponents();

    fixture = TestBed.createComponent(VendorFormComponent);
    component = fixture.componentInstance;
    navigate = spyOn(TestBed.inject(Router), 'navigate').and.returnValue(Promise.resolve(true));
    fixture.detectChanges();
  });

  it('empieza inválido: nombre, CIF y email son obligatorios', () => {
    expect(component.form.valid).toBeFalse();
    expect(component.form.controls['nombre'].hasError('required')).toBeTrue();
  });

  it('valida el formato del CIF', () => {
    component.form.patchValue({ cif: '12345' });
    expect(component.form.controls['cif'].hasError('pattern')).toBeTrue();
    component.form.patchValue({ cif: 'B10000002' });
    expect(component.form.controls['cif'].valid).toBeTrue();
  });

  it('valida el formato del email', () => {
    component.form.patchValue({ email: 'no-es-un-email' });
    expect(component.form.controls['email'].hasError('pattern')).toBeTrue();
  });

  it('en modo creación envía un POST y vuelve al listado', () => {
    component.form.setValue(valido);
    component.saveVendor();

    expect(vendorsService.postVendor).toHaveBeenCalledWith(valido);
    expect(vendorsService.updateVendor).not.toHaveBeenCalled();
    expect(navigate).toHaveBeenCalledWith(['/vendors']);
  });

  it('en modo edición rellena el formulario y envía un PUT con el id del proveedor', () => {
    component.saveMode = 'update';
    component.vendor = { id: 'abc-123', ...valido, ofertas: [] };
    component.ngOnChanges();
    expect(component.form.value.nombre).toBe(valido.nombre);

    component.form.patchValue({ localidad: 'Sevilla' });
    component.saveVendor();

    expect(vendorsService.updateVendor)
      .toHaveBeenCalledWith('abc-123', jasmine.objectContaining({ localidad: 'Sevilla' }));
    expect(vendorsService.postVendor).not.toHaveBeenCalled();
    expect(navigate).toHaveBeenCalledWith(['/vendors']);
  });
});
