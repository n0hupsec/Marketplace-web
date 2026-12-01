import { HeaderNavComponent } from './header-nav.component';
import { setupComponent } from '../testing/test-helpers';

describe('HeaderNavComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(HeaderNavComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
