export interface DietaryProfile {
  id: string;
  name: string;
  icon: string;
  allergens: string[];
  dietaryPreferences: string[];
  customRestrictions: string[];
  isActive: boolean;
  createdAt: number;
}

export interface HazardRule {
  ingredient: string;
  aliases: string[];
  category: string;
  severity: 'high' | 'medium' | 'low';
  description: string;
  alternatives?: string[];
}

export interface ScanResult {
  id: string;
  profileId: string;
  profileName: string;
  productName: string;
  barcode?: string;
  ingredients: string[];
  isSafe: boolean;
  unsafeIngredients: UnsafeIngredient[];
  timestamp: number;
  synced: boolean;
}

export interface UnsafeIngredient {
  ingredient: string;
  matchedRule: string;
  category: string;
  severity: 'high' | 'medium' | 'low';
  alternatives?: string[];
}

export interface Product {
  name: string;
  barcode: string;
  brand: string;
  ingredients: string[];
  image?: string;
  category: string;
}

export type AppPage = 'home' | 'scanner' | 'results' | 'profiles' | 'history' | 'settings' | 'profile-edit';
