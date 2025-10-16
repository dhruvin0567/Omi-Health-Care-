const mongoose = require( "mongoose" );

const featuresSchema = new mongoose.Schema( {
  icon: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, required: true }
} );

const Features = mongoose.model( "Features", featuresSchema );
module.exports = Features;