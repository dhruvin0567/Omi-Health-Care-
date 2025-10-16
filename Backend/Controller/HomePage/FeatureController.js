const fetures = require( "../../Models/HomePage/Features" );

exports.getFeatures = async ( req, res ) =>
{
  try
  {
    const features = await fetures.find();
    res.status( 200 ).json( features );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

exports.postFeatures = async ( req, res ) =>
{
  try
  {
    const data = req.body;
    const createFeatures = await fetures.create( data );
    res.status( 200 ).json( createFeatures );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

exports.editFeatures = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const data = req.body;
    const editFeatures = await fetures.findByIdAndUpdate( id, data, { new: true } );
    res.status( 200 ).json( editFeatures );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};

exports.deleteFeatures = async ( req, res ) =>
{
  try
  {
    const id = req.params.id;
    const deleteFeatures = await fetures.findByIdAndDelete( id );
    res.status( 200 ).json( deleteFeatures );
  } catch ( error )
  {
    console.log( error );
    res.status( 400 ).json( { error: error.message } );
  }
};
