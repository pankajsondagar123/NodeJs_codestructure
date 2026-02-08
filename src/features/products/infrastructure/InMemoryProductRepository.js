const ProductRepository = require('../domain/ProductRepository');

class InMemoryProductRepository extends ProductRepository {
  constructor() {
    super();
    this.products = [];
    this.nextId = 1;
  }

  async findById(id) {
    return this.products.find(p => p.id === id);
  }

  async findAll() {
    return this.products;
  }

  async save(product) {
    product.id = this.nextId++;
    this.products.push(product);
    return product;
  }

  async delete(id) {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products.splice(index, 1);
      return true;
    }
    return false;
  }
}

module.exports = InMemoryProductRepository;
