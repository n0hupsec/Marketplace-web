import { SessionComponent } from './session.component';
import { setupComponent } from '../testing/test-helpers';

describe('SessionComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(SessionComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
