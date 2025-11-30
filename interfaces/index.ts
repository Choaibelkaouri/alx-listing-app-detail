export interface Address {
  city: string;
  country: string;
  line1?: string;
}

export interface Review {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface PropertyProps {
  id: string;
  name: string;
  rating: number;
  address: Address;
  image: string;
  images?: string[];
  description: string;
  category: string[];
  price: number;
  reviews: Review[];
}
