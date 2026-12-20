import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';

test.beforeEach(async ({ page, user }) => {
  await signUpUser(page, user);
});

test('Add a tag to the existing article without tags', async ({
  articleWithoutTags,
  articleWithOneTag,
  editArticlePage,
  viewArticlePage,
  page,
}) => {
  await createNewArticle(page, articleWithoutTags);
  await viewArticlePage.clickEditArticleLink();
  await editArticlePage.fillTagsField(articleWithOneTag.tags);
  await editArticlePage.clickUpdateArticleButton();
  await viewArticlePage.reload();
  await viewArticlePage.assertArticleTags(articleWithOneTag.tags);
  await viewArticlePage.clickEditArticleLink();
  await editArticlePage.assertArticleFormValues({
    ...articleWithoutTags,
    tags: articleWithOneTag.tags,
  });
});

test('Add a tag to the existing article with tags', async ({
  articleWithOneTag,
  editArticlePage,
  viewArticlePage,
  page,
}) => {
  const tags = [...articleWithOneTag.tags, `${articleWithOneTag.tags[0]}-new`];

  await createNewArticle(page, articleWithOneTag);
  await viewArticlePage.clickEditArticleLink();
  await editArticlePage.fillTagsField(tags.slice(1));
  await editArticlePage.clickUpdateArticleButton();
  await viewArticlePage.reload();
  await viewArticlePage.assertArticleTags(tags);
  await viewArticlePage.clickEditArticleLink();
  await editArticlePage.assertArticleFormValues({ ...articleWithOneTag, tags });
});

test('Remove the last tag from the existing article', async ({
  articleWithOneTag,
  editArticlePage,
  viewArticlePage,
  page,
}) => {
  await createNewArticle(page, articleWithOneTag);
  await viewArticlePage.clickEditArticleLink();
  await editArticlePage.removeTag(articleWithOneTag.tags[0]);
  await editArticlePage.clickUpdateArticleButton();
  await viewArticlePage.reload();
  await viewArticlePage.assertArticleTags([]);
  await viewArticlePage.clickEditArticleLink();
  await editArticlePage.assertArticleFormValues({
    ...articleWithOneTag,
    tags: [],
  });
});

test('Remove one article tag and keep the other tag', async ({
  articleWithTwoTags,
  editArticlePage,
  viewArticlePage,
  page,
}) => {
  const tags = articleWithTwoTags.tags.slice(1);

  await createNewArticle(page, articleWithTwoTags);
  await viewArticlePage.clickEditArticleLink();
  await editArticlePage.removeTag(articleWithTwoTags.tags[0]);
  await editArticlePage.clickUpdateArticleButton();
  await viewArticlePage.reload();
  await viewArticlePage.assertArticleTags(tags);
  await viewArticlePage.clickEditArticleLink();
  await editArticlePage.assertArticleFormValues({
    ...articleWithTwoTags,
    tags,
  });
});
