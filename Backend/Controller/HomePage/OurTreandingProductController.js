const ourtreandingProduct = require( "../../Models/HomePage/OurTreandingProduct" );

// get api
exports.getourtreandingProduct = async ( req, res ) =>
{
  try
  {
    const ourtreandingProductData = await ourtreandingProduct.find();
    res.status( 200 ).json( ourtreandingProductData );
  } catch ( err )
  {
    res.status( 500 ).json( { error: err.message } );
  }
};

// post api
exports.postourtreandingProduct = async ( req, res ) =>
{
  try
  {
    const data = req.body;
    // const photoBase64 = req.file ? req.file.buffer.toString( 'base64' ) : null;
    const imgPath = req.file ? req.file.filename : null;
    const newData = { img: imgPath, ...data };

    const ourtreandingProductData = await ourtreandingProduct.create( newData );
    res.status( 200 ).json( ourtreandingProductData );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// editapi
exports.editourtreandingProduct = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const img = req.file ? req.file.filename : null;
    const data = req.body;

    if ( img )
    {
      data.img = img;
    }

    const ourtreandingProductData = await ourtreandingProduct.findByIdAndUpdate( id, data, { new: true } );
    res.status( 200 ).json( ourtreandingProductData );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// delete api
exports.deletetreandingProductData = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const deletetreandingProductData = await ourtreandingProduct.findByIdAndDelete( id );
    res.status( 200 ).json( { message: "Product deleted successfully" } );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};
