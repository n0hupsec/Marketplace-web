import { SignupComponent } from './signup.component';
import { setupComponent } from '../../testing/test-helpers';

describe('SignupComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(SignupComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
