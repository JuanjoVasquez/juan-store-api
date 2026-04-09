
//I set up this schema to keep our product data organized in MongoDB
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  storeId: {
    type: String, 
    required: true
  },
  storeName: {
    type: String,
    required: true
  },
  productId: {
    type: String,
    required: true,
    unique: true
  },
  productName: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model('Product', productSchema);