// UI helpers for Account / Chart of Accounts (Arabic interface). QA accounts are never deleted (user's choice).
import { type Page } from '@playwright/test';
import fs from 'fs';
import * as u from './pe-ui';
import * as f from './pe-flow';
import { api, type Doc } from './api';

export const LIST = '/desk/shamel#/accounting/accounts';
export const NEW = LIST + '/new';
export const TREE = LIST + '/tree';
/** Standalone test companies: an account added under the parent company is copied to every subsidiary. */
export const CO = '_EGS Test Co';
export const CO2 = '_ZATCA Invoice Test Co';
export const ROOT_CO = 'Ahmed Ebrahim CO.';
export const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

const DATA = 'Shamel/coa-results/data.json';
export const data = (): Record<string, string> => (fs.existsSync(DATA) ? JSON.parse(fs.readFileSync(DATA, 'utf8')) : {});
export function remember(key: string, value: string) { const x = data(); x[key] = value; fs.writeFileSync(DATA, JSON.stringify(x, null, 1)); }
/** Suffix that keeps names and numbers unique per run of the add spec. */
export function run() { let r = data().run; if (!r) { r = String(Date.now()).slice(-6); remember('run', r); } return r; }

export const get = (n: string) => api.get('Account', n);
export const find = (account_name: string, company = CO) => api.list('Account', [['account_name', '=', account_name], ['company', '=', company]], ['name', 'account_name', 'account_number', 'is_group', 'root_type', 'report_type', 'account_currency', 'parent_account', 'account_type', 'balance_must_be', 'freeze_account', 'disabled']);

export const open = async (p: Page, name?: string) => { await u.open(p, name ? `${LIST}/${encodeURIComponent(name)}` : NEW); await wait(1000); };
export const body = async (p: Page) => (await u.main(p).innerText()).replace(/\s+/g, ' ');
const fieldBox = (p: Page, label: string) => u.main(p).locator('.sp-field, .acc-rename-field').filter({ has: p.locator('label', { hasText: new RegExp('^\\s*' + label + '\\s*\\*?\\s*$') }) }).first();
export const input = (p: Page, label: string) => fieldBox(p, label).locator('input.cd-input').first();
export const visible = async (p: Page, label: string) => (await fieldBox(p, label).count()) > 0;
export async function text(p: Page, label: string, v: string) { const i = input(p, label); await i.click(); await i.press('Control+a'); await i.press('Delete'); if (v) await i.pressSequentially(v); await i.press('Tab'); await wait(300); return i.inputValue(); }
export const groupSwitch = (p: Page, label = 'حساب رئيسي') => u.main(p).locator('.sp-field--toggle').filter({ hasText: label }).first();
export const isOn = (p: Page, label?: string) => groupSwitch(p, label).locator('input[type=checkbox]').isChecked();
export async function flip(p: Page, label?: string) { const s = groupSwitch(p, label); await s.locator('.is-switch-slider, .is-switch, label').first().click({ force: true }); await wait(3500); return isOn(p, label); }

export const drop = (p: Page, label: string) => fieldBox(p, label).locator('input:visible').first();
export async function choose(p: Page, label: string, query: string, option = query) {
  const i = drop(p, label); await i.click(); await i.fill(query); await wait(2500);
  const o = p.locator('.cs-option:visible').filter({ hasText: option }).first();
  await o.click({ timeout: 30_000 }); await wait(1200); return i.inputValue();
}
/** Chooses a value of a short list (empty query shows everything). */
export async function select(p: Page, label: string, option: string) {
  const i = drop(p, label); await i.click(); await wait(1200);
  const exact = p.locator('.cs-option:visible').filter({ hasText: new RegExp('^\\s*' + u.esc(option) + '\\s*$') });
  if (!(await exact.count())) { await i.fill(option); await wait(1500); }
  await exact.first().click({ timeout: 10_000 }); await wait(800); return i.inputValue();
}
export async function offered(p: Page, label: string, query = '') {
  const i = drop(p, label); await i.click(); if (query) await i.fill(query); await wait(2500);
  const o = (await p.locator('.cs-option:visible').allInnerTexts()).map((s) => s.replace(/\s+/g, ' ').trim());
  await p.keyboard.press('Escape'); await u.main(p).locator('h2').first().click({ force: true }).catch(() => {}); await wait(600); return o;
}

export const dialog = (p: Page) => p.locator('.base-modal:visible, .modal.show, [role=dialog]:visible, .shamel-confirm-dialog:visible');
export const dialogText = async (p: Page) => [...new Set((await dialog(p).allInnerTexts()).map((s) => s.replace(/\s+/g, ' ').trim()))].join(' || ');
export async function closeAll(p: Page) {
  for (let i = 0; i < 4 && (await dialog(p).count()); i++) { await dialog(p).last().locator('.shamel-btn-cancel, .btn-modal-close, .base-modal-close, .close-btn, .acc-rename-cancel, button:has-text("إلغاء"), button:has-text("إغلاق"), button:has-text("حسنا")').first().click({ timeout: 4000 }).catch(() => p.keyboard.press('Escape')); await wait(900); }
}
export async function watch(p: Page) {
  await p.evaluate(() => {
    const w = window as any; w.__qa = [] as string[]; w.__qaObs?.disconnect(); // eslint-disable-line @typescript-eslint/no-explicit-any
    w.__qaObs = new MutationObserver((muts) => { for (const m of muts) for (const n of [...m.addedNodes, m.target] as any[]) { const t = (n.innerText ?? n.textContent ?? '').replace(/\s+/g, ' ').trim(); if (t && t.length < 400 && /بنجاح|خطأ|لا يمكن|يجب|تعذر|فشل|غير متاح|successfully|cannot|Cannot/.test(t) && !w.__qa.includes(t)) w.__qa.push(t); } }); // eslint-disable-line @typescript-eslint/no-explicit-any
    w.__qaObs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true });
  });
}
export const flashed = async (p: Page) => ((await p.evaluate(() => (window as any).__qa ?? []).catch(() => [])) as string[]).slice(0, 4).join(' | '); // eslint-disable-line @typescript-eslint/no-explicit-any
export type Sent = { enabled: boolean; calls: number; status: number; sent: string; body: string; msg: string; errors: string[] };
/** Runs an action and returns the account write requests it produced plus everything shown on screen. */
export async function capture(p: Page, act: () => Promise<unknown>, ms = 6000): Promise<Sent> {
  await watch(p);
  const hits: { status: number; sent: string; body: string }[] = [];
  const h = async (r: import('@playwright/test').Response) => { const q = r.request(); if (q.method() !== 'GET' && /api\//.test(r.url()) && !/view_settings|notification/.test(r.url())) hits.push({ status: r.status(), sent: `${r.url().split('/api/')[1]} ${decodeURIComponent((q.postData() ?? '').replace(/\+/g, ' '))}`.slice(0, 600), body: (await r.text().catch(() => '')).slice(0, 900) }); };
  const pending = new Set<import('@playwright/test').Request>();
  const started = (q: import('@playwright/test').Request) => { if (q.method() !== 'GET' && /master_data\.account\.|frappe\.client|desk\.reportview|\/resource\//.test(q.url())) pending.add(q); };
  const ended = (q: import('@playwright/test').Request) => { setTimeout(() => pending.delete(q), 500); };
  p.on('request', started); p.on('requestfinished', ended); p.on('requestfailed', ended); p.on('response', h);
  await act(); await wait(ms);
  for (let i = 0; i < 90 && pending.size; i++) await wait(1000); // saving can take well over 10 s on this server
  await wait(1500); p.off('response', h); p.off('request', started); p.off('requestfinished', ended); p.off('requestfailed', ended);
  const last = hits[hits.length - 1];
  return { enabled: true, calls: hits.length, status: last?.status ?? 0, sent: hits.map((x) => x.sent).join(' ## '), body: hits.map((x) => x.body).join(' ## ').slice(0, 900), msg: `${await flashed(p)} ${await dialogText(p)}`.trim(), errors: await u.inlineErrors(p).catch(() => []) };
}
export const saveButton = (p: Page) => u.main(p).locator('button:visible').filter({ hasText: /^\s*حفظ\s*$/ }).last();
export async function save(p: Page): Promise<Sent> {
  const b = saveButton(p); const enabled = !/disabled/.test((await b.getAttribute('class')) ?? '') && (await b.isEnabled());
  const s = await capture(p, () => b.click({ force: true }));
  return { ...s, enabled };
}
export const show = (s: Sent) => `enabled=${s.enabled} calls=${s.calls} http=${s.status} errors=${s.errors.join('; ')} msg=${s.msg.slice(0, 200)} body=${s.status >= 400 ? s.body.slice(0, 250) : ''}`;

export type New = { name: string; number?: string; group?: boolean; currency?: string; company?: string; parent?: string; type?: string; balance?: string };
/** Fills the Add Account screen like a user (does not save). */
export async function fill(p: Page, x: New) {
  await open(p);
  const company = x.company ?? CO;
  if (company === ROOT_CO) throw new Error('never create accounts under the parent company');
  if ((await drop(p, 'الشركة').inputValue()) !== company) await choose(p, 'الشركة', company);
  await text(p, 'اسم الحساب', x.name);
  if (x.number !== undefined) await text(p, 'رقم الحساب', x.number);
  if (x.group) await flip(p);
  if (x.parent) await choose(p, 'الحساب الأب', x.parent);
  if (x.currency) await choose(p, 'العملة', x.currency);
  if (x.type) await select(p, 'نوع الحساب', x.type);
  if (x.balance) await select(p, 'يجب أن يكون الرصيد', x.balance);
}
export { u, f, api };
export type { Doc };
