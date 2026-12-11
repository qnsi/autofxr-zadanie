const FIRST_NAMES = [
  'Anna',
  'Katarzyna',
  'Magdalena',
  'Agnieszka',
  'Joanna',
  'Monika',
  'Ewa',
  'Natalia',
  'Piotr',
  'Krzysztof',
  'Tomasz',
  'Paweł',
  'Marcin',
  'Michał',
  'Łukasz',
  'Jakub',
  'Adam',
  'Kamil',
  'Bartosz',
  'Wojciech',
];

const LAST_INITIALS = 'ABCDGJKLMNPRSTWZ';

const PART_TYPES = [
  'Klocki hamulcowe',
  'Tarcza hamulcowa',
  'Filtr oleju',
  'Filtr powietrza',
  'Świeca zapłonowa',
  'Amortyzator',
  'Pasek rozrządu',
  'Pompa wody',
  'Wahacz',
  'Żarówka H7',
];

const BRANDS = [
  'Brembo',
  'TRW',
  'Bosch',
  'ATE',
  'Mann-Filter',
  'NGK',
  'Sachs',
  'Gates',
  'Febi',
  'Valeo',
];

export const WEEK_DAYS = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'] as const;

export type DailySales = {
  day: (typeof WEEK_DAYS)[number];
  value: number;
};

export type RandomPurchase = {
  customerName: string;
  productName: string;
  weeklySales: DailySales[];
};

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(items: readonly T[]): T {
  return items[randomInt(0, items.length - 1)];
}

export function randomCustomerName() {
  return `${pick(FIRST_NAMES)} ${pick([...LAST_INITIALS])}.`;
}

export function randomProductName() {
  const code = `${pick(['P', 'DF', 'HU', 'BK', 'SP'])}${randomInt(1000, 9999)}`;
  return `${pick(PART_TYPES)} ${pick(BRANDS)} ${code}`;
}

/** Seven daily totals between 10 000 and 100 000. */
export function randomWeeklySales(): DailySales[] {
  return WEEK_DAYS.map((day) => ({ day, value: randomInt(10_000, 100_000) }));
}

export function createRandomPurchase(): RandomPurchase {
  return {
    customerName: randomCustomerName(),
    productName: randomProductName(),
    weeklySales: randomWeeklySales(),
  };
}
