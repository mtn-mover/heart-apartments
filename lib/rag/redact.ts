/**
 * The chat is public, but the documents were written for guests who already
 * booked. Anything that opens a door, plus the host's private number, is
 * removed before the text reaches the model — a prompt rule alone could be
 * talked around.
 */
const CODE_PLACEHOLDER = '[Code kommt vor der Ankunft über Airbnb]';

const KEYWORD =
  '(?:\\bcode|\\bpin\\b|lock\\s?box|key\\s?(?:box|safe)|schl(?:ü|ue)ssel(?:box|safe|kasten)|t(?:ü|ue)r-?code|zugangscode|zahlencode)';
// 3–8 digits, optionally spaced ("12 34"), not part of a longer number
const DIGITS = '(?<![\\d+])\\d(?:[ .\\-]?\\d){2,7}(?!\\d)';
// Everything up to 80 characters after a keyword, across box numbers and
// blank lines — over-redacting a number is fine, leaking a code is not.
const AFTER_KEYWORD = new RegExp(`${KEYWORD}[\\s\\S]{0,80}`, 'gi');
const BEFORE_KEYWORD = new RegExp(`${DIGITS}(?=[^\\d\\n]{0,30}${KEYWORD})`, 'gi');
const HOST_PHONE = /(?:\+41|0041|0)[\s()0./\-]*79(?:[\s./\-]*\d){7}/g;

export function redactSecrets(text: string): string {
  return text
    .replace(HOST_PHONE, '[Kontakt über Airbnb-Messenger]')
    .replace(AFTER_KEYWORD, (part) => part.replace(new RegExp(DIGITS, 'g'), CODE_PLACEHOLDER))
    .replace(BEFORE_KEYWORD, CODE_PLACEHOLDER);
}
