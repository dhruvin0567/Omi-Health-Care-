const mongoose = require( 'mongoose' );

const HeroSchema = new mongoose.Schema( {
  rating_text: { type: String },
  hero_text1: { type: String },
  hero_text2: { type: String },
  hero_text3: { type: String },
  hero_para1: { type: String },
  hero_para2: { type: String },
  price_info: { type: String },
  btn_text: { type: String },
  text: { type: String },
  hero_img: { type: String }
} );

const Hero = mongoose.model( 'Hero', HeroSchema );
module.exports = Hero;  