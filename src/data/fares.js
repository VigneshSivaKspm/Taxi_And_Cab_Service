export const FARE_TABLE = [
  {
    category: 'Hatchback',
    oneWay: '₹12/km',
    roundTrip: '₹11/km',
    note: 'Compact city & short trips',
  },
  {
    category: 'Sedan',
    oneWay: '₹14/km',
    roundTrip: '₹12/km',
    note: 'Everyday & airport rides',
  },
  {
    category: 'Family MPV',
    oneWay: '₹18/km',
    roundTrip: '₹16/km',
    note: '6-passenger family journeys',
  },
  {
    category: 'Premium SUV / MPV',
    oneWay: '₹21/km',
    roundTrip: '₹18/km',
    note: 'Long-distance comfort',
  },
  {
    category: 'Luxury MPV',
    oneWay: '₹25/km',
    roundTrip: '₹22/km',
    note: 'Executive & premium travel',
  },
  {
    category: 'Tempo Traveller',
    oneWay: '₹29/km',
    roundTrip: '₹26/km',
    note: '12–17 passenger groups',
  },
  {
    category: 'Urbania',
    oneWay: '₹35/km',
    roundTrip: '₹32/km',
    note: 'Premium group travel',
  },
];

export const FARE_COMPONENTS = [
  'Total journey distance',
  'Selected vehicle category',
  'Journey type',
  'Driver allowance',
  'Toll charges',
  'Parking charges',
  'Interstate permit charges',
  'Waiting time',
  'Applicable taxes',
  'Minimum distance requirements',
];

export const LOCAL_RENTAL_PACKAGES = [
  {
    packageName: 'Quick City Ride',
    duration: '4 Hours',
    distance: '40 km',
  },
  {
    packageName: 'Half-Day Rental',
    duration: '6 Hours',
    distance: '60 km',
  },
  {
    packageName: 'Full-Day Rental',
    duration: '8 Hours',
    distance: '80 km',
  },
  {
    packageName: 'Extended Rental',
    duration: '12 Hours',
    distance: '120 km',
  },
];
