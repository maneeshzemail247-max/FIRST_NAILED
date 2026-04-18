const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', auth, createProduct); // typically admin
router.put('/:id', auth, updateProduct); // typically admin
router.delete('/:id', auth, deleteProduct); // typically admin

module.exports = router;
