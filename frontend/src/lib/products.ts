import { PRODUCTS, type ProductItem } from '../data/catalog';
import { PRODUCT_MATERIALS, type MaterialData } from '../data/productMaterials';
import { PRODUCT_DETAILS, type ApplicationArea, type ProductDetail } from '../data/productDetails';

export type Product = ProductItem & ProductDetail & { materials: MaterialData };

export const ALL_PRODUCTS: Product[] = PRODUCTS.map((item) => ({
  ...item,
  ...PRODUCT_DETAILS[item.id],
  materials: PRODUCT_MATERIALS[item.id],
}));

export function getProduct(id: string | undefined): Product | undefined {
  return ALL_PRODUCTS.find((product) => product.id === id);
}

/** Display name without the standard in brackets, e.g. "‘O’-Rings". */
export function shortTitle(product: ProductItem): string {
  return product.title.replace(/\s*\(.*\)\s*$/, '');
}

export function relatedProducts(product: Product, count = 4): Product[] {
  const score = (other: Product) =>
    other.areas.filter((area) => product.areas.includes(area)).length * 2 +
    (other.compound === product.compound ? 1 : 0);

  return ALL_PRODUCTS.filter((other) => other.id !== product.id)
    .map((other) => ({ other, s: score(other) }))
    .sort((a, b) => b.s - a.s || a.other.index - b.other.index)
    .slice(0, count)
    .map(({ other }) => other);
}

export function matchesQuery(product: Product, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    product.title,
    product.partCode,
    product.hardness,
    product.description,
    product.searchTerms,
    product.overview,
    ...product.specs.flat(),
    ...product.materials.options.map((m) => m.name),
    ...product.applications.map((a) => `${a.sector} ${a.uses}`),
  ]
    .join(' ')
    .toLowerCase();
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export function inArea(product: Product, area: ApplicationArea | 'all'): boolean {
  return area === 'all' || product.areas.includes(area);
}

export const viewTransitionName = (id: string) => ({ viewTransitionName: `product-${id}` });

/** Best matches first: name and part code before anything found in the details. */
export function searchProducts(query: string, limit = 6): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const score = (p: Product) => (shortTitle(p).toLowerCase().includes(q) ? 0 : p.partCode.toLowerCase().includes(q) ? 1 : 2);
  return ALL_PRODUCTS.filter((p) => matchesQuery(p, q))
    .sort((a, b) => score(a) - score(b) || a.index - b.index)
    .slice(0, limit);
}
