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

test('search filters locally, synchronizes fields, and recovers from empty results', async ({ page }) => {
  await page.goto('/');
  const topSearch = page.getByRole('textbox', {name:'Search', exact:true});
  await topSearch.fill('  pEo  ');
  await expect(page.getByRole('link', {name:'People',exact:true})).toBeVisible();
  await expect(page.getByRole('link', {name:'Home',exact:true})).toBeHidden();
  const menuSearch = page.getByRole('textbox', {name:'Search navigation'});
  await expect(menuSearch).toHaveValue('  pEo  ');
  await menuSearch.fill('<img src=x onerror=alert(1)>');
  await expect(page.getByRole('status')).toContainText('No matching destinations');
  await expect(topSearch).toHaveValue('<img src=x onerror=alert(1)>');
  await menuSearch.fill('');
  await expect(page.getByRole('navigation').getByRole('link')).toHaveCount(5);
  await expect(page.getByRole('status')).toHaveText('5 destinations');
  await expect(menuSearch).toBeFocused();
});

for (const width of [320, 768, 1280]) {
  test(`responsive navigation at ${width}px without third-party assets`, async ({ page }) => {
    await page.setViewportSize({width, height:480});
    await page.route('**/*', route => route.request().url().startsWith('http://127.0.0.1:4178') ? route.continue() : route.abort());
    await page.goto('/');
    await page.getByRole('button', {name:'Open navigation'}).click();
    await expect(page.getByRole('navigation')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    await page.getByRole('link', {name:'Updates', exact:true}).click();
    await expect(page.locator('#updates')).toBeFocused();
    if (width === 320) {
      await page.goto('/');
      await page.getByRole('button', {name:'Open navigation'}).click();
      await page.screenshot({path:'test-results/mobile.png',fullPage:false});
    }
  });
}
test('navigation works without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({javaScriptEnabled:false, viewport:{width:320,height:640}});
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4178/');
  await expect(page.getByRole('button', {name:'Open navigation'})).toBeHidden();
  await page.getByRole('link', {name:'People', exact:true}).click();
  await expect(page).toHaveURL(/#people$/);
  await context.close();
});
test('reduced motion disables menu transitions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', {name:'Open navigation'}).click();
  expect(await page.locator('.menu').evaluate(el => getComputedStyle(el).transitionDuration)).toBe('0s');
});
