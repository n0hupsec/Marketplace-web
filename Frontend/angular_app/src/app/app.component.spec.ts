import { AppComponent } from './app.component';
import { setupComponent } from './testing/test-helpers';

describe('AppComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(AppComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
