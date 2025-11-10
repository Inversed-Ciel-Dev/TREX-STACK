
export interface Recipe {
  dishName: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  prepTime?: string;
  cookTime?: string;
  servings?: string;
}

export enum AppState {
  INITIAL,
  IMAGE_UPLOADED,
  LOADING,
  SUCCESS,
  ERROR,
}
