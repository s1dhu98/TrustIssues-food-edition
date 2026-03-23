import { HazardRule, UnsafeIngredient } from '../types';
import { getHazardRulesForProfile } from '../data/hazardRules';

// Trie node for fast prefix matching
class TrieNode {
  children: Map<string, TrieNode> = new Map();
  isEnd = false;
  rule: HazardRule | null = null;
}

class IngredientTrie {
  root = new TrieNode();

  insert(word: string, rule: HazardRule) {
    let node = this.root;
    for (const char of word.toLowerCase()) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode());
      }
      node = node.children.get(char)!;
    }
    node.isEnd = true;
    node.rule = rule;
  }

  search(word: string): HazardRule | null {
    let node = this.root;
    for (const char of word.toLowerCase()) {
      if (!node.children.has(char)) return null;
      node = node.children.get(char)!;
    }
    return node.isEnd ? node.rule : null;
  }
}

// Hash map for O(1) ingredient lookup
function buildHazardMap(rules: HazardRule[]): Map<string, HazardRule> {
  const map = new Map<string, HazardRule>();
  for (const rule of rules) {
    map.set(rule.ingredient.toLowerCase(), rule);
    for (const alias of rule.aliases) {
      map.set(alias.toLowerCase(), rule);
    }
  }
  return map;
}

// Normalize ingredient text
function normalizeIngredient(text: string): string {
  return text
    .toLowerCase()
    .replace(/[()[\]{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Parse ingredients from text
export function parseIngredients(text: string): string[] {
  // Split by commas, semicolons, or periods
  const parts = text
    .replace(/\./g, ',')
    .replace(/;/g, ',')
    .split(',')
    .map(s => s.trim())
    .filter(s => s.length > 0);
  
  // Further split items that contain "and" as separator
  const result: string[] = [];
  for (const part of parts) {
    // Handle "contains: x and y" patterns
    const containsMatch = part.match(/contains?\s*[:\-]?\s*(.*)/i);
    if (containsMatch) {
      const subParts = containsMatch[1].split(/\s+and\s+/i);
      result.push(...subParts.map(s => s.trim()).filter(s => s.length > 0));
    } else {
      result.push(part);
    }
  }
  
  return result.map(normalizeIngredient).filter(s => s.length > 1);
}

// Levenshtein distance for fuzzy matching
function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

// Main analysis function
export function analyzeIngredients(
  ingredients: string[],
  allergens: string[],
  preferences: string[],
  customRestrictions: string[]
): { isSafe: boolean; unsafeIngredients: UnsafeIngredient[] } {
  const rules = getHazardRulesForProfile(allergens, preferences, customRestrictions);
  const hazardMap = buildHazardMap(rules);
  const trie = new IngredientTrie();
  
  // Build trie
  for (const rule of rules) {
    trie.insert(rule.ingredient, rule);
    for (const alias of rule.aliases) {
      trie.insert(alias, rule);
    }
  }

  const unsafeIngredients: UnsafeIngredient[] = [];
  const foundRules = new Set<string>();

  for (const ingredient of ingredients) {
    const normalized = normalizeIngredient(ingredient);
    
    // Direct hash map lookup (O(1))
    const directMatch = hazardMap.get(normalized);
    if (directMatch && !foundRules.has(directMatch.ingredient + ':' + normalized)) {
      foundRules.add(directMatch.ingredient + ':' + normalized);
      unsafeIngredients.push({
        ingredient: ingredient,
        matchedRule: directMatch.ingredient,
        category: directMatch.category,
        severity: directMatch.severity,
        alternatives: directMatch.alternatives,
      });
      continue;
    }

    // Substring match - check if any hazard keyword is contained in the ingredient
    let found = false;
    for (const [key, rule] of hazardMap) {
      if (normalized.includes(key) || key.includes(normalized)) {
        const ruleKey = rule.ingredient + ':' + ingredient;
        if (!foundRules.has(ruleKey)) {
          foundRules.add(ruleKey);
          unsafeIngredients.push({
            ingredient: ingredient,
            matchedRule: rule.ingredient,
            category: rule.category,
            severity: rule.severity,
            alternatives: rule.alternatives,
          });
          found = true;
          break;
        }
      }
    }
    if (found) continue;

    // Fuzzy match with Levenshtein distance
    for (const [key, rule] of hazardMap) {
      if (key.length > 3 && normalized.length > 3) {
        const dist = levenshteinDistance(normalized, key);
        const threshold = Math.floor(Math.min(key.length, normalized.length) * 0.25);
        if (dist <= threshold && dist > 0) {
          const ruleKey = rule.ingredient + ':' + ingredient;
          if (!foundRules.has(ruleKey)) {
            foundRules.add(ruleKey);
            unsafeIngredients.push({
              ingredient: ingredient,
              matchedRule: rule.ingredient,
              category: rule.category,
              severity: rule.severity,
              alternatives: rule.alternatives,
            });
            break;
          }
        }
      }
    }
  }

  // Sort by severity
  const severityOrder = { high: 0, medium: 1, low: 2 };
  unsafeIngredients.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

  return {
    isSafe: unsafeIngredients.length === 0,
    unsafeIngredients,
  };
}
