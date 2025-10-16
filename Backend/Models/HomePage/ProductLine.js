const mongoose = require( "mongoose" );

const productLine = new mongoose.Schema( {
  title: { type: String },
  sub_title: { type: String },
  para1: { type: String },
  price: { type: String },
  para2: { type: String },
  price2: { type: String },
  productline_img: { type: String },
  btn_text: { type: String },
} );

const productLines = mongoose.model( "productline", productLine );

module.exports = productLines;