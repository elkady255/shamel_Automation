// Delivery Note > Currency and Price List > Currency / Exchange Rate (TC-DNA-025..033). Changes ONE Accounts Settings value temporarily (user approved) and restores it.
import { test, type Page } from '@playwright/test';
import fs from 'fs';
import { recorder } from './helpers/si-ui';
import { api } from './helpers/api';

const rec = recorder('dn-fx');
test.use({ viewport: { width: 1500, height: 1900 }, actionTimeout: 15_000 });
test.describe.configure({ mode: 'default' });
test.setTimeout(300_000);
const w = (p: Page, ms: number) => p.waitForTimeout(ms);
const main = (p: Page) => p.getByRole('main');
const ORIG = JSON.parse(fs.readFileSync('Shamel/dn-results/settings-backup.json', 'utf8'))['Accounts Settings'].custom_action_if_no_exchange_rate_found as string;
const setAction = (v: string) => api.call('frappe.client.set_value', { doctype: 'Accounts Settings', name: 'Accounts Settings', fieldname: 'custom_action_if_no_exchange_rate_found', value: v });
test.afterAll(async () => {
  await setAction(ORIG); const now = (await api.get('Accounts Settings', 'Accounts Settings')).custom_action_if_no_exchange_rate_found;
  fs.appendFileSync('Shamel/dn-results/settings-restore.log', `${new Date().toISOString()} Accounts Settings action restored: ${now === ORIG ? 'OK' : 'MISMATCH ' + now}\n`);
  if (now !== ORIG) throw new Error('Accounts Settings were NOT restored');
});

async function open(p: Page) {
  await p.goto('about:blank'); await p.goto('/desk/shamel#/inventory/delivery-note/new', { timeout: 100_000 }); await w(p, 8000);
  await main(p).getByRole('button', { name: 'العملة وقائمة الأسعار', exact: true }).first().click(); await w(p, 800);
}
const cur = (p: Page) => p.getByPlaceholder('اختر العملة').first();
const rate = (p: Page) => p.getByPlaceholder('أدخل سعر الصرف').first();
async function pickCurrency(p: Page, name: string) { const c = cur(p); await c.click(); await c.fill(name); await w(p, 2500); const o = p.getByRole('option').first(); const got = (await o.count()) ? (await o.innerText()).trim() : ''; if (got) { await o.click(); await w(p, 4000); } return got; }
const msgs = async (p: Page) => ((await p.locator('[role=dialog]:visible, [class*=toast]:visible, [class*=error]:visible').allInnerTexts()).join(' | ').replace(/\s+/g, ' '));

test('FX1 currency, fetched exchange rate and manual override (TC-DNA-025..030)', async ({ page }) => {
  await open(page);
  rec.check('DNA-024', 'Currency defaults to the company currency (SAR) with Exchange Rate 1', (await cur(page).inputValue()).includes('SAR') && (await rate(page).inputValue()) === '1', `currency="${await cur(page).inputValue()}" rate="${await rate(page).inputValue()}"`);
  const usd = await pickCurrency(page, 'USD'); const r = await rate(page).inputValue(); const real = await api.list('Currency Exchange', [['from_currency', '=', 'USD'], ['to_currency', '=', 'SAR']], ['exchange_rate', 'date'], 3);
  rec.check('DNA-025', 'Selecting a different currency fetches its exchange rate', Number(r) > 0 && Number(r) !== 1, `currency option="${usd}" rate shown=${r}; Currency Exchange records: ${JSON.stringify(real.slice(0, 2))}`);
  const off = await rate(page).isDisabled() || (await rate(page).getAttribute('readonly')) !== null;
  rec.check('DNA-029', 'An authorized user can override the fetched exchange rate (Administrator)', !off, `read-only=${off}`);
  if (!off) { await rate(page).fill('3.99'); await rate(page).press('Tab'); await w(page, 1500); rec.check('DNA-029b', 'The typed exchange rate is kept', (await rate(page).inputValue()) === '3.99', await rate(page).inputValue()); }
  await page.screenshot({ path: 'Shamel/dn-results/fx1.png' });
  await cur(page).click(); await cur(page).fill(''); await cur(page).press('Tab'); await w(page, 1500);
  await main(page).getByRole('button', { name: 'حفظ', exact: true }).evaluate((b: HTMLElement) => b.click()); await w(page, 2500);
  rec.check('DNA-026', 'Leaving Currency empty shows an error on Save', /العملة/.test(await msgs(page)), (await msgs(page)).slice(0, 220));
});

test('FX2 no exchange rate found (TC-DNA-031..033)', async ({ page }) => {
  const have = new Set((await api.list('Currency Exchange', [['to_currency', '=', 'SAR']], ['from_currency'], 500)).map((x) => x.from_currency));
  const cands = (await api.list('Currency', [['enabled', '=', 1]], ['name'], 200)).map((x) => x.name as string).filter((n) => n !== 'SAR' && !have.has(n));
  const missing = cands.find((n) => ['BRL', 'CAD', 'AUD', 'CHF', 'JPY', 'CNY', 'INR', 'TRY', 'MXN'].includes(n)) ?? cands[0]; rec.note('FX2-0', 'currency without a stored rate', String(missing));
  if (!missing) return;
  for (const [id, action, text] of [['DNA-032', 'Use API to Get Exchange Rate', 'API'], ['DNA-031', 'Prompt User to Add Exchange Rate', 'prompt']] as const) {
    await setAction(action); await open(page); const got = await pickCurrency(page, missing); const r = await rate(page).inputValue(); const m = await msgs(page); await page.screenshot({ path: `Shamel/dn-results/fx2-${text}.png` });
    rec.note(id + 'a', `action "${action}", currency ${got}`, `rate="${r}" messages="${m.slice(0, 260)}"`);
    rec.check(id, action === 'Use API to Get Exchange Rate' ? 'No stored rate + "Use API": the rate is fetched from the API or a clear message appears' : 'No stored rate + "Prompt user": the user is asked to add an exchange rate', action === 'Use API to Get Exchange Rate' ? (Number(r) > 0 && Number(r) !== 1) || m.length > 0 : /سعر الصرف|إضافة/.test(m) && !(Number(r) > 0 && Number(r) !== 1), `rate="${r}" messages="${m.slice(0, 200)}"`);
  }
});
