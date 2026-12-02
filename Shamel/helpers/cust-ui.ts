// Helpers for the Add Customer screen (full form) - Source field checks.
import { type Page } from '@playwright/test';
import * as u from './pe-ui';
export const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
export const box = (p: Page, label: string) => u.main(p).locator('label').filter({ hasText: new RegExp('^\\s*' + u.esc(label) + '\\s*\\*?\\s*$') }).first().locator('xpath=ancestor::div[.//input or .//textarea or .//*[contains(@class,"readonly")]][1]');
/** What the Source field looks like: value, editable or locked, offered options. */
export async function source(p: Page) {
  const b = box(p, 'مصدر العميل'); const input = b.locator('input:visible').first();
  const html = (await b.innerHTML()).slice(0, 700);
  if (!(await input.count())) return { control: 'text', value: (await b.innerText()).replace(/\s+/g, ' '), editable: false, disabled: true, options: [] as string[], html };
  const value = await input.inputValue(); const disabled = await input.isDisabled(); const readOnly = (await input.getAttribute('readonly')) !== null;
  await input.click({ force: true }); await wait(3000);
  const options = (await p.locator('.cs-option:visible').allInnerTexts()).map((s) => s.trim());
  await p.keyboard.press('Escape'); await u.main(p).locator('h1,h2').first().click({ force: true }).catch(() => {}); await wait(800);
  return { control: 'input', value, editable: !disabled && (options.length > 0 || !readOnly), disabled, options, html };
}
export async function choose(p: Page, label: string, query: string, option = query) {
  const i = box(p, label).locator('input:visible').first(); await i.click(); await wait(800); await i.fill(query); await wait(3000);
  await p.locator('.cs-option:visible').filter({ hasText: option }).first().click({ timeout: 30_000 }); await wait(1200); return i.inputValue();
}
export { u };
