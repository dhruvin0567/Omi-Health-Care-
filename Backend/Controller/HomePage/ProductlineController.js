const Productline = require( "../../Models/HomePage/ProductLine" );

// get api
exports.getProductline = async ( req, res ) =>
{
  try
  {
    const getdata = await Productline.find();
    res.status( 200 ).json( getdata );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: message.error } );
  }
};

// post api
exports.postProductline = async ( req, res ) =>
{
  try
  {
    const data = req.body;
    const imgPath = req.file ? req.file.filename : null;

    const newData = { productline_img: imgPath, ...data };

    const newProductline = await Productline.create( newData );
    res.status( 201 ).json( newProductline );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: message.error } );
  }
};

// edit api
exports.editProductline = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const img = req.file ? req.file.filename : null;
    const data = req.body;

    if ( img )
    {
      data.productline_img = img;
    }

    const editProductline = await Productline.findByIdAndUpdate( id, data, { new: true } );
    res.status( 200 ).json( editProductline );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: message.error } );
  }
};

// delete api
exports.deleteProductline = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const deleteProductline = await Productline.findByIdAndDelete( id );
    res.status( 200 ).json( deleteProductline );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: message.error } );
  }
};
