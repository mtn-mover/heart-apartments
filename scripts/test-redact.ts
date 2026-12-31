/**
 * Door codes and the host's private number must never reach the public chat.
 * Usage: npx tsx scripts/test-redact.ts   (no database, no API keys needed)
 */
import { redactSecrets } from '../lib/rag/redact';

const mustVanish: [string, string][] = [
  ['Code for your lockbox: 1234', '1234'],
  ['Code for your lockbox:\n1234', '1234'],
  ['lockbox no. 5, code 9876.', '9876'],
  ['Schlüsselbox Code: 12 34', '12 34'],
  ['Der Türcode lautet 4711#', '4711'],
  ['Lockbox no. 1: 4711', '4711'],
  ['Code for your lockbox\n\n4711', '4711'],
  ['The code for box 1 is 4711', '4711'],
  ['Lockbox 1: 4711 / Lockbox 2: 4822', '4711'],
  ['Lockbox 1: 4711 / Lockbox 2: 4822', '4822'],
  ['4711 is the lockbox code', '4711'],
  ['Contact: 079/123 45 67', '123 45 67'],
  ['Contact: +41 79-123-45-67', '123-45-67'],
  ['Contact: +41791234567', '1234567'],
  ['Contact: +41 79 123 45 67', '123 45 67'],
  ['Contact: 079 123 45 67', '123 45 67'],
  ['Contact: +41 (0)79 123 45 67', '123 45 67'],
];
const mustStay = [
  'voucher code DIANA10 on www.skywings.ch',
  'Emergency Hospital Interlaken +41 (0)33 826 26 26',
  'return the key back in the lockbox no. 1 and lock it',
  'Alpenstrasse 2, 3800 Interlaken',
  'CHF 22.-/day, open 08:00-18:00h',
];

const failed = [
  ...mustVanish.filter(([t, secret]) => redactSecrets(t).includes(secret)).map(([t]) => `still visible: ${t}`),
  ...mustStay.filter((t) => redactSecrets(t) !== t).map((t) => `wrongly changed: ${t} -> ${redactSecrets(t)}`),
];
failed.forEach((f) => console.error('✗', f));
console.log(`${mustVanish.length + mustStay.length - failed.length}/${mustVanish.length + mustStay.length} ok`);
process.exit(failed.length ? 1 : 0);
