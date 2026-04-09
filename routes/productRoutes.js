// Routes for product API
const express = require('express');
const router = express.Router();

// Import controller functions
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

router.get('/', getAllProducts); // GET all products
router.get('/:productId', getProductById); // GET one product by productId
router.post('/', createProduct); // POST create a new product
router.put('/:productId', updateProduct); // PUT update a product by productId
router.delete('/:productId', deleteProduct); // PUT update a product by productId

module.exports = router;