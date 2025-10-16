const mongoose = require( "mongoose" );

const OmiProductsSchema = new mongoose.Schema( {
  productBadge: { type: String },
  productTitle1: { type: String },
  productTitle2: { type: String },
  price: { type: String },
  shippingInfo1: { type: String },
  shippingInfo2: { type: String },
  btntext: { type: String },
  productImg: { type: String }
} );

const OmiProduct = mongoose.model( "OmiProducts", OmiProductsSchema );
module.exports = OmiProduct;