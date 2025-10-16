const Footer = require( "../../Models/HomePage/Footer" );

// GET Footer
exports.getFooter = async ( req, res ) =>
{
  try
  {
    const footer = await Footer.find();
    res.status( 200 ).json( footer );
  } catch ( error )
  {
    console.error( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// POST Footer
exports.postFooter = async ( req, res ) =>
{
  try
  {
    const data = req.body;

    // File uploads
    const logo1 = req.files?.logoImage1?.[ 0 ]?.filename || null;
    const logo2 = req.files?.logoImage2?.[ 0 ]?.filename || null;

    const newFooter = await Footer.create( {
      ...data,
      logoImage1: logo1,
      logoImage2: logo2
    } );

    res.status( 200 ).json( newFooter );
  } catch ( error )
  {
    console.error( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// PUT Footer
exports.editFooter = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const data = req.body;

    // Update only if new files are uploaded
    if ( req.files?.logoImage1?.[ 0 ] )
    {
      data.logoImage1 = req.files.logoImage1[ 0 ].filename;
    }

    if ( req.files?.logoImage2?.[ 0 ] )
    {
      data.logoImage2 = req.files.logoImage2[ 0 ].filename;
    }

    const updatedFooter = await Footer.findByIdAndUpdate( id, data, { new: true } );
    res.status( 200 ).json( updatedFooter );
  } catch ( error )
  {
    console.error( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// DELETE Footer
exports.deleteFooter = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    await Footer.findByIdAndDelete( id );
    res.status( 200 ).json( { message: "Footer deleted successfully" } );
  } catch ( error )
  {
    console.error( error );
    res.status( 400 ).json( { error: error.message } );
  }
};
