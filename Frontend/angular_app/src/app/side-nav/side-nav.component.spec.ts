import { SideNavComponent } from './side-nav.component';
import { setupComponent } from '../testing/test-helpers';

describe('SideNavComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(SideNavComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
