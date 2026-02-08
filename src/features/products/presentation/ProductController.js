const { asyncHandler } = require('../../../shared/utils/asyncHandler');
const CreateProductUseCase = require('../application/CreateProductUseCase');
const InMemoryProductRepository = require('../infrastructure/InMemoryProductRepository');

const productRepository = new InMemoryProductRepository();

class ProductController {
  static createProduct = asyncHandler(async (req, res) => {
    const useCase = new CreateProductUseCase(productRepository);
    const product = await useCase.execute(req.body);
    res.status(201).json({ success: true, data: product });
  });

  static getProducts = asyncHandler(async (req, res) => {
    const products = await productRepository.findAll();
    res.status(200).json({ success: true, data: products });
  });
}

module.exports = ProductController;
