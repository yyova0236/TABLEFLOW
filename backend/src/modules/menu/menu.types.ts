export type DishDTO = {
  id: string;
  name: string;
  price: number;
  photoUrl: string;
  category: string;
  tags: string[];
  preparationTime: number;
}

export type DishDetailsDTO = {
  description: string;
}