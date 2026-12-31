/**
 * Builds the schema.org data that tells Google and AI tools, in a format they
 * can't misread, what this place is, when it's open and what it serves.
 *
 * Check changes at https://validator.schema.org
 * and https://search.google.com/test/rich-results
 */
import { restaurant } from '../data/restaurant';
import { getPriceRange, isVegan, type MenuSection } from './menu';

export function getRestaurantData(site: URL, menu: MenuSection[]) {
  const { address, location } = restaurant;
  const url = (path: string) => new URL(path, site).href;

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': url('/#restaurant'),
    name: restaurant.name,
    alternateName: restaurant.nameKannada,
    description: restaurant.description,
    url: url('/'),
    image: url('/share-image.png'),
    telephone: restaurant.phone.link,
    email: restaurant.email,
    servesCuisine: restaurant.cuisines,
    priceRange: getPriceRange(menu),
    currenciesAccepted: 'INR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${address.street}, ${address.area}`,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.postalCode,
      addressCountry: address.countryCode,
    },
    geo: { '@type': 'GeoCoordinates', ...location },
    hasMap: restaurant.mapUrl,
    openingHoursSpecification: restaurant.openingHours.map(({ day, opens, closes }) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${day}`,
      opens,
      closes,
    })),
    // "menu" is the name in Google's guide, "hasMenu" is the current schema.org one.
    menu: url('/menu/'),
    hasMenu: getMenuData(menu, url('/menu/')),
  };
}

function getMenuData(menu: MenuSection[], menuUrl: string) {
  return {
    '@type': 'Menu',
    '@id': `${menuUrl}#menu`,
    name: `${restaurant.name} menu`,
    url: menuUrl,
    inLanguage: 'en-IN',
    hasMenuSection: menu.map((section) => ({
      '@type': 'MenuSection',
      name: section.title,
      url: `${menuUrl}#${section.id}`,
      ...(section.served && {
        offers: {
          '@type': 'Offer',
          availabilityStarts: section.served.from,
          availabilityEnds: section.served.until,
        },
      }),
      hasMenuItem: section.items.map((dish) => ({
        '@type': 'MenuItem',
        name: dish.name,
        alternateName: dish.kannada,
        description: dish.description,
        suitableForDiet: [
          'https://schema.org/VegetarianDiet',
          ...(isVegan(dish) ? ['https://schema.org/VeganDiet'] : []),
        ],
        offers: { '@type': 'Offer', price: dish.price, priceCurrency: 'INR' },
      })),
    })),
  };
}
