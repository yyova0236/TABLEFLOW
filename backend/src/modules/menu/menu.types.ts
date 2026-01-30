export type DishDTO = {
  id: string;
  name: string;
  price: number;
  photoUrl: string;
  category: string;
  tags: string[];
  description: string;
  prepTimeMinutes: number;
}

export type DishDetailsDTO = {
  preparationTime: number;
  description: string;
}