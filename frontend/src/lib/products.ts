import { PRODUCTS, type ProductItem } from '../data/catalog';
import { PRODUCT_DETAILS, type ApplicationArea, type ProductDetail } from '../data/productDetails';

export type Product = ProductItem & ProductDetail;

export const ALL_PRODUCTS: Product[] = PRODUCTS.map((item) => ({
  ...item,
  ...PRODUCT_DETAILS[item.id],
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
