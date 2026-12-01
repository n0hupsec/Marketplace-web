import { CreateVendorComponent } from './create-vendor.component';
import { setupComponent } from '../../testing/test-helpers';

describe('CreateVendorComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(CreateVendorComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
