const miniCards = require( "../../Models/HomePage/SPMiniCard" );

// get api
exports.getminicards = async ( req, res ) =>
{
  try
  {
    const cards = await miniCards.find();
    res.status( 200 ).json( cards );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// post api
exports.postminicards = async ( req, res ) =>
{
  try
  {
    const data = req.body;
    const imgPath = req.file ? req.file.filename : null;
    const newData = { img: imgPath, ...data };

    const createMinicard = await miniCards.create( newData );
    res.status( 200 ).json( createMinicard );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// edit api
exports.editminicards = async ( req, res ) =>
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
    const editMinicard = await miniCards.findByIdAndUpdate( id, data, { new: true } );
    res.status( 200 ).json( editMinicard );

  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// delete api
exports.deleteminicards = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const deleteMinicard = await miniCards.findByIdAndDelete( id );
    res.status( 200 ).json( { message: "Minicard deleted successfully" } );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};