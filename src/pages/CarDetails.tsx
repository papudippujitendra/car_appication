import { useParams, Link } from 'react-router-dom';
import { mockCars, mockUsers, mockReviews } from '../utils/mockData';
import { MapPin, Users, Fuel, Settings2, Star, CheckCircle, Calendar, Shield } from 'lucide-react';
import { useState } from 'react';

export const CarDetails = () => {
  const { id } = useParams<{ id: string }>();
  const car = mockCars.find(c => c.id === id) || mockCars[0]; // fallback for demo
  const owner = mockUsers.find(u => u.id === car.ownerId) || mockUsers[0];
  const reviews = mockReviews; // using all mock reviews for demo
  
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Calculate days for demo
  const calculateTotal = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays * car.pricePerDay : car.pricePerDay;
  };

  return (
    <div className="bg-background dark:bg-gray-900 min-h-screen">
      {/* Header / Title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
              {car.brand} {car.model} {car.year}
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              <span className="flex items-center gap-1 font-medium">
                <Star className="w-4 h-4 text-accent fill-accent" />
                {car.rating.toFixed(1)} ({car.reviewCount} trips)
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {car.location.city}, {car.location.state}
              </span>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12 h-64 md:h-96">
          <img src={car.images[0]} alt="Primary" className="w-full h-full object-cover rounded-l-2xl rounded-r-2xl md:rounded-r-none" />
          <div className="hidden md:flex flex-col gap-4">
            <img src={car.images[1]} alt="Secondary" className="w-full h-[calc(50%-0.5rem)] object-cover rounded-tr-2xl" />
            <img src={car.images[0]} alt="Interior" className="w-full h-[calc(50%-0.5rem)] object-cover rounded-br-2xl opacity-80" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Specs */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Vehicle Highlights</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex flex-col items-center justify-center p-4 bg-white dark:bg-secondary rounded-2xl border border-gray-100 dark:border-gray-800">
                  <Users className="w-6 h-6 text-primary-600 dark:text-primary-400 mb-2" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{car.seats} Seats</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-white dark:bg-secondary rounded-2xl border border-gray-100 dark:border-gray-800">
                  <Fuel className="w-6 h-6 text-primary-600 dark:text-primary-400 mb-2" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{car.fuelType}</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-white dark:bg-secondary rounded-2xl border border-gray-100 dark:border-gray-800">
                  <Settings2 className="w-6 h-6 text-primary-600 dark:text-primary-400 mb-2" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{car.transmission}</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-white dark:bg-secondary rounded-2xl border border-gray-100 dark:border-gray-800">
                  <Car className="w-6 h-6 text-primary-600 dark:text-primary-400 mb-2" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{car.type}</span>
                </div>
              </div>
            </section>

            {/* Description */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Description</h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {car.description} This vehicle is deeply cleaned and sanitized before every trip. It offers excellent fuel economy and a very comfortable ride for both city driving and long road trips.
              </p>
            </section>

            {/* Features */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Features</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {car.features.map(feature => (
                  <div key={feature} className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    {feature}
                  </div>
                ))}
              </div>
            </section>

            {/* Owner Info */}
            <section className="pt-8 border-t border-gray-200 dark:border-gray-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src={owner.avatar} alt={owner.name} className="w-16 h-16 rounded-full" />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Hosted by {owner.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-1">
                      <span>Joined {new Date(owner.joinDate).getFullYear()}</span>
                      {owner.isVerified && (
                        <span className="flex items-center gap-1 text-green-600 dark:text-green-400 font-medium bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">
                          <Shield className="w-3 h-3" /> Verified
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <button className="px-6 py-2 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  Contact Host
                </button>
              </div>
            </section>

            {/* Reviews */}
            <section className="pt-8 border-t border-gray-200 dark:border-gray-800">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Recent Reviews</h2>
              <div className="space-y-6">
                {reviews.map(review => (
                  <div key={review.id} className="bg-white dark:bg-secondary p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-4 mb-4">
                      <img src={review.userAvatar} alt={review.userName} className="w-12 h-12 rounded-full" />
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">{review.userName}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(review.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">{review.comment}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Booking Widget */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white dark:bg-secondary p-6 md:p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-end justify-between mb-6 border-b border-gray-100 dark:border-gray-800 pb-6">
                <div>
                  <span className="text-3xl font-extrabold text-gray-900 dark:text-white">${car.pricePerDay}</span>
                  <span className="text-gray-500 dark:text-gray-400 font-medium"> / day</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Trip Start</label>
                  <div className="relative">
                    <Calendar className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="date" 
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:border-primary-500 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Trip End</label>
                  <div className="relative">
                    <Calendar className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="date" 
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:border-primary-500 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              {startDate && endDate && (
                <div className="space-y-3 mb-6 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl text-sm">
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>${car.pricePerDay} x {calculateTotal() / car.pricePerDay} days</span>
                    <span>${calculateTotal()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Trip fee</span>
                    <span>$30</span>
                  </div>
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between font-bold text-gray-900 dark:text-white text-base">
                    <span>Total</span>
                    <span>${calculateTotal() + 30}</span>
                  </div>
                </div>
              )}

              <Link 
                to={`/book/${car.id}`}
                className="w-full flex items-center justify-center py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold text-lg transition-colors"
              >
                Continue
              </Link>
              <p className="text-center text-sm text-gray-500 mt-4">You won't be charged yet</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
