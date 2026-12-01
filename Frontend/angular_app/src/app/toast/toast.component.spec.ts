import { ToastComponent } from './toast.component';
import { setupComponent } from '../testing/test-helpers';

describe('ToastComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(ToastComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
