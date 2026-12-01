import { UpdateArticleComponent } from './update-article.component';
import { setupComponent } from '../../testing/test-helpers';

describe('UpdateArticleComponent', () => {
  it('se crea y se renderiza sin errores', async () => {
    const fixture = await setupComponent(UpdateArticleComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
