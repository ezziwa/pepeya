// Email obfuscation helpers.
//
// - `encodeEmail` turns an address into dot-separated character codes so the literal
//   address never appears in the HTML source.
// - `emailEntities` produces numeric HTML entities for the visible label (the browser
//   renders the address, but a naive scraper sees only `&#...;` sequences).
// - `decodeEmail` reverses `encodeEmail` in the browser when the visitor clicks the link.

export function encodeEmail(value: string): string {
  return Array.from(value, (character) => character.codePointAt(0)!.toString()).join('.');
}

export function emailEntities(value: string): string {
  return Array.from(value, (character) => `&#${character.codePointAt(0)};`).join('');
}

export function decodeEmail(encoded: string): string {
  return encoded
    .split('.')
    .filter(Boolean)
    .map((part) => String.fromCodePoint(Number(part)))
    .join('');
}
