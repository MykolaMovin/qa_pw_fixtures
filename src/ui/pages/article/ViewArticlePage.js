import { test, expect } from '@playwright/test';

export class ViewArticlePage {
  constructor(page) {
    this.page = page;
    this.articleTitleHeader = page.locator('.article-page h1');
    this.articleBody = page.locator('.article-content .col-md-12 > div');
    this.articleTags = page.locator('.article-content .tag-list li');
    this.editArticleLink = page
      .locator('.banner')
      .getByRole('link', { name: 'Edit Article' });
  }

  async clickEditArticleLink() {
    await test.step(`Click the 'Edit Article' link`, async () => {
      await this.editArticleLink.click();
      await expect(this.page).toHaveURL(/\/editor\/[^/]+$/);
    });
  }

  async reload() {
    await test.step('Reload the article page', async () => {
      await this.page.reload();
    });
  }

  async assertArticleTitleIsVisible(title) {
    await test.step('Assert the article has the correct title', async () => {
      await expect(this.articleTitleHeader).toHaveText(title);
    });
  }

  async assertArticleTextIsVisible(text) {
    await test.step('Assert the article has the correct text', async () => {
      await expect(this.articleBody).toHaveText(text);
    });
  }

  async assertArticleTags(tags) {
    await test.step('Assert the article has the expected tags', async () => {
      await expect(this.articleTags).toHaveText(tags);
    });
  }
}
