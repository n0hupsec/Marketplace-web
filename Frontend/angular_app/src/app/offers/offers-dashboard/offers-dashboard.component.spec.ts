import { OffersDashboardComponent } from './offers-dashboard.component';
import { setupComponent } from '../../testing/test-helpers';

describe('OffersDashboardComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(OffersDashboardComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
