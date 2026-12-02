// Switches the Administrator interface language (approved by the user for the Delivery Note retest; restore to ar afterwards).
import { test, expect } from '@playwright/test';
import { api } from './helpers/api';
test('language', async () => {
  const to = process.env.QA_LANG ?? 'en';
  const before = (await api.get('User', 'Administrator')).language;
  await api.call('frappe.client.set_value', { doctype: 'User', name: 'Administrator', fieldname: 'language', value: to });
  const now = (await api.get('User', 'Administrator')).language; console.log('LANG', before, '->', now); expect(now).toBe(to);
});
