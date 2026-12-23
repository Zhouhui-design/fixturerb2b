// Product image configuration for the Ma Steel 2026 range.
// Catalogue images illustrate product families and application references;
// they are not represented as unique photographs of every supplied SKU.

export interface ProductImageConfig {
  whiteImage: string
  sceneImage: string
  galleryCount?: number
}

const productImage = (image: string): ProductImageConfig => ({
  whiteImage: `/images/masteel/${image}.jpg`,
  sceneImage: `/images/masteel/${image}.jpg`,
  galleryCount: 1
})

export const productImages: Record<number, ProductImageConfig> = {
  1: productImage('steel-coils'),
  2: productImage('steel-coils'),
  3: productImage('steel-coils'),
  4: productImage('steel-coils'),
  5: productImage('application-roof-1'),
  6: productImage('application-roof-2'),
  7: productImage('logistics-roof'),
  8: productImage('project-hzmb'),
  9: productImage('quality-testing'),
  10: productImage('coating-control-room'),
  11: productImage('logistics-roof'),
  12: productImage('project-metro'),
  13: productImage('agriculture-building'),
  14: productImage('quality-testing'),
  15: productImage('agriculture-building'),
  16: productImage('exposure-tests'),
  17: productImage('coating-control-room')
}

export const defaultProductImages: ProductImageConfig = productImage('steel-coils')

export const getProductImages = (productId: number): ProductImageConfig => {
  return productImages[productId] || defaultProductImages
}

export const getProductGallery = (productId: number): string[] => {
  const config = getProductImages(productId)
  return [config.whiteImage]
}
