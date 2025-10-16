const mongoose = require( "mongoose" );

const FooterSchema = new mongoose.Schema( {
  logoImage1: { type: String },
  logoImage2: { type: String },
  formTitle: { type: String },
  formPara1: { type: String },
  formPara2: { type: String },
} );

const Footer = mongoose.model( "Footer", FooterSchema );
module.exports = Footer;