import { elements } from 'chart.js';
import React from 'react';

const Dashboard = React.lazy( () => import( './views/dashboard/Dashboard' ) );

const Home = React.lazy( () => import( './views/theme/HOMEPAGE/Home' ) );

const HeroSection = React.lazy( () => import( './views/theme/HOMEPAGE/HeroSection/HeroSection' ) );
const HeroSectionList = React.lazy(
  () => import( './views/theme/HOMEPAGE/HeroSection/HeroSectionList' ),
);
const HeroSectionEdit = React.lazy(
  () => import( './views/theme/HOMEPAGE/HeroSection/HeroSectionEdit' ),
);

const AboutSection = React.lazy( () => import( './views/theme/HOMEPAGE/AboutSection/AboutSection' ) );
const AboutSectionList = React.lazy(
  () => import( './views/theme/HOMEPAGE/AboutSection/AboutSectionList' ),
);
const AboutSectionEdit = React.lazy(
  () => import( './views/theme/HOMEPAGE/AboutSection/AboutSectionEdit' ),
);

const WeManufactureSection = React.lazy(
  () => import( './views/theme/HOMEPAGE/WeManufacture/WeManufacture' ),
);
const WeManufactureSectionList = React.lazy(
  () => import( './views/theme/HOMEPAGE/WeManufacture/WeManufactureList' ),
);
const WeManufactureSectionEdit = React.lazy(
  () => import( './views/theme/HOMEPAGE/WeManufacture/WeManufactureEdit' ),
);

const ProductlineSection = React.lazy(
  () => import( './views/theme/HOMEPAGE/Productline/Productline' ),
);
const ProductlineSectionList = React.lazy(
  () => import( './views/theme/HOMEPAGE/Productline/ProductlineList' ),
);
const ProductlineSectionEdit = React.lazy(
  () => import( './views/theme/HOMEPAGE/Productline/ProductlineEdit' ),
);

const FeturesSection = React.lazy( () => import( './views/theme/HOMEPAGE/FeturesSection/FeturesSection' ) );
const FeturesSectionList = React.lazy(
  () => import( './views/theme/HOMEPAGE/FeturesSection/FeturesSectionList' ),
);
const FeturesSectionEdit = React.lazy(
  () => import( './views/theme/HOMEPAGE/FeturesSection/FeturesSectionEdit' ),
);

const OmiProducts = React.lazy( () => import( './views/theme/HOMEPAGE/AllOmiProductsSection/AllOmiProductsSection' ) );
const OmiProductsList = React.lazy(
  () => import( './views/theme/HOMEPAGE/AllOmiProductsSection/AllOmiProductsSectionList' ),
);
const OmiProductsEdit = React.lazy(
  () => import( './views/theme/HOMEPAGE/AllOmiProductsSection/AllOmiProductsSectionEdit' ),
);

const MiniCard = React.lazy( () => import( "./views/theme/HOMEPAGE/MiniCards/MiniCards" ) );
const MiniCardList = React.lazy( () => import( "./views/theme/HOMEPAGE/MiniCards/MiniCardsList" ) );
const MiniCardEdit = React.lazy( () => import( "./views/theme/HOMEPAGE/MiniCards/MiniCardsEdit" ) );

const Card = React.lazy( () => import( "./views/theme/HOMEPAGE/Card/Card" ) );
const CardList = React.lazy( () => import( "./views/theme/HOMEPAGE/Card/CardList" ) );
const CardEdit = React.lazy( () => import( "./views/theme/HOMEPAGE/Card/CardEdit" ) );

const TreandingProduct = React.lazy( () => import( "./views/theme/HOMEPAGE/TreandingProduct/TreandingProduct" ) );
const TreandingProductList = React.lazy( () => import( "./views/theme/HOMEPAGE/TreandingProduct/TreandingProductList" ) );
const TreandingProductEdit = React.lazy( () => import( "./views/theme/HOMEPAGE/TreandingProduct/TreandingProductEdit" ) );

const Footer = React.lazy( () => import( "./views/theme/HOMEPAGE/Footer/Footer" ) );
const FooterList = React.lazy( () => import( "./views/theme/HOMEPAGE/Footer/FooterList" ) );
const FooterEdit = React.lazy( () => import( "./views/theme/HOMEPAGE/Footer/FooterEdit" ) );

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/theme', name: 'Theme', element: Home, exact: true },

  // home
  {
    path: '/theme/HOME/Home',
    name: 'Home title',
    element: Home
  },

  // hero section
  {
    path: '/theme/HOMEPAGE/HeroSections/HeroSections',
    name: 'Hero Section',
    element: HeroSection
  },
  {
    path: '/theme/HOMEPAGE/HeroSections/HeroList',
    name: 'Hero Section List',
    element: HeroSectionList,
  },
  {
    path: '/theme/HOMEPAGE/HeroSections/HeroEdit/:id',
    name: 'Hero Section Edit',
    element: HeroSectionEdit,
  },

  // about section
  {
    path: '/theme/HOMEPAGE/AboutSections/AboutSections',
    name: 'About Section',
    element: AboutSection,
  },
  {
    path: '/theme/HOMEPAGE/AboutSections/AboutList',
    name: 'About Section List',
    element: AboutSectionList,
  },
  {
    path: '/theme/HOMEPAGE/AboutSections/AboutEdit/:id',
    name: 'About Section Edit',
    element: AboutSectionEdit,
  },

  // We Manufacture
  {
    path: '/theme/HOMEPAGE/WeManufacture/WeManufacture',
    name: 'We Manufacture Section',
    element: WeManufactureSection,
  },
  {
    path: '/theme/HOMEPAGE/WeManufacture/WeManufactureList',
    name: 'We Manufacture Section List',
    element: WeManufactureSectionList,
  },
  {
    path: '/theme/HOMEPAGE/WeManufacture/WeManufactureEdit/:id',
    name: 'We Manufacture Section Edit',
    element: WeManufactureSectionEdit,
  },

  //  product line
  {
    path: '/theme/HOMEPAGE/Productline/Productline',
    name: 'Productline Section',
    element: ProductlineSection,
  },
  {
    path: '/theme/HOMEPAGE/Productline/ProductlineList',
    name: 'Productline Section List',
    element: ProductlineSectionList,
  },
  {
    path: '/theme/HOMEPAGE/Productline/ProductlineEdit/:id',
    name: 'Productline Section Edit',
    element: ProductlineSectionEdit,
  },
  // Omi products section
  {
    path: '/theme/HOMEPAGE/AllOmiProductsSection/AllOmiProductsSection',
    name: 'All OmiProducts Section',
    element: OmiProducts,
  },
  {
    path: '/theme/HOMEPAGE/AllOmiProductsSection/AllOmiProductsSectionList',
    name: 'All OmiProducts Section List',
    element: OmiProductsList,
  },
  {
    path: '/theme/HOMEPAGE/AllOmiProductsSection/AllOmiProductsSectionEdit/:id',
    name: 'All OmiProducts Section Edit',
    element: OmiProductsEdit,
  },
  // Trending Product
  {
    path: "/theme/HOMEPAGE/TreandingProduct/TreandingProduct",
    name: "TreandingProduct Section",
    element: TreandingProduct,
  },
  {
    path: "/theme/HOMEPAGE/TreandingProduct/TreandingProductList",
    name: "TreandingProduct List Section",
    element: TreandingProductList,
  },
  {
    path: "/theme/HOMEPAGE/TreandingProduct/TreandingProductEdit/:id",
    name: "TreandingProduct Edit Section",
    element: TreandingProductEdit,
  },

  // Cards Sections
  {
    path: '/theme/HOMEPAGE/Card/Card',
    name: 'Card Section',
    element: Card,
  },
  {
    path: '/theme/HOMEPAGE/Card/CardList',
    name: 'Card Section List',
    element: CardList,
  },
  {
    path: '/theme/HOMEPAGE/Card/CardEdit/:id',
    name: 'Card Section Edit',
    element: CardEdit,
  },

  // MiniCards Section
  {
    path: "/theme/HOMEPAGE/MiniCards/MiniCards",
    name: "MiniCard Section",
    element: MiniCard
  },
  {
    path: "/theme/HOMEPAGE/MiniCards/MiniCardsList",
    name: "MiniCard Section List",
    element: MiniCardList
  },
  {
    path: "/theme/HOMEPAGE/MiniCards/MiniCardsEdit/:id",
    name: "MiniCard Section Edit",
    element: MiniCardEdit
  },
  // Fetures Section
  {
    path: '/theme/HOMEPAGE/FeturesSection/FeturesSection',
    name: 'Fetures Section',
    element: FeturesSection,
  },
  {
    path: '/theme/HOMEPAGE/FeturesSection/FeturesSectionList',
    name: 'Fetures Section List',
    element: FeturesSectionList,
  },
  {
    path: '/theme/HOMEPAGE/FeturesSection/FeturesSectionEdit/:id',
    name: 'Fetures Section Edit',
    element: FeturesSectionEdit,
  },
  // Footer Section
  {
    path: "/theme/HOMEPAGE/Footer/Footer",
    name: "Footer Section",
    element: Footer,
  },
  {
    path: "/theme/HOMEPAGE/Footer/FooterList",
    name: "Footer Section List",
    element: FooterList,
  },
  {
    path: "/theme/HOMEPAGE/Footer/FooterEdit/:id",
    name: "Footer Section Edit",
    element: FooterEdit,
  }

];

export default routes;
