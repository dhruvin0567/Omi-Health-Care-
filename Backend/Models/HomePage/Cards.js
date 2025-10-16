const mongoose = require( "mongoose" );

const Cards = new mongoose.Schema( {
  roundtext: { type: String },
  img: { type: String },
  card_title: { type: String },
  card_text: { type: String },
  card_price: { type: String },
  card_price_two: { type: String },
  line1: { type: String },
  line2: { type: String },
  btn_text: { type: String },
  text1: { type: String },
  text2: { type: String }
} );

const Card = mongoose.model( "card", Cards );
module.exports = Card;