const multer = require( "multer" );
const path = require( "path" );

const storage = multer.diskStorage( {
  destination: ( req, file, cb ) =>
  {
    cb( null, "uploads/" );
  },
  filename: ( req, file, cb ) =>
  {
    const suffix = Date.now();
    cb( null, suffix + "-" + file.originalname );
  }
} );

// const storage = multer.memoryStorage();

const upload = multer( { storage } );

module.exports = upload;
