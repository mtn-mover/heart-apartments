/**
 * The chat is public, but the documents were written for guests who already
 * booked. Anything that opens a door, plus the host's private number, is
 * removed before the text reaches the model — a prompt rule alone could be
 * talked around.
 */
const CODE_PLACEHOLDER = '[Code kommt vor der Ankunft über Airbnb]';

// "Code for your lockbox: 1234", "lockbox no. 5, code 1234", "PIN 12 34"
const DOOR_CODE =
  /((?:code|pin|lock\s?box|key\s?(?:box|safe)|schl(?:ü|ue)ssel(?:box|safe|kasten)|t(?:ü|ue)rcode)[^\d\n]{0,60}\n?[^\d\n]{0,20})\d(?:[ .\-]?\d){2,7}(?!\d)/gi;
const HOST_PHONE = /(?:\+41|0041|0)[\s()0]*79[\s\d]{7,12}\d/g;

export function redactSecrets(text: string): string {
  return text
    .replace(DOOR_CODE, `$1${CODE_PLACEHOLDER}`)
    .replace(HOST_PHONE, '[Kontakt über Airbnb-Messenger]');
}
