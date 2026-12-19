import products from '../data/products.js';

const normalize = (value) => decodeURIComponent(value).trim().toLowerCase();

export function getAllProducts(_request, response) {
  response.json({ count: products.length, products });
}

export function getProductBySlug(request, response, next) {
  const slug = normalize(request.params.slug);
  const product = products.find((item) => item.id.toLowerCase() === slug);

  if (!product) {
    const error = new Error('Product not found.');
    error.statusCode = 404;
    return next(error);
  }

  return response.json({ product });
}

export function getProductsByCategory(request, response) {
  const category = normalize(request.params.category);
  const filteredProducts = products.filter((item) => item.compound.toLowerCase() === category);
  response.json({ count: filteredProducts.length, products: filteredProducts });
}

export function getProductsByMaterial(request, response) {
  const material = normalize(request.params.material);
  const filteredProducts = products.filter((item) => {
    const searchableText = [
      item.compound,
      item.hardness,
      item.searchTerms,
      ...item.technicalSpecs.map((specification) => specification.value),
      ...item.importantSpecs.map((specification) => specification.value),
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(material);
  });

  response.json({ count: filteredProducts.length, products: filteredProducts });
}

export function getFeaturedProducts(_request, response) {
  // The approved catalogue has no featured designation, so no products are inferred.
  response.json({ count: 0, products: [] });
}
