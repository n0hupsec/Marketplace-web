import { ArticleFormComponent } from './article-form.component';
import { setupComponent } from '../../testing/test-helpers';

describe('ArticleFormComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(ArticleFormComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
