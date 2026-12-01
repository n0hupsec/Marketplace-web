import { CreateOfferComponent } from './create-offer.component';
import { setupComponent } from '../../testing/test-helpers';

describe('CreateOfferComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(CreateOfferComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
