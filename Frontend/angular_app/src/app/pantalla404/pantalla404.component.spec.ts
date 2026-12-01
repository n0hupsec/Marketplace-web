import { Pantalla404Component } from './pantalla404.component';
import { setupComponent } from '../testing/test-helpers';

describe('Pantalla404Component', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(Pantalla404Component);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
