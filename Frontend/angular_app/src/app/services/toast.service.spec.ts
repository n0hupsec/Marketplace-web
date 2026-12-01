import { TestBed } from '@angular/core/testing';
import { ToastService } from './toast.service';

describe('ToastService', () => {
  let service: ToastService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ToastService);
  });

  it('publica el mensaje y su tipo a quien esté suscrito', () => {
    const recibidos: any[] = [];
    service.getToastMessages().subscribe(m => recibidos.push(m));

    service.setToastMessages('El proveedor fue creado', 'success');

    expect(recibidos).toEqual([{ messageToast: 'El proveedor fue creado', classToast: 'success' }]);
  });
});
