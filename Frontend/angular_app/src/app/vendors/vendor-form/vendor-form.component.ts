import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastService } from 'src/app/services/toast.service';
import { VendorsService } from 'src/app/services/vendors.service';

@Component({
    selector: 'app-vendor-form',
    templateUrl: './vendor-form.component.html',
    styleUrls: ['./vendor-form.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class VendorFormComponent implements OnInit {

  form: UntypedFormGroup = new UntypedFormGroup({});
  isShowValidation: boolean = false;
  isLoading: boolean = false;
  @Input() vendor: any = {};
  @Input() saveMode: string = '';

  constructor(private vendorsService: VendorsService,
              private toastService: ToastService,
              private router: Router) { }

  ngOnInit(): void {
    this.form = new UntypedFormGroup({
      nombre: new UntypedFormControl('', [Validators.required]),
      cif: new UntypedFormControl('', [Validators.required,
                                Validators.pattern(/([ABCDEFGHPQS])([0-9]{8})/i)]),
      direccion: new UntypedFormControl(''),
      localidad: new UntypedFormControl(''),
      email: new UntypedFormControl('', [Validators.required,
                                  Validators.pattern(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,10}$/)]),
      telefono: new UntypedFormControl('')
    })
  }

  ngOnChanges() {
    this.form.patchValue(this.vendor);
  }

  showValidation() {
    this.isShowValidation = true;
  }

  saveVendor(): void {
    this.isLoading = true;
    if (this.saveMode === 'update') {
      this.vendorsService.updateVendor(this.vendor.id, this.form.value)
                         .subscribe({
                           next: (data: any) => {
                             this.isLoading = false;
                             this.toastService.setToastMessages('El proveedor fue actualizado correctamente', 'success');
                             this.router.navigate(['/vendors']);
                           },
                           error: (err: any) => {
                              this.isLoading = false;
                              this.toastService.setToastMessages('No se pudo actualizar el proveedor', 'warning');
                           }
                         })
    } else {
      this.vendorsService.postVendor(this.form.value)
                         .subscribe({
                           next: (data: any) => {
                             this.isLoading = false;
                             this.toastService.setToastMessages(data.message, 'success');
                             this.router.navigate(['/vendors']);
                           },
                           error: (err: any) => {
                              this.isLoading = false;
                              this.toastService.setToastMessages(err.error.message, 'warning');
                           }
                         })
    }
  }

}
