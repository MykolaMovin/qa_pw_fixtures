import { CreateArticlePage } from '../../pages/article/CreateArticlePage';
import { ViewArticlePage } from '../../pages/article/ViewArticlePage';
import { test } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

export async function createNewArticle(page, article) {
  const homePage = new HomePage(page);
  const createArticlePage = new CreateArticlePage(page);
  const viewArticlePage = new ViewArticlePage(page);

  await test.step(`Open the 'Create Article' page`, async () => {
    await homePage.clickNewArticleLink();
  });

  await test.step(`Fill the 'Article' form`, async () => {
    await createArticlePage.fillTitleField(article.title);
    await createArticlePage.fillDescriptionField(article.description);
    await createArticlePage.fillTextField(article.text);
    await createArticlePage.fillTagsField(article.tags);
  });

  await test.step(`Submit form`, async () => {
    await createArticlePage.clickPublishArticleButton();
  });

  await test.step(`Verify that article is created`, async () => {
    await viewArticlePage.assertArticleTitleIsVisible(article.title);
    await viewArticlePage.assertArticleTextIsVisible(article.text);
  });
}
