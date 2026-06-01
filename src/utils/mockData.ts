import { Car, User, Review, Booking } from '../types';

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://i.pravatar.cc/150?u=u1',
    joinDate: '2023-01-15',
    isVerified: true,
  },
  {
    id: 'u2',
    name: 'Sarah Smith',
    email: 'sarah@example.com',
    avatar: 'https://i.pravatar.cc/150?u=u2',
    joinDate: '2023-05-22',
    isVerified: true,
  }
];

const brands = ['Toyota', 'Honda', 'Hyundai', 'BMW', 'Mercedes-Benz', 'Audi', 'Tesla'];
const types: Car['type'][] = ['Sedan', 'SUV', 'Luxury', 'Sports', 'Electric'];
const fuelTypes: Car['fuelType'][] = ['Gasoline', 'Electric', 'Hybrid'];
const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Miami', 'Austin', 'Seattle'];

const generateMockCars = (count: number): Car[] => {
  const cars: Car[] = [];
  for (let i = 1; i <= count; i++) {
    const brand = brands[Math.floor(Math.random() * brands.length)];
    const type = types[Math.floor(Math.random() * types.length)];
    const isElectric = brand === 'Tesla' || Math.random() > 0.8;
    
    cars.push({
      id: `c${i}`,
      ownerId: Math.random() > 0.5 ? 'u1' : 'u2',
      brand,
      model: `${brand} Model ${i}`,
      year: 2018 + Math.floor(Math.random() * 6), // 2018-2023
      type: isElectric ? 'Electric' : type,
      fuelType: isElectric ? 'Electric' : fuelTypes[Math.floor(Math.random() * 2)],
      transmission: Math.random() > 0.1 ? 'Automatic' : 'Manual',
      seats: type === 'SUV' ? (Math.random() > 0.5 ? 7 : 5) : (type === 'Sports' ? 2 : 5),
      pricePerDay: 40 + Math.floor(Math.random() * 160), // 40 - 200
      images: [
        `https://images.unsplash.com/photo-1550314405-56d3245f7365?auto=format&fit=crop&q=80&w=800&h=500`, // generic car placeholder
        `https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800&h=500`,
      ],
      description: `Experience the thrill of driving this beautiful ${brand}. Perfectly maintained and ready for your next adventure.`,
      location: {
        address: `${100 + i} Main St`,
        city: cities[Math.floor(Math.random() * cities.length)],
        state: 'CA',
        country: 'USA',
        latitude: 34.0522 + (Math.random() * 0.1 - 0.05),
        longitude: -118.2437 + (Math.random() * 0.1 - 0.05),
      },
      features: ['Bluetooth', 'Backup Camera', 'Apple CarPlay', 'Android Auto', 'Heated Seats'].slice(0, 3 + Math.floor(Math.random() * 3)),
      rating: 4.0 + Math.random(),
      reviewCount: Math.floor(Math.random() * 100),
      isAvailable: Math.random() > 0.2,
    });
  }
  return cars;
};

export const mockCars: Car[] = generateMockCars(50);

export const mockReviews: Review[] = [
  {
    id: 'r1',
    userId: 'u2',
    userName: 'Sarah Smith',
    userAvatar: 'https://i.pravatar.cc/150?u=u2',
    rating: 5,
    comment: 'Great car! Very clean and runs perfectly. The owner was very accommodating.',
    date: '2024-05-10',
  },
  {
    id: 'r2',
    userId: 'u3',
    userName: 'Mike Johnson',
    userAvatar: 'https://i.pravatar.cc/150?u=u3',
    rating: 4,
    comment: 'Good experience overall. Car was nice.',
    date: '2024-04-20',
  }
];

export const mockBookings: Booking[] = [
  {
    id: 'b1',
    carId: 'c1',
    renterId: 'u2',
    startDate: '2024-06-10T10:00:00Z',
    endDate: '2024-06-15T10:00:00Z',
    totalPrice: 250,
    status: 'confirmed',
    createdAt: '2024-05-25T08:00:00Z',
  }
];
