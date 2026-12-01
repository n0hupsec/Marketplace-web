import { OfferFormComponent } from './offer-form.component';
import { setupComponent } from '../../testing/test-helpers';

describe('OfferFormComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(OfferFormComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
