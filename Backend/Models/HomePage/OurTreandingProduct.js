const mongoose = require( "mongoose" );

const OurtreandingProductSchema = new mongoose.Schema( {
  roundText: { type: String },
  img: { type: String },
  cardTitle: { type: String },
  cardText: { type: String },
  cardPrice: { type: String },
  cardPricetwo: { type: String },
  Line1: { type: String },
  Line2: { type: String },
  buttonText: { type: String },
  Text1: { type: String },
  Text2: { type: String }

} );

const ourtreandingProduct = mongoose.model( "OurtreandingProduct", OurtreandingProductSchema );
module.exports = ourtreandingProduct;