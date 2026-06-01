export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  joinDate: string;
  isVerified: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Location {
  address: string;
  city: string;
  state: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface Car {
  id: string;
  ownerId: string;
  brand: string;
  model: string;
  year: number;
  type: 'Sedan' | 'SUV' | 'Luxury' | 'Sports' | 'Electric' | 'Convertible';
  fuelType: 'Gasoline' | 'Diesel' | 'Electric' | 'Hybrid';
  transmission: 'Automatic' | 'Manual';
  seats: number;
  pricePerDay: number;
  images: string[];
  description: string;
  location: Location;
  features: string[];
  rating: number;
  reviewCount: number;
  isAvailable: boolean;
}

export interface Booking {
  id: string;
  carId: string;
  renterId: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
  createdAt: string;
}
