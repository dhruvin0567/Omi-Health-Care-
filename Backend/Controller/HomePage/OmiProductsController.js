const OmiProduct = require( "../../Models/HomePage/OmiProducts" );

// get api
exports.getOmiProducts = async ( req, res ) =>
{
  try
  {
    const OmiProducts = await OmiProduct.find();
    res.status( 200 ).json( OmiProducts );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// post api
exports.postOmiProducts = async ( req, res ) =>
{
  try
  {
    const data = req.body;
    const productImg = req.file ? req.file.filename : null;
    const newData = { productImg: productImg, ...data };

    const createOmiProducts = await OmiProduct.create( newData );
    res.status( 200 ).json( createOmiProducts );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// edit api
exports.editOmiProducts = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const productImg = req.file ? req.file.filename : null;
    const data = req.body;

    if ( productImg )
    {
      data.productImg = productImg;
    }

    const editOmiProducts = await OmiProduct.findByIdAndUpdate( id, data, { new: true } );
    res.status( 200 ).json( editOmiProducts );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// delete api
exports.deleteOmiProducts = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const deleteOmiProducts = await OmiProduct.findByIdAndDelete( id );
    res.status( 200 ).json( deleteOmiProducts );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};