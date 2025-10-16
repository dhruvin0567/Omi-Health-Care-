const express = require( "express" );
const path = require( "path" );
const app = express();
const Port = process.env.PORT || 1000;
const routes = require( "./Routes/routes" );
const hero = require( "./Routes/routes" );
const productLine = require( "./Routes/routes" );
const Fetures = require( "./Routes/routes" );
const omiProducts = require( "./Routes/routes" );
const Manufacture = require( "./Routes/routes" );
const Minicard = require( "./Routes/routes" );
const Card = require( "./Routes/routes" );
const OurTreandingProduct = require( "./Routes/routes" );
const Footer = require( "./Routes/routes" );
const db = require( "./Database/db" );
require( "dotenv" ).config();
const cors = require( "cors" );

// Enable CORS
app.use(
  cors( {
    origin: [ "http://localhost:3000", "http://localhost:5173" ],
    credentials: true,
  } )
);

// Middleware
app.use( express.json() );
app.use( express.urlencoded( { extended: true } ) );


app.use( '/uploads', express.static( path.join( __dirname, 'uploads' ) ) );

app.get( "/", ( req, res ) =>
{
  res.send( "Hello World!" );
} );

// Routes
app.use( "", routes );
app.use( "", hero );
app.use( "", productLine );
app.use( "", Fetures );
app.use( "", omiProducts );
app.use( "", Manufacture );
app.use( "", Minicard );
app.use( "", Card );
app.use( "", OurTreandingProduct );
app.use( "", Footer );

// App listen
app.listen( Port, () =>
{
  console.log( `Server running on port ${ Port }` );
} );