import { SpinnerComponent } from './spinner.component';
import { setupComponent } from '../testing/test-helpers';

describe('SpinnerComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(SpinnerComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
