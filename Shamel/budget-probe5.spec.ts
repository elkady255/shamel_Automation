// Probe: the form value behind Budget Against after choosing Project with a real mouse and with the keyboard (nothing saved).
import { test } from '@playwright/test';
import * as u from './helpers/pe-ui';
test.use({ viewport: { width: 1500, height: 900 }, actionTimeout: 15_000 });
test('project value', async ({ page }) => {
  test.setTimeout(150_000);
  const w = (ms: number) => page.waitForTimeout(ms);
  const state = () => page.evaluate(() => {
    const label = [...document.querySelectorAll('main label')].find((l: any) => l.innerText.includes('موازنة على أساس')) as any; // eslint-disable-line @typescript-eslint/no-explicit-any
    let c = label.__vueParentComponent; while (c && !(c.setupState?.form || c.props?.form)) c = c.parent;
    const form = c?.props?.form ?? c?.setupState?.form;
    const blocks = [...document.querySelectorAll('main label')].filter((l: any) => /^(مركز التكلفة|المشروع)/.test(l.innerText || l.textContent.trim())).map((l: any) => `${l.textContent.trim()} display=${l.parentElement.style.display || 'shown'}`); // eslint-disable-line @typescript-eslint/no-explicit-any
    return JSON.stringify({ budget_against: form?.budget_against, blocks });
  });
  for (const how of ['mouse', 'keyboard']) {
    await u.open(page, '/desk/shamel#/accounting/budgets/new'); console.log(how, 'before', await state());
    const box = u.input(page, 'موازنة على أساس'); await box.click(); await w(1500);
    if (how === 'mouse') await page.locator('.cs-option:visible').filter({ hasText: 'المشروع' }).first().click();
    else { await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); }
    await w(4000); console.log(how, 'after', await box.inputValue(), await state());
  }
});
