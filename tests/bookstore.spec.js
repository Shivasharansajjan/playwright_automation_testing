import { test, expect } from '@playwright/test';
import fs from 'fs';

async function dismissAds(page) {
  await page.evaluate(() => {
    document.querySelectorAll('iframe[id*="google_ads"], iframe[title*="Advertisement"], iframe[aria-label*="Advertisement"]')
      .forEach(el => el.remove());
    document.querySelectorAll('footer').forEach(el => el.style.pointerEvents = 'none');
  });
}
hhhh
async function safeClick(page, locator) {
  try {
    await locator.click({ timeout: 5000 });
  } catch {
    await dismissAds(page);
    await locator.click({ force: true });
  }
}

test('Book Store - Login, Search Book and Logout', async ({ page }) => {
  test.setTimeout(90000);

  await page.goto('https://demoqa.com/', { waitUntil: 'domcontentloaded' });
  await dismissAds(page);

  await safeClick(page, page.locator('text=Book Store Application'));
  await page.waitForLoadState('domcontentloaded');
  await dismissAds(page);

  await safeClick(page, page.locator('#login'));

  await page.fill('#userName', 'Sharan');
  await page.fill('#password', 'Sharan@24');

  await safeClick(page, page.locator('button#login'));

  await expect(page.locator('#userName-value')).toBeVisible({ timeout: 10000 });
  await expect(page.locator('button:has-text("Logout")')).toBeVisible({ timeout: 10000 });
  console.log('Login Successful');

  await dismissAds(page);


  await page.goto('https://demoqa.com/books', { waitUntil: 'domcontentloaded' });
  await dismissAds(page);

  const bookName = 'Learning JavaScript Design Patterns';
  await page.fill('#searchBox', bookName);

  const bookRow = page.locator('tbody tr').filter({
    hasText: bookName
  });
  await expect(bookRow).toBeVisible({ timeout: 10000 });

  const title     = await bookRow.locator('td').nth(1).innerText();
  const author    = await bookRow.locator('td').nth(2).innerText();
  const publisher = await bookRow.locator('td').nth(3).innerText();

  expect(title).toContain(bookName);
  expect(author).not.toBe('');
  expect(publisher).not.toBe('');

  fs.writeFileSync('book_details.txt', `Title: ${title}\nAuthor: ${author}\nPublisher: ${publisher}`);
  console.log('Book details saved successfully');

  await dismissAds(page);
  await safeClick(page, page.locator('button:has-text("Log out")'));
});