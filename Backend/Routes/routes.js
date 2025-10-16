const express = require( "express" );
const router = express.Router();
const Hero = require( "../Controller/HomePage/HeroController" );
const About = require( "../Controller/HomePage/AboutController" );
const Productline = require( "../Controller/HomePage/ProductlineController" );
const Fetures = require( "../Controller/HomePage/FeatureController" );
const Manufacture = require( "../Controller/HomePage/ManufactureController" );
const OmiProducts = require( "../Controller/HomePage/OmiProductsController" );
const Minicard = require( "../Controller/HomePage/MiniCardController" );
const Card = require( "../Controller/HomePage/CardsController" );
const OurTreandingProduct = require( "../Controller/HomePage/OurTreandingProductController" );
const Footer = require( "../Controller/HomePage/FooterController" );
const upload = require( "../middleware/upload" );

// Hero page routes
router.get( "/hero", Hero.getHero );
router.post( "/hero", upload.single( "hero_img" ), Hero.postHero );
router.put( "/hero/:id", upload.single( "hero_img" ), Hero.editHero );
router.delete( "/hero/:id", Hero.deleteHero );

// Home page routes
router.get( "/about", About.getAbout );
router.post( "/about", upload.single( "img" ), About.postAbout );
router.put( "/about/:id", upload.single( "img" ), About.editAbout );
router.delete( "/about/:id", About.deleteAbout );

// Product line routes
router.get( "/productline", Productline.getProductline );
router.post( "/productline", upload.single( "productline_img" ), Productline.postProductline );
router.put( "/productline/:id", upload.single( "productline_img" ), Productline.editProductline );
router.delete( "/productline/:id", Productline.deleteProductline );

// Features routes
router.get( "/features", Fetures.getFeatures );
router.post( "/features", Fetures.postFeatures );
router.put( "/features/:id", Fetures.editFeatures );
router.delete( "/features/:id", Fetures.deleteFeatures );

// OmiProducts routes
router.get( "/omiProducts", OmiProducts.getOmiProducts );
router.post( "/omiProducts", upload.single( "productImg" ), OmiProducts.postOmiProducts );
router.put( "/omiProducts/:id", upload.single( "productImg" ), OmiProducts.editOmiProducts );
router.delete( "/omiProducts/:id", OmiProducts.deleteOmiProducts );

// Manufacture routes
router.get( "/manufacture", Manufacture.getManufacture );
router.post( "/manufacture", upload.single( "cardImg" ), Manufacture.postManufacture );
router.put( "/manufacture/:id", upload.single( "cardImg" ), Manufacture.editManufacture );
router.delete( "/manufacture/:id", Manufacture.deleteManufacture );

// Minicards routes
router.get( "/minicard", Minicard.getminicards );
router.post( "/minicard", upload.single( "img" ), Minicard.postminicards );
router.put( "/minicard/:id", upload.single( "img" ), Minicard.editminicards );
router.delete( "/minicard/:id", Minicard.deleteminicards );

// Cards routes
router.get( "/card", Card.getcard );
router.post( "/card", upload.single( "img" ), Card.postcard );
router.put( "/card/:id", upload.single( "img" ), Card.editCard );
router.delete( "/card/:id", Card.deleteCard );

// Our TreandingsProduct routes
router.get( "/ourtreandingProduct", OurTreandingProduct.getourtreandingProduct );
router.post( "/ourtreandingProduct", upload.single( "img" ), OurTreandingProduct.postourtreandingProduct );
router.put( "/ourtreandingProduct/:id", upload.single( "img" ), OurTreandingProduct.editourtreandingProduct );
router.delete( "/ourtreandingProduct/:id", OurTreandingProduct.deletetreandingProductData );

// Our Footer routes
router.get( "/footer", Footer.getFooter );
router.post( "/footer", upload.fields( [ { name: "logoImage1", maxCount: 1 }, { name: "logoImage2", maxCount: 1 } ] ), Footer.postFooter );
router.put( "/footer/:id", upload.fields( [ { name: "logoImage1", maxCount: 1 }, { name: "logoImage2", maxCount: 1 } ] ), Footer.editFooter );
router.delete( "/footer/:id", Footer.deleteFooter );

module.exports = router;