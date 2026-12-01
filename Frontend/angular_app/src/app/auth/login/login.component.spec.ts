import { LoginComponent } from './login.component';
import { setupComponent } from '../../testing/test-helpers';

describe('LoginComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(LoginComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
