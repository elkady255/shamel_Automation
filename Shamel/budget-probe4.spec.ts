// Probe: Budget Against = Project with the company chosen first and after (nothing saved).
import { test } from '@playwright/test';
import * as u from './helpers/pe-ui';
test.use({ viewport: { width: 1500, height: 900 }, actionTimeout: 15_000 });
test('project with company', async ({ page }) => {
  test.setTimeout(180_000);
  const w = (ms: number) => page.waitForTimeout(ms);
  const show = async (tag: string) => { const l = await u.labels(page); console.log(tag, 'value=', (await u.fields(page))['موازنة على أساس'], '| cost center shown=', l.includes('مركز التكلفة'), '| project shown=', l.includes('المشروع')); };
  const choose = async (v: string) => { await u.input(page, 'موازنة على أساس').click(); await w(1500); await page.locator('.cs-option:visible').filter({ hasText: v }).first().click(); await w(4000); };
  await u.open(page, '/desk/shamel#/accounting/budgets/new'); await show('NEW');
  await u.pick(page, 'الشركة', 'Ahmed Ebrahim CO.'); await w(3000); await show('COMPANY');
  await choose('المشروع'); await show('PROJECT after company'); await page.screenshot({ path: 'Shamel/budget-results/project-company.png' });
  await choose('مركز التكلفة'); await show('BACK to cost center');
  await choose('المشروع'); await show('PROJECT again');
  await u.open(page, '/desk/shamel#/accounting/budgets/new'); await choose('المشروع'); await u.pick(page, 'الشركة', 'Ahmed Ebrahim CO.'); await w(3000); await show('PROJECT then company');
});
