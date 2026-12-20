import { test, expect } from '@playwright/test';
import { CreateArticlePage } from './CreateArticlePage';

export class EditArticlePage extends CreateArticlePage {
  constructor(page) {
    super(page);
    this.updateArticleButton = page.getByRole('button', {
      name: 'Update Article',
      exact: true,
    });
  }

  async clickUpdateArticleButton() {
    await test.step(`Click the 'Update Article' button`, async () => {
      await this.updateArticleButton.click();
      await expect(this.page).toHaveURL(/\/article\/[^/]+$/);
    });
  }

  async submitInvalidArticle() {
    await test.step('Submit an article with invalid fields', async () => {
      await this.updateArticleButton.click();
    });
  }

  async removeTag(tag) {
    await test.step(`Remove the '${tag}' tag`, async () => {
      await this.tagItems
        .and(this.page.getByText(tag, { exact: true }))
        .locator('.ion-close-round')
        .click();
    });
  }

  async assertArticleFormValues(article) {
    await test.step('Assert the article form values', async () => {
      await expect(this.titleField).toHaveValue(article.title);
      await expect(this.descriptionField).toHaveValue(article.description);
      await expect(this.textField).toHaveValue(article.text);
      await expect(this.tagItems).toHaveText(article.tags);
    });
  }

  async assertEditorIsOpen() {
    await test.step('Assert the article editor is still open', async () => {
      await expect(this.page).toHaveURL(/\/editor\/[^/]+$/);
      await expect(this.updateArticleButton).toBeVisible();
    });
  }
}
