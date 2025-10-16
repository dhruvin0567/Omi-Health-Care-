const mongoose = require( "mongoose" );

const db = mongoose.connect( process.env.MONGOURL || "mongodb://localhost:27017/Oxford" )
  .then( () => console.log( "Database connected" ) )
  .catch( ( err ) => console.log( err ) );

module.exports = db;