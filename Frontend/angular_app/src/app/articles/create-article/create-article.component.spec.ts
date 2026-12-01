import { CreateArticleComponent } from './create-article.component';
import { setupComponent } from '../../testing/test-helpers';

describe('CreateArticleComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(CreateArticleComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
