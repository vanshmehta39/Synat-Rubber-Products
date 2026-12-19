import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/*
 * The frontend catalogue is the approved source of truth. This read-only loader
 * exposes its existing 22 products to the backend without duplicating or
 * inventing product information. Controllers receive a normal JavaScript array.
 */
const cataloguePath = fileURLToPath(
  new URL('../../frontend/Synat_zip/src/data/catalog.ts', import.meta.url),
);
const catalogueSource = readFileSync(cataloguePath, 'utf8');
const marker = 'export const PRODUCTS: ProductItem[] = ';
const start = catalogueSource.indexOf(marker);

if (start === -1) {
  throw new Error('Unable to locate the approved frontend product catalogue.');
}

const arrayStart = catalogueSource.indexOf('[', start + marker.length);
let depth = 0;
let inString = false;
let escaped = false;
let arrayEnd = -1;

for (let index = arrayStart; index < catalogueSource.length; index += 1) {
  const character = catalogueSource[index];

  if (inString) {
    if (escaped) escaped = false;
    else if (character === '\\') escaped = true;
    else if (character === '"') inString = false;
    continue;
  }

  if (character === '"') inString = true;
  else if (character === '[') depth += 1;
  else if (character === ']') {
    depth -= 1;
    if (depth === 0) {
      arrayEnd = index + 1;
      break;
    }
  }
}

if (arrayEnd === -1) {
  throw new Error('Unable to parse the approved frontend product catalogue.');
}

const products = JSON.parse(catalogueSource.slice(arrayStart, arrayEnd));

export default products;
