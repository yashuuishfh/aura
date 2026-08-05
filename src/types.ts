export type DiningCategory = 'Breakfast' | 'Lunch' | 'Dinner' | 'Late Night' | 'Chef Tasting';

export type MenuCategory = 'Starters' | 'Main Course' | 'Steak & Grill' | 'Handmade Pasta' | 'Desserts' | 'Signature Cocktails' | 'Wine Pairing';

export interface Dish {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  category: MenuCategory;
  heroCategory?: DiningCategory;
  description: string;
  longStory?: string;
  image: string; // Transparent PNG / High Res Plate image
  bgThemeColor?: string;
  calories?: number;
  prepTime?: string;
  dietary?: ('GF' | 'Vegan' | 'Vegetarian' | 'Chef Signature' | 'Organic' | 'Contains Nuts')[];
  ingredients: {
    name: string;
    xPercent: number; // For interactive 3D pin callout (0-100)
    yPercent: number;
    description: string;
  }[];
  macros?: {
    protein: string;
    carbs: string;
    fats: string;
  };
  sommelierPairing?: {
    wine: string;
    vintage: string;
    region: string;
    tastingNote: string;
  };
  rating: number;
  reviewsCount: number;
}

export interface FloatingIngredient {
  id: string;
  name: string;
  origin: string;
  image: string;
  description: string;
  flavorProfile: string[];
  dishesCount: number;
  position3D: { x: number; y: number; z: number };
}

export interface CartItem {
  dish: Dish;
  quantity: number;
  specialInstructions?: string;
}

export interface ReservationDetails {
  date: string;
  time: string;
  guests: number;
  seatingArea: 'Main Dining Room' | 'Glass VIP Suite' | 'Garden Terrace' | 'Chef\'s Counter';
  occasion?: string;
  name: string;
  email: string;
  phone: string;
  specialRequests?: string;
}

export interface Review {
  id: string;
  author: string;
  role: string; // e.g. "Michelin Guide Inspector", "NY Times Food Critic"
  rating: number;
  quote: string;
  avatar: string;
  source: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Ambiance' | 'Plated Art' | 'Kitchen' | 'Private Events' | 'Cocktails';
  image: string;
  aspectRatio: 'aspect-square' | 'aspect-[4/3]' | 'aspect-[3/4]' | 'aspect-[16/9]';
}
