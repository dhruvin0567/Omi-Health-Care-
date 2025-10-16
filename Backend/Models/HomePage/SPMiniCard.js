const mongoose = require( "mongoose" );

const miniCard = new mongoose.Schema( {
  product_title: { type: String },
  product_title2: { type: String },
  product_price: { type: String },
  stock_info1: { type: String },
  stock_info2: { type: String },
  btn_text: { type: String },
  img: { type: String }
} );

const miniCards = mongoose.model( "minicard", miniCard );
module.exports = miniCards;