import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { VendorsService } from 'src/app/services/vendors.service';
import { UpdateVendorComponent } from './update-vendor.component';

describe('UpdateVendorComponent', () => {
  it('carga el proveedor de la URL y se lo pasa al formulario en modo edición', async () => {
    const proveedor = { id: 'abc-123', nombre: 'Mayorista InfoSur', cif: 'B10000005' };
    const vendorsService = jasmine.createSpyObj<VendorsService>('VendorsService', ['getVendor']);
    vendorsService.getVendor.and.returnValue(of(proveedor));

    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [UpdateVendorComponent],
      providers: [
        { provide: VendorsService, useValue: vendorsService },
        { provide: ActivatedRoute, useValue: { snapshot: { params: { id: 'abc-123' } } } }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    const fixture = TestBed.createComponent(UpdateVendorComponent);
    fixture.detectChanges();

    expect(vendorsService.getVendor).toHaveBeenCalledWith('abc-123');
    expect(fixture.componentInstance.vendor).toEqual(proveedor);
    const form = fixture.nativeElement.querySelector('app-vendor-form');
    expect(form).not.toBeNull();
  });
});
