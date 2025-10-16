const mongoose = require( "mongoose" );

const AboutSchema = new mongoose.Schema( {
  title: {
    type: String
  },
  title2: {
    type: String
  },
  sub_title: {
    type: String
  },
  para: {
    type: String
  },
  img: {
    type: String
  }
} );

const About = mongoose.model( "About", AboutSchema );
module.exports = About;