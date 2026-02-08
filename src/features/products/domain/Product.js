class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }

  isValid() {
    return this.name && this.price > 0;
  }
}

module.exports = Product;
