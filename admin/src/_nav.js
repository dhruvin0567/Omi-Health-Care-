import
{
  cilFile,
  cilLan,
  cilListNumbered,
  cilPeople,
} from '@coreui/icons';
import CIcon from '@coreui/icons-react';
import { CNavItem, CNavTitle, CNavGroup } from '@coreui/react';

const _nav = [
  {
    component: CNavTitle,
    name: 'Home',
  },
  {
    component: CNavGroup,
    name: 'Sections',
    icon: <CIcon icon={ cilListNumbered } customClassName="nav-icon" />,
    items: [
      {
        component: CNavGroup,
        name: 'Hero Section',
        icon: <CIcon icon={ cilLan } customClassName="nav-icon" />, // Custom icon for Hero
        items: [
          {
            component: CNavItem,
            name: 'Hero Section',
            to: '/theme/HOMEPAGE/HeroSections/HeroSections',
            icon: <CIcon icon={ cilFile } customClassName="nav-icon" />,
          },
          {
            component: CNavItem,
            name: 'Hero Section List',
            to: '/theme/HOMEPAGE/HeroSections/HeroList',
            icon: <CIcon icon={ cilListNumbered } customClassName="nav-icon" />,
          },
        ],
      },
      {
        component: 'div',
        className: 'my-2',
      },
      {
        component: CNavGroup,
        name: 'About Section',
        icon: <CIcon icon={ cilPeople } customClassName="nav-icon" />,
        items: [
          {
            component: CNavItem,
            name: 'About Section',
            to: '/theme/HOMEPAGE/AboutSections/AboutSections',
            icon: <CIcon icon={ cilFile } customClassName="nav-icon" />,
          },
          {
            component: CNavItem,
            name: 'About Section List',
            to: '/theme/HOMEPAGE/AboutSections/AboutList',
            icon: <CIcon icon={ cilListNumbered } customClassName="nav-icon" />,
          },
        ],
      },
      {
        component: 'div',
        className: 'my-2',
      },
      {
        component: CNavGroup,
        name: 'Manufacture Section',
        icon: <CIcon icon={ cilPeople } customClassName="nav-icon" />,
        items: [
          {
            component: CNavItem,
            name: 'Manufacture Section',
            to: '/theme/HOMEPAGE/WeManufacture/WeManufacture',
            icon: <CIcon icon={ cilFile } customClassName="nav-icon" />,
          },
          {
            component: CNavItem,
            name: 'Manufacture Section List',
            to: '/theme/HOMEPAGE/WeManufacture/WeManufactureList',
            icon: <CIcon icon={ cilListNumbered } customClassName="nav-icon" />,
          },
        ],
      },
      {
        component: 'div',
        className: 'my-2',
      },
      {
        component: CNavGroup,
        name: 'Productline Section',
        icon: <CIcon icon={ cilPeople } customClassName="nav-icon" />,
        items: [
          {
            component: CNavItem,
            name: 'Productline Section',
            to: '/theme/HOMEPAGE/Productline/Productline',
            icon: <CIcon icon={ cilFile } customClassName="nav-icon" />,
          },
          {
            component: CNavItem,
            name: 'Productline Section List',
            to: '/theme/HOMEPAGE/Productline/ProductlineList',
            icon: <CIcon icon={ cilListNumbered } customClassName="nav-icon" />,
          },
        ],
      },
      {
        component: 'div',
        className: 'my-2',
      },
      {
        component: CNavGroup,
        name: 'AllOmiProductsSection',
        icon: <CIcon icon={ cilPeople } customClassName="nav-icon" />,
        items: [
          {
            component: CNavItem,
            name: 'All OmiProducts Section',
            to: '/theme/HOMEPAGE/AllOmiProductsSection/AllOmiProductsSection',
            icon: <CIcon icon={ cilFile } customClassName="nav-icon" />,
          },
          {
            component: CNavItem,
            name: 'All OmiProducts List',
            to: '/theme/HOMEPAGE/AllOmiProductsSection/AllOmiProductsSectionList',
            icon: <CIcon icon={ cilListNumbered } customClassName="nav-icon" />,
          },
        ],
      },
      {
        component: 'div',
        className: 'my-2',
      },
      {
        component: CNavGroup,
        name: 'Treanding Products',
        icon: <CIcon icon={ cilPeople } customClassName="nav-icon" />,
        items: [
          {
            component: CNavItem,
            name: 'TreandingProducts',
            to: '/theme/HOMEPAGE/TreandingProduct/TreandingProduct',
            icon: <CIcon icon={ cilFile } customClassName="nav-icon" />,
          },
          {
            component: CNavItem,
            name: 'TreandingProducts List',
            to: '/theme/HOMEPAGE/TreandingProduct/TreandingProductList',
            icon: <CIcon icon={ cilListNumbered } customClassName="nav-icon" />,
          },
        ],
      },
      {
        component: 'div',
        className: 'my-2',
      },
      {
        component: CNavGroup,
        name: 'Card Section',
        icon: <CIcon icon={ cilPeople } customClassName="nav-icon" />,
        items: [
          {
            component: CNavItem,
            name: 'Card Section',
            to: '/theme/HOMEPAGE/Card/Card',
            icon: <CIcon icon={ cilFile } customClassName="nav-icon" />,
          },
          {
            component: CNavItem,
            name: 'Card List',
            to: '/theme/HOMEPAGE/Card/CardList',
            icon: <CIcon icon={ cilListNumbered } customClassName="nav-icon" />,
          },
        ],
      },
      {
        component: 'div',
        className: 'my-2',
      },
      {
        component: CNavGroup,
        name: 'MiniCard Section',
        icon: <CIcon icon={ cilPeople } customClassName="nav-icon" />,
        items: [
          {
            component: CNavItem,
            name: 'MiniCard Section',
            to: '/theme/HOMEPAGE/MiniCards/MiniCards',
            icon: <CIcon icon={ cilFile } customClassName="nav-icon" />,
          },
          {
            component: CNavItem,
            name: 'MiniCard List',
            to: '/theme/HOMEPAGE/MiniCards/MiniCardsList',
            icon: <CIcon icon={ cilListNumbered } customClassName="nav-icon" />,
          },
        ],
      },
      {
        component: 'div',
        className: 'my-2',
      },
      {
        component: CNavGroup,
        name: 'Fetures Section',
        icon: <CIcon icon={ cilPeople } customClassName="nav-icon" />,
        items: [
          {
            component: CNavItem,
            name: 'Fetures Section',
            to: '/theme/HOMEPAGE/FeturesSection/FeturesSection',
            icon: <CIcon icon={ cilFile } customClassName="nav-icon" />,
          },
          {
            component: CNavItem,
            name: 'Fetures Section List',
            to: '/theme/HOMEPAGE/FeturesSection/FeturesSectionList',
            icon: <CIcon icon={ cilListNumbered } customClassName="nav-icon" />,
          },
        ],
      },
      {
        component: 'div',
        className: 'my-2',
      },
      {
        component: CNavGroup,
        name: 'Footer',
        icon: <CIcon icon={ cilPeople } customClassName="nav-icon" />,
        items: [
          {
            component: CNavItem,
            name: 'Fetures Section',
            to: '/theme/HOMEPAGE/Footer/Footer',
            icon: <CIcon icon={ cilFile } customClassName="nav-icon" />,
          },
          {
            component: CNavItem,
            name: 'Fetures Section List',
            to: '/theme/HOMEPAGE/Footer/FooterList',
            icon: <CIcon icon={ cilListNumbered } customClassName="nav-icon" />,
          },
        ],
      },
    ],
  },
];

export default _nav;
