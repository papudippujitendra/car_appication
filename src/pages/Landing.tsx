import { SearchBar } from '../components/specific/SearchBar';
import { CarCard } from '../components/specific/CarCard';
import { mockCars } from '../utils/mockData';
import { Shield, Clock, Map } from 'lucide-react';

export const Landing = () => {
  const featuredCars = mockCars.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-20 dark:opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background dark:from-gray-900/50 dark:via-gray-900/80 dark:to-gray-900"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6">
            Rent the Perfect Car <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">Anywhere, Anytime</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600 dark:text-gray-300 mb-12">
            Join the largest peer-to-peer car sharing marketplace. Find the perfect vehicle for your next adventure or earn money by sharing yours.
          </p>
          
          <div className="relative max-w-4xl mx-auto z-20">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white dark:bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">How it works</h2>
            <p className="text-gray-600 dark:text-gray-400">Rent a car in three easy steps</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center mb-6">
                <Map className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Find a car</h3>
              <p className="text-gray-600 dark:text-gray-400">Enter your location and dates to browse thousands of cars shared by local hosts.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Book it</h3>
              <p className="text-gray-600 dark:text-gray-400">Book on the App or online. Choose a protection plan and say hi to your host.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Hit the road</h3>
              <p className="text-gray-600 dark:text-gray-400">Have the car delivered or pick it up from your host. Enjoy your trip!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-20 bg-background dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Featured Vehicles</h2>
              <p className="text-gray-600 dark:text-gray-400">Discover some of the most popular cars in our marketplace</p>
            </div>
            <a href="/browse" className="hidden md:inline-flex text-primary-600 dark:text-primary-400 font-medium hover:underline">
              View all cars &rarr;
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <a href="/browse" className="inline-flex text-primary-600 dark:text-primary-400 font-medium hover:underline">
              View all cars &rarr;
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
