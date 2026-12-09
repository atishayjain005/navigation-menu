const { test, expect } = require('@playwright/test');
test('keyboard disclosure, hidden focus exclusion, Escape and outside dismissal', async ({ page }) => {
  await page.goto('/');
  const toggle = page.getByRole('button', { name: /navigation/ });
  await expect(page.getByRole('navigation')).toBeHidden();
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('textbox', {name:'Search navigation'})).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Space');
  await page.getByRole('heading', {name:'Igloo'}).click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('menu destinations close the panel and receive focus', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  for (const name of ['Home', 'Pages', 'Groups', 'People', 'Updates']) {
    await page.getByRole('button', {name:'Open navigation'}).click();
    await page.getByRole('link', {name,exact:true}).click();
    await expect(page).toHaveURL(new RegExp('#' + name.toLowerCase() + '$'));
    await expect(page.locator('#' + name.toLowerCase())).toBeFocused();
    await expect(page.getByRole('navigation')).toBeHidden();
  }
});
