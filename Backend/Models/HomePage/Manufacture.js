const mongoose = require( "mongoose" );

const ManufactureSchema = new mongoose.Schema( {
  headingTitle: { type: String },
  cardImg: { type: String },
  cardText: { type: String }
} );

const Manufacture = mongoose.model( "Manufacture", ManufactureSchema );
module.exports = Manufacture;