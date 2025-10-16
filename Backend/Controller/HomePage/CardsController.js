const Card = require( "../../Models/HomePage/Cards" );

// get api
exports.getcard = async ( req, res ) =>
{
  try
  {
    const Cards = await Card.find();
    res.status( 200 ).json( Cards );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// post api 
exports.postcard = async ( req, res ) =>
{
  try
  {
    const data = req.body;
    // const photoBase64 = req.file ? req.file.buffer.toString( 'base64' ) : null;
    const imgPath = req.file ? req.file.filename : null;
    const newData = { img: imgPath, ...data };


    const createCard = await Card.create( newData );
    res.status( 200 ).json( createCard );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// editapi
exports.editCard = async ( req, res ) =>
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

    const editCard = await Card.findByIdAndUpdate( id, data, { new: true } );
    res.status( 200 ).json( editCard );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// delete api 
exports.deleteCard = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const deleteCard = await Card.findByIdAndDelete( id );
    res.status( 200 ).json( { message: "Card deleted successfully" } );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};