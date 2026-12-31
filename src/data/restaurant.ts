/**
 * Everything about the restaurant except the menu.
 * The header, footer, visit page and search data all read from here,
 * so a new phone number only has to be changed once.
 */
export const restaurant = {
  name: 'Gubbi Tiffin Room',
  nameKannada: 'ಗುಬ್ಬಿ ಟಿಫಿನ್ ರೂಮ್',
  description:
    'A stand-up vegetarian tiffin counter in Basavanagudi, Bengaluru. Idli, dosa, meals and filter coffee from 6:30 am.',
  cuisines: ['South Indian', 'Karnataka', 'Vegetarian'],

  phone: { display: '+91 80 0000 0000', link: '+918000000000' },
  email: 'hello@gubbitiffinroom.example',

  address: {
    street: '12, Old Gubbi Cross Road',
    area: 'Basavanagudi',
    city: 'Bengaluru',
    state: 'Karnataka',
    postalCode: '560004',
    countryCode: 'IN',
  },
  location: { latitude: 12.942, longitude: 77.574 },
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Basavanagudi%2C+Bengaluru+560004',

  /** 24-hour times. Leave out any day the restaurant is closed. */
  openingHours: [
    { day: 'Tuesday', opens: '06:30', closes: '21:00' },
    { day: 'Wednesday', opens: '06:30', closes: '21:00' },
    { day: 'Thursday', opens: '06:30', closes: '21:00' },
    { day: 'Friday', opens: '06:30', closes: '21:00' },
    { day: 'Saturday', opens: '06:30', closes: '21:00' },
    { day: 'Sunday', opens: '06:30', closes: '21:00' },
  ],
  /** The same hours in words, for places with no room for a table. */
  hoursSummary: 'Tuesday to Sunday, 6:30 am to 9 pm',

  /** Shows the "sample website" note in the footer. Set to false for a real client. */
  isSample: true,
};
