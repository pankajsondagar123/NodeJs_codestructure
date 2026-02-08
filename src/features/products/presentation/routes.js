const express = require('express');
const ProductController = require('./ProductController');

const router = express.Router();

router.post('/', ProductController.createProduct);
router.get('/', ProductController.getProducts);

module.exports = router;
