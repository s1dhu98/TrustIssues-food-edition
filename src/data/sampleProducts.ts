import { Product } from '../types';

export const sampleProducts: Product[] = [
  {
    name: 'Classic Chocolate Chip Cookies',
    barcode: '012345678901',
    brand: 'Baker\'s Best',
    category: 'Snacks',
    ingredients: ['enriched wheat flour', 'butter', 'sugar', 'brown sugar', 'eggs', 'chocolate chips', 'milk chocolate', 'soy lecithin', 'vanilla extract', 'baking soda', 'salt'],
  },
  {
    name: 'Organic Peanut Butter',
    barcode: '012345678902',
    brand: 'NutLove',
    category: 'Spreads',
    ingredients: ['dry roasted peanuts', 'salt'],
  },
  {
    name: 'Gluten-Free Rice Pasta',
    barcode: '012345678903',
    brand: 'GoodLife',
    category: 'Pasta',
    ingredients: ['brown rice flour', 'water', 'rice bran extract'],
  },
  {
    name: 'Veggie Burger Patties',
    barcode: '012345678904',
    brand: 'GreenBite',
    category: 'Frozen',
    ingredients: ['water', 'pea protein isolate', 'expeller-pressed canola oil', 'refined coconut oil', 'rice protein', 'natural flavors', 'cocoa butter', 'mung bean protein', 'methylcellulose', 'potato starch', 'apple extract', 'pomegranate extract', 'salt', 'potassium chloride', 'vinegar', 'lemon juice concentrate', 'sunflower lecithin', 'zinc gluconate', 'thiamine hydrochloride', 'niacin', 'pyridoxine hydrochloride', 'riboflavin'],
  },
  {
    name: 'Greek Yogurt - Honey Flavor',
    barcode: '012345678905',
    brand: 'Dairy Delight',
    category: 'Dairy',
    ingredients: ['grade a pasteurized skim milk', 'cream', 'honey', 'cane sugar', 'pectin', 'natural flavors', 'citric acid', 'vitamin d3', 'live active cultures'],
  },
  {
    name: 'Spicy Thai Noodle Bowl',
    barcode: '012345678906',
    brand: 'Asian Kitchen',
    category: 'Ready Meals',
    ingredients: ['rice noodles', 'water', 'soy sauce', 'fish sauce', 'sugar', 'garlic', 'chili paste', 'sesame oil', 'peanuts', 'green onion', 'cilantro', 'lime juice', 'shrimp'],
  },
  {
    name: 'Whole Grain Bread',
    barcode: '012345678907',
    brand: 'Harvest Gold',
    category: 'Bakery',
    ingredients: ['whole wheat flour', 'water', 'honey', 'yeast', 'wheat gluten', 'soybean oil', 'salt', 'dough conditioners', 'soy lecithin', 'calcium sulfate'],
  },
  {
    name: 'Almond Milk - Unsweetened',
    barcode: '012345678908',
    brand: 'PurePlant',
    category: 'Beverages',
    ingredients: ['filtered water', 'almonds', 'calcium carbonate', 'sea salt', 'potassium citrate', 'sunflower lecithin', 'gellan gum', 'vitamin a palmitate', 'vitamin d2', 'dl-alpha-tocopherol acetate'],
  },
  {
    name: 'Classic Hummus',
    barcode: '012345678909',
    brand: 'MediterraneanBites',
    category: 'Dips',
    ingredients: ['cooked chickpeas', 'water', 'tahini', 'soybean oil', 'garlic', 'salt', 'citric acid', 'potassium sorbate'],
  },
  {
    name: 'Dark Chocolate Bar 72%',
    barcode: '012345678910',
    brand: 'CocoaCraft',
    category: 'Confectionery',
    ingredients: ['cacao mass', 'cane sugar', 'cocoa butter', 'soy lecithin', 'vanilla extract'],
  },
  {
    name: 'Vegan Protein Bar',
    barcode: '012345678911',
    brand: 'FitFuel',
    category: 'Snacks',
    ingredients: ['pea protein', 'chicory root fiber', 'almond butter', 'coconut oil', 'brown rice syrup', 'cocoa powder', 'natural flavors', 'sea salt', 'sunflower lecithin', 'stevia leaf extract'],
  },
  {
    name: 'Caesar Salad Dressing',
    barcode: '012345678912',
    brand: 'Kitchen Table',
    category: 'Condiments',
    ingredients: ['soybean oil', 'water', 'parmesan cheese', 'egg yolk', 'distilled vinegar', 'anchovy paste', 'garlic', 'mustard', 'salt', 'sugar', 'lemon juice', 'xanthan gum', 'natural flavors'],
  },
  {
    name: 'Oat Milk Creamer - Vanilla',
    barcode: '012345678913',
    brand: 'OatlyGood',
    category: 'Beverages',
    ingredients: ['oat base', 'water', 'rapeseed oil', 'dipotassium phosphate', 'calcium carbonate', 'natural vanilla flavor', 'sea salt', 'gellan gum'],
  },
  {
    name: 'Frozen Cheese Pizza',
    barcode: '012345678914',
    brand: 'PizzaPal',
    category: 'Frozen',
    ingredients: ['enriched wheat flour', 'water', 'mozzarella cheese', 'tomato sauce', 'soybean oil', 'sugar', 'yeast', 'salt', 'garlic powder', 'oregano', 'basil'],
  },
  {
    name: 'Trail Mix - Tropical',
    barcode: '012345678915',
    brand: 'NaturePath',
    category: 'Snacks',
    ingredients: ['cashews', 'almonds', 'macadamia nuts', 'dried pineapple', 'dried mango', 'coconut flakes', 'sugar', 'sunflower oil', 'citric acid', 'sulfur dioxide'],
  },
];

export function findProductByBarcode(barcode: string): Product | undefined {
  return sampleProducts.find(p => p.barcode === barcode);
}

export function getRandomProduct(): Product {
  return sampleProducts[Math.floor(Math.random() * sampleProducts.length)];
}
