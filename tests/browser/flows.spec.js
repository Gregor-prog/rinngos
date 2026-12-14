import { test, expect } from '@playwright/test';

test('form waits for delivery, displays receipt and never stores personal data', async ({ page }) => {
  let release;
  const hold = new Promise(resolve => { release = resolve; });
  await page.route('**/api/forms/contact-form', async route => { await hold; await route.continue(); });
  await page.goto('/contact');
  await page.evaluate(() => localStorage.setItem('rinngos_contact-form_submissions', 'legacy'));
  await page.reload();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('rinngos_contact-form_submissions'))).toBeNull();
  await page.getByLabel('Full Name *', { exact: true }).fill('Visitor');
  await page.getByLabel('Email Address *', { exact: true }).fill('visitor@example.org');
  await page.getByLabel('Message *', { exact: true }).fill('Please contact me.');
  await page.getByRole('button', { name: 'Send Message' }).click();
  await expect(page.getByRole('status')).toContainText('Submitting');
  await expect(page.getByRole('button', { name: 'Send Message' })).toBeDisabled();
  release();
  await expect(page.getByRole('status')).toContainText('MSG-00000000-0000-4000-8000-000000000099');
  expect(await page.evaluate(() => Object.keys(localStorage).filter(key => key.includes('submissions')))).toEqual([]);
});

test('failed submission preserves input and gives a truthful retry message', async ({ page }) => {
  await page.goto('/contact');
  await page.getByLabel('Full Name *', { exact: true }).fill('Unavailable');
  await page.getByLabel('Email Address *', { exact: true }).fill('visitor@example.org');
  await page.getByLabel('Message *', { exact: true }).fill('Keep my message');
  await page.getByRole('button', { name: 'Send Message' }).click();
  await expect(page.getByRole('status')).toContainText('Submission not confirmed');
  await expect(page.getByRole('status')).toContainText('service is temporarily unavailable');
  await expect(page.getByLabel('Message *', { exact: true })).toHaveValue('Keep my message');
  await expect(page.getByRole('status')).not.toContainText('Database internal diagnostic');
});

test('navigation works with keyboard and mobile state is announced', async ({ page }, testInfo) => {
  await page.goto('/');
  if (testInfo.project.name === 'mobile') {
    const toggle = page.getByRole('button', { name: 'Open navigation' });
    await toggle.click();
    await expect(page.getByRole('button', { name: 'Close navigation' })).toHaveAttribute('aria-expanded', 'true');
  }
  const group = page.locator('summary').filter({ hasText: 'Membership' });
  await group.focus(); await page.keyboard.press('Enter');
  await expect(page.getByRole('link', { name: 'Benefits and registration' })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Benefits and registration' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(group).toBeFocused();
  await page.screenshot({ path: 'test-results/home-' + testInfo.project.name + '.png', fullPage: true });
  const viewport = page.viewportSize();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
});

test('events, publications, search and Clinic use real service states', async ({ page }) => {
  await page.goto('/webinars');
  await expect(page.locator('select[name="eventId"]')).toContainText('Confirmed future session');
  await expect(page.locator('select[name="eventId"]')).not.toContainText('Archived session');
  await page.goto('/resources');
  await expect(page.getByRole('link', { name: /Open Document Reviewed governance guide/ })).toHaveAttribute('href', 'https://example.org/guide.pdf');
  await page.goto('/volunteers');
  await page.getByLabel('Full Name *', { exact: true }).fill('Volunteer');
  await page.getByLabel('Email Address *', { exact: true }).fill('volunteer@example.org');
  await page.getByLabel('Phone Number *', { exact: true }).fill('+2348000000000');
  await page.getByLabel('Affiliation *', { exact: true }).fill('Community group');
  await page.getByRole('button', { name: /Submit Volunteer Form/ }).click();
  await expect(page.getByRole('status')).toContainText('VOL-00000000-0000-4000-8000-000000000099');
  await page.goto('/search?q=membership');
  await expect(page.getByRole('heading', { name: 'Results for “membership”' })).toBeVisible();
  await page.goto('/clinic-ai');
  await page.getByLabel('Your general NGO question').fill('How can we improve governance?');
  await page.getByRole('button', { name: 'Send', exact: true }).click();
  await expect(page.getByRole('log')).toContainText('Reviewed fixture guidance');
});

test('proxy rejects unknown forms, malformed input and cross-origin requests', async ({ request }) => {
  expect((await request.post('/api/forms/unknown', { data: {} })).status()).toBe(400);
  expect((await request.post('/api/forms/contact-form', { data: { fullName: 'Visitor', email: 'bad', message: 'Hello' } })).status()).toBe(400);
  expect((await request.post('/api/forms/contact-form', { headers: { origin: 'https://other.example' }, data: {} })).status()).toBe(403);
});
