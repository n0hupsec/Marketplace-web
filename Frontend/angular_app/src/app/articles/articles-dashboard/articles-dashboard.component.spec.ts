import { ArticlesDashboardComponent } from './articles-dashboard.component';
import { setupComponent } from '../../testing/test-helpers';

describe('ArticlesDashboardComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(ArticlesDashboardComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
