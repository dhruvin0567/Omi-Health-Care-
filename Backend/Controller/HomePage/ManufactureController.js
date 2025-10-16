const manufacture = require( "../../Models/HomePage/Manufacture" );

// get api
exports.getManufacture = async ( req, res ) =>
{
  try
  {
    const Manufacture = await manufacture.find();
    res.status( 200 ).json( Manufacture );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// post api
exports.postManufacture = async ( req, res ) =>
{
  try
  {

    const data = req.body;
    const imgPath = req.file ? req.file.filename : null;

    const newdata = {
      headingTitle: data.headingTitle,
      cardText: data.cardText,
      cardImg: imgPath
    };

    console.log( 'Data to be saved:', newdata );

    const createManufacture = await manufacture.create( newdata );
    res.status( 200 ).json( createManufacture );
  } catch ( error )
  {
    res.status( 400 ).json( { error: error.message } );
  }
};

// edit api
exports.editManufacture = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const img = req.file ? req.file.filename : null;
    const data = req.body;

    if ( img )
    {
      data.cardImg = img;
    }

    const editManufacture = await manufacture.findByIdAndUpdate( id, data, { new: true } );
    res.status( 200 ).json( editManufacture );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// delete api
exports.deleteManufacture = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const deleteManufacture = await manufacture.findByIdAndDelete( id );
    res.status( 200 ).json( deleteManufacture );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};