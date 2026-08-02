export interface Product {
  id: string;
  name: string;
  category: 'Sneakers' | 'Formal' | 'Boots' | 'Sports' | 'Casual';
  price: number;
  minOrderQuantity: number;
  image: string;
  rating: number;
  featured?: boolean;
}

export interface FilterState {
  category: string;
  search: string;
  maxPrice: number;
  sortBy: 'price-asc' | 'price-desc' | 'popular';
}
