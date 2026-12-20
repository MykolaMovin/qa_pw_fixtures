import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';
import {
  TITLE_CANNOT_BE_EMPTY,
  DESCRIPTION_CANNOT_BE_EMPTY,
  TEXT_CANNOT_BE_EMPTY,
} from '../../src/ui/constants/articleErrorMessages';

test.beforeEach(
  async ({
    page,
    user,
    viewArticlePage,
    editArticlePage,
    articleWithoutTags,
  }) => {
    await signUpUser(page, user);
    await createNewArticle(page, articleWithoutTags);
    await viewArticlePage.clickEditArticleLink();
    await editArticlePage.assertArticleFormValues(articleWithoutTags);
  },
);

test('Edit the article title for the existing article', async ({
  articleWithoutTags,
  editArticlePage,
  viewArticlePage,
}) => {
  const updatedArticle = {
    ...articleWithoutTags,
    title: `Updated ${articleWithoutTags.title}`,
  };

  await editArticlePage.fillTitleField(updatedArticle.title);
  await editArticlePage.clickUpdateArticleButton();
  await viewArticlePage.reload();
  await viewArticlePage.assertArticleTitleIsVisible(updatedArticle.title);
  await viewArticlePage.clickEditArticleLink();
  await editArticlePage.assertArticleFormValues(updatedArticle);
});

test('Edit the article description for the existing article', async ({
  articleWithoutTags,
  editArticlePage,
  viewArticlePage,
}) => {
  const updatedArticle = {
    ...articleWithoutTags,
    description: `Updated ${articleWithoutTags.description}`,
  };

  await editArticlePage.fillDescriptionField(updatedArticle.description);
  await editArticlePage.clickUpdateArticleButton();
  await viewArticlePage.reload();
  await viewArticlePage.assertArticleTitleIsVisible(updatedArticle.title);
  await viewArticlePage.clickEditArticleLink();
  await editArticlePage.assertArticleFormValues(updatedArticle);
});

test('Edit the article text for the existing article', async ({
  articleWithoutTags,
  editArticlePage,
  viewArticlePage,
}) => {
  const updatedArticle = {
    ...articleWithoutTags,
    text: `Updated ${articleWithoutTags.text}`,
  };

  await editArticlePage.fillTextField(updatedArticle.text);
  await editArticlePage.clickUpdateArticleButton();
  await viewArticlePage.reload();
  await viewArticlePage.assertArticleTextIsVisible(updatedArticle.text);
  await viewArticlePage.clickEditArticleLink();
  await editArticlePage.assertArticleFormValues(updatedArticle);
});

test('Save the existing article without changes', async ({
  articleWithoutTags,
  editArticlePage,
  viewArticlePage,
}) => {
  await editArticlePage.clickUpdateArticleButton();
  await viewArticlePage.reload();
  await viewArticlePage.assertArticleTitleIsVisible(articleWithoutTags.title);
  await viewArticlePage.assertArticleTextIsVisible(articleWithoutTags.text);
  await viewArticlePage.clickEditArticleLink();
  await editArticlePage.assertArticleFormValues(articleWithoutTags);
});

test('Keep all edited fields after reloading the article', async ({
  articleWithoutTags,
  articleWithTwoTags,
  editArticlePage,
  viewArticlePage,
}) => {
  const updatedArticle = {
    ...articleWithTwoTags,
    title: `Updated ${articleWithoutTags.title}`,
  };

  await editArticlePage.fillTitleField(updatedArticle.title);
  await editArticlePage.fillDescriptionField(updatedArticle.description);
  await editArticlePage.fillTextField(updatedArticle.text);
  await editArticlePage.fillTagsField(updatedArticle.tags);
  await editArticlePage.clickUpdateArticleButton();
  await viewArticlePage.reload();

  await viewArticlePage.assertArticleTitleIsVisible(updatedArticle.title);
  await viewArticlePage.assertArticleTextIsVisible(updatedArticle.text);
  await viewArticlePage.assertArticleTags(updatedArticle.tags);
  await viewArticlePage.clickEditArticleLink();
  await editArticlePage.assertArticleFormValues(updatedArticle);
});

for (const value of ['', '   ']) {
  const scenario = value ? 'whitespace-only' : 'empty';

  test(`Reject ${scenario} article title`, async ({
    articleWithoutTags,
    editArticlePage,
  }) => {
    await editArticlePage.fillTitleField(value);
    await editArticlePage.submitInvalidArticle();
    await editArticlePage.assertErrorMessageContainsText(TITLE_CANNOT_BE_EMPTY);
    await editArticlePage.assertEditorIsOpen();
    await editArticlePage.assertArticleFormValues({
      ...articleWithoutTags,
      title: value,
    });
  });

  test(`Reject ${scenario} article description`, async ({
    articleWithoutTags,
    editArticlePage,
  }) => {
    await editArticlePage.fillDescriptionField(value);
    await editArticlePage.submitInvalidArticle();
    await editArticlePage.assertErrorMessageContainsText(
      DESCRIPTION_CANNOT_BE_EMPTY,
    );
    await editArticlePage.assertEditorIsOpen();
    await editArticlePage.assertArticleFormValues({
      ...articleWithoutTags,
      description: value,
    });
  });

  test(`Reject ${scenario} article text`, async ({
    articleWithoutTags,
    editArticlePage,
  }) => {
    await editArticlePage.fillTextField(value);
    await editArticlePage.submitInvalidArticle();
    await editArticlePage.assertErrorMessageContainsText(TEXT_CANNOT_BE_EMPTY);
    await editArticlePage.assertEditorIsOpen();
    await editArticlePage.assertArticleFormValues({
      ...articleWithoutTags,
      text: value,
    });
  });
}
