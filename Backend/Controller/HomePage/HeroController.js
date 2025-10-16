const Hero = require( "../../Models/HomePage/Hero" );

// get api
exports.getHero = async ( req, res ) =>
{
  try
  {
    const hero = await Hero.find();
    res.status( 200 ).json( hero );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// post api
exports.postHero = async ( req, res ) =>
{
  try
  {
    const data = req.body;
    const imgPath = req.file ? req.file.filename : null;
    const newData = { hero_img: imgPath, ...data };

    const createHero = await Hero.create( newData );
    res.status( 200 ).json( createHero );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// edit api
exports.editHero = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const img = req.file ? req.file.filename : null;
    const data = req.body;

    if ( img )
    {
      data.hero_img = img;
    }

    const editHero = await Hero.findByIdAndUpdate( id, data, { new: true } );
    res.status( 200 ).json( editHero );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// delete api
exports.deleteHero = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const deleteHero = await Hero.findByIdAndDelete( id );
    res.status( 200 ).json( deleteHero );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};