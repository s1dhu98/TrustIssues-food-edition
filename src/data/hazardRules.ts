import { HazardRule } from '../types';

export const ALLERGEN_CATEGORIES = [
  'Peanuts',
  'Tree Nuts',
  'Milk/Dairy',
  'Eggs',
  'Wheat/Gluten',
  'Soy',
  'Fish',
  'Shellfish',
  'Sesame',
  'Mustard',
  'Celery',
  'Lupin',
  'Sulfites',
  'Corn',
] as const;

export const DIETARY_PREFERENCES = [
  'Vegan',
  'Vegetarian',
  'Gluten-Free',
  'Lactose-Free',
  'Keto',
  'Paleo',
  'Halal',
  'Kosher',
  'Low-Sodium',
  'Sugar-Free',
] as const;

export const PROFILE_ICONS = ['👤', '👶', '👧', '👦', '🧒', '👩', '👨', '👴', '👵', '🐾'];

export const hazardRules: HazardRule[] = [
  // Peanuts
  { ingredient: 'peanut', aliases: ['peanuts', 'arachis hypogaea', 'groundnut', 'groundnuts', 'monkey nuts', 'earth nuts', 'goober peas', 'peanut butter', 'peanut oil', 'peanut flour'], category: 'Peanuts', severity: 'high', description: 'Contains peanuts - severe allergen', alternatives: ['sunflower seed butter', 'almond butter', 'tahini'] },
  
  // Tree Nuts
  { ingredient: 'almond', aliases: ['almonds', 'almond flour', 'almond milk', 'almond butter', 'almond extract', 'prunus dulcis', 'marzipan', 'frangipane'], category: 'Tree Nuts', severity: 'high', description: 'Contains tree nuts (almonds)', alternatives: ['oat flour', 'coconut flour', 'sunflower seeds'] },
  { ingredient: 'cashew', aliases: ['cashews', 'cashew butter', 'cashew milk', 'anacardium occidentale'], category: 'Tree Nuts', severity: 'high', description: 'Contains tree nuts (cashews)', alternatives: ['sunflower seeds', 'pumpkin seeds'] },
  { ingredient: 'walnut', aliases: ['walnuts', 'walnut oil', 'juglans regia'], category: 'Tree Nuts', severity: 'high', description: 'Contains tree nuts (walnuts)', alternatives: ['sunflower seeds', 'pumpkin seeds'] },
  { ingredient: 'hazelnut', aliases: ['hazelnuts', 'filbert', 'filberts', 'hazelnut oil', 'corylus avellana', 'gianduja', 'nutella', 'praline'], category: 'Tree Nuts', severity: 'high', description: 'Contains tree nuts (hazelnuts)', alternatives: ['sunflower seeds'] },
  { ingredient: 'pistachio', aliases: ['pistachios', 'pistacia vera'], category: 'Tree Nuts', severity: 'high', description: 'Contains tree nuts (pistachios)' },
  { ingredient: 'pecan', aliases: ['pecans', 'carya illinoinensis'], category: 'Tree Nuts', severity: 'high', description: 'Contains tree nuts (pecans)' },
  { ingredient: 'macadamia', aliases: ['macadamia nut', 'macadamia nuts', 'queensland nut'], category: 'Tree Nuts', severity: 'high', description: 'Contains tree nuts (macadamia)' },
  { ingredient: 'brazil nut', aliases: ['brazil nuts', 'bertholletia excelsa'], category: 'Tree Nuts', severity: 'high', description: 'Contains tree nuts (brazil nuts)' },

  // Milk/Dairy
  { ingredient: 'milk', aliases: ['whole milk', 'skim milk', 'milk powder', 'dried milk', 'milk solids', 'milk protein', 'condensed milk', 'evaporated milk'], category: 'Milk/Dairy', severity: 'high', description: 'Contains dairy', alternatives: ['oat milk', 'almond milk', 'soy milk', 'coconut milk'] },
  { ingredient: 'casein', aliases: ['caseinate', 'sodium caseinate', 'calcium caseinate', 'casein hydrolysate'], category: 'Milk/Dairy', severity: 'high', description: 'Casein is a milk protein', alternatives: ['pea protein'] },
  { ingredient: 'whey', aliases: ['whey protein', 'whey powder', 'sweet whey', 'acid whey', 'whey protein concentrate', 'whey protein isolate'], category: 'Milk/Dairy', severity: 'high', description: 'Whey is a milk derivative', alternatives: ['pea protein', 'rice protein'] },
  { ingredient: 'lactose', aliases: ['lactalbumin', 'lactoglobulin'], category: 'Milk/Dairy', severity: 'medium', description: 'Lactose is a milk sugar', alternatives: ['lactose-free alternatives'] },
  { ingredient: 'butter', aliases: ['butterfat', 'butter oil', 'buttermilk', 'butter solids', 'ghee', 'clarified butter'], category: 'Milk/Dairy', severity: 'high', description: 'Butter is a dairy product', alternatives: ['coconut oil', 'olive oil', 'vegan butter'] },
  { ingredient: 'cheese', aliases: ['cream cheese', 'parmesan', 'cheddar', 'mozzarella', 'ricotta', 'romano'], category: 'Milk/Dairy', severity: 'high', description: 'Cheese is a dairy product', alternatives: ['nutritional yeast', 'vegan cheese'] },
  { ingredient: 'cream', aliases: ['heavy cream', 'light cream', 'sour cream', 'whipping cream', 'half and half', 'half & half'], category: 'Milk/Dairy', severity: 'high', description: 'Cream is a dairy product', alternatives: ['coconut cream', 'cashew cream'] },
  { ingredient: 'yogurt', aliases: ['yoghurt'], category: 'Milk/Dairy', severity: 'high', description: 'Yogurt is a dairy product', alternatives: ['coconut yogurt', 'soy yogurt'] },

  // Eggs
  { ingredient: 'egg', aliases: ['eggs', 'egg white', 'egg yolk', 'egg powder', 'dried egg', 'egg albumin', 'egg lecithin', 'egg protein', 'meringue', 'mayonnaise', 'ovomucin', 'ovomucoid', 'ovovitellin', 'lysozyme', 'globulin', 'livetin', 'ovalbumin'], category: 'Eggs', severity: 'high', description: 'Contains eggs', alternatives: ['flax egg', 'chia egg', 'aquafaba', 'applesauce'] },

  // Wheat/Gluten
  { ingredient: 'wheat', aliases: ['wheat flour', 'whole wheat', 'wheat starch', 'wheat germ', 'wheat bran', 'wheat protein', 'durum', 'semolina', 'spelt', 'kamut', 'farina', 'bulgur', 'couscous', 'einkorn', 'emmer', 'triticale'], category: 'Wheat/Gluten', severity: 'high', description: 'Contains wheat/gluten', alternatives: ['rice flour', 'almond flour', 'coconut flour', 'oat flour'] },
  { ingredient: 'gluten', aliases: ['vital wheat gluten', 'seitan', 'wheat gluten'], category: 'Wheat/Gluten', severity: 'high', description: 'Contains gluten', alternatives: ['gluten-free alternatives'] },
  { ingredient: 'barley', aliases: ['barley malt', 'malt extract', 'malt syrup', 'malt vinegar', 'malt flavoring'], category: 'Wheat/Gluten', severity: 'high', description: 'Barley contains gluten', alternatives: ['rice syrup', 'maple syrup'] },
  { ingredient: 'rye', aliases: ['rye flour', 'rye bread'], category: 'Wheat/Gluten', severity: 'high', description: 'Rye contains gluten', alternatives: ['rice flour'] },

  // Soy
  { ingredient: 'soy', aliases: ['soybean', 'soybeans', 'soy sauce', 'soy lecithin', 'soy protein', 'soy protein isolate', 'soy flour', 'soy milk', 'soya', 'edamame', 'tempeh', 'tofu', 'miso', 'textured vegetable protein', 'tvp', 'hydrolyzed soy protein'], category: 'Soy', severity: 'medium', description: 'Contains soy', alternatives: ['coconut aminos', 'sunflower lecithin'] },

  // Fish
  { ingredient: 'fish', aliases: ['cod', 'salmon', 'tuna', 'anchovy', 'anchovies', 'sardine', 'sardines', 'tilapia', 'pollock', 'haddock', 'halibut', 'mackerel', 'fish sauce', 'fish oil', 'fish gelatin', 'fish extract', 'surimi', 'worcestershire sauce'], category: 'Fish', severity: 'high', description: 'Contains fish', alternatives: ['seaweed', 'algae oil'] },

  // Shellfish
  { ingredient: 'shellfish', aliases: ['shrimp', 'prawn', 'prawns', 'crab', 'lobster', 'crayfish', 'crawfish', 'scallop', 'scallops', 'clam', 'clams', 'mussel', 'mussels', 'oyster', 'oysters', 'squid', 'calamari', 'abalone'], category: 'Shellfish', severity: 'high', description: 'Contains shellfish' },

  // Sesame
  { ingredient: 'sesame', aliases: ['sesame seeds', 'sesame oil', 'tahini', 'sesame paste', 'halvah', 'halva', 'hummus', 'sesamum indicum', 'benne seeds'], category: 'Sesame', severity: 'high', description: 'Contains sesame', alternatives: ['sunflower seed butter'] },

  // Mustard
  { ingredient: 'mustard', aliases: ['mustard seed', 'mustard oil', 'mustard flour', 'mustard powder', 'dijon', 'sinapis'], category: 'Mustard', severity: 'medium', description: 'Contains mustard' },

  // Celery
  { ingredient: 'celery', aliases: ['celery salt', 'celery seed', 'celery powder', 'celeriac'], category: 'Celery', severity: 'medium', description: 'Contains celery' },

  // Sulfites
  { ingredient: 'sulfite', aliases: ['sulfites', 'sulphites', 'sulfur dioxide', 'sulphur dioxide', 'sodium sulfite', 'sodium bisulfite', 'sodium metabisulfite', 'potassium bisulfite', 'potassium metabisulfite', 'e220', 'e221', 'e222', 'e223', 'e224', 'e225', 'e226', 'e227', 'e228'], category: 'Sulfites', severity: 'medium', description: 'Contains sulfites' },

  // Corn
  { ingredient: 'corn', aliases: ['corn syrup', 'high fructose corn syrup', 'corn starch', 'cornstarch', 'corn flour', 'corn oil', 'corn meal', 'cornmeal', 'dextrose', 'maltodextrin', 'corn gluten'], category: 'Corn', severity: 'medium', description: 'Contains corn' },

  // Vegan concerns
  { ingredient: 'gelatin', aliases: ['gelatine', 'kosher gelatin'], category: 'Milk/Dairy', severity: 'medium', description: 'Gelatin is an animal product', alternatives: ['agar agar', 'pectin', 'carrageenan'] },
  { ingredient: 'honey', aliases: ['raw honey', 'manuka honey'], category: 'Milk/Dairy', severity: 'low', description: 'Honey is an animal product (not vegan)', alternatives: ['agave nectar', 'maple syrup'] },
  { ingredient: 'carmine', aliases: ['cochineal', 'carminic acid', 'e120', 'natural red 4'], category: 'Milk/Dairy', severity: 'low', description: 'Carmine is derived from insects', alternatives: ['beet juice', 'paprika extract'] },
  { ingredient: 'lard', aliases: ['tallow', 'suet', 'animal fat', 'dripping'], category: 'Milk/Dairy', severity: 'medium', description: 'Animal-derived fat', alternatives: ['coconut oil', 'vegetable shortening'] },
];

export function getHazardRulesForProfile(allergens: string[], preferences: string[], customRestrictions: string[]): HazardRule[] {
  const relevantCategories = new Set<string>();
  
  allergens.forEach(a => relevantCategories.add(a));
  
  if (preferences.includes('Vegan') || preferences.includes('Vegetarian')) {
    relevantCategories.add('Milk/Dairy');
    relevantCategories.add('Eggs');
  }
  if (preferences.includes('Vegan')) {
    relevantCategories.add('Fish');
    relevantCategories.add('Shellfish');
  }
  if (preferences.includes('Gluten-Free')) {
    relevantCategories.add('Wheat/Gluten');
  }
  if (preferences.includes('Lactose-Free')) {
    relevantCategories.add('Milk/Dairy');
  }

  const rules = hazardRules.filter(r => relevantCategories.has(r.category));
  
  // Add custom restriction rules
  customRestrictions.forEach(cr => {
    const lower = cr.toLowerCase().trim();
    if (lower && !rules.some(r => r.ingredient === lower)) {
      rules.push({
        ingredient: lower,
        aliases: [],
        category: 'Custom',
        severity: 'medium',
        description: `Custom restriction: ${cr}`,
      });
    }
  });

  return rules;
}
