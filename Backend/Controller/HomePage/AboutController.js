const About = require( "../../Models/HomePage/About" );
// get api 
exports.getAbout = async ( req, res ) =>
{
  try
  {
    const about = await About.find();

    res.status( 200 ).json( about );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// post api 
exports.postAbout = async ( req, res ) =>
{
  try
  {
    const data = req.body;
    // const photoBase64 = req.file ? req.file.buffer.toString( 'base64' ) : null;
    const imgPath = req.file ? req.file.filename : null;
    const newData = { img: imgPath, ...data };


    const createAbout = await About.create( newData );
    res.status( 200 ).json( createAbout );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// editapi
exports.editAbout = async ( req, res ) =>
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

    const editAbout = await About.findByIdAndUpdate( id, data, { new: true } );
    res.status( 200 ).json( editAbout );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

// delete api 
exports.deleteAbout = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const deleteAbout = await About.findByIdAndDelete( id );
    res.status( 200 ).json( { message: "About deleted successfully" } );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};