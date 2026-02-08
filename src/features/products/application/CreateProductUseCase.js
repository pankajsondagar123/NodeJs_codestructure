const Product = require('../domain/Product');

class CreateProductUseCase {
  constructor(productRepository) {
    this.productRepository = productRepository;
  }

  async execute(productData) {
    const product = new Product(null, productData.name, productData.price);
    
    if (!product.isValid()) {
      throw new Error('Invalid product data');
    }

    return await this.productRepository.save(product);
  }
}

module.exports = CreateProductUseCase;
