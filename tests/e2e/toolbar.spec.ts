import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('toolbar：横向、纵向与可访问语义', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const toolbars = page.locator('.u-toolbar');
  await expect(toolbars).toHaveCount(2);
  await expect(toolbars.nth(0)).toHaveAttribute('aria-orientation', 'horizontal');
  await expect(toolbars.nth(0)).toHaveAttribute('aria-label', '操作栏');
  await expect(toolbars.nth(1)).toHaveClass(/u-toolbar--vertical/);
  await expect(toolbars.nth(1)).toHaveAttribute('aria-orientation', 'vertical');
  await expect(toolbars.nth(1)).toHaveCSS('flex-direction', 'column');
  await captureStep(page, testInfo, '01-entry');
  expect(errors).toEqual([]);
});
