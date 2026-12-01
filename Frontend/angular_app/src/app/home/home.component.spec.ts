import { HomeComponent } from './home.component';
import { setupComponent } from '../testing/test-helpers';

describe('HomeComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(HomeComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
