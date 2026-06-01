import { Car, Wallet, TrendingUp, Calendar, ArrowUpRight } from 'lucide-react';
import { mockCars, mockBookings } from '../../utils/mockData';

export const DashboardHome = () => {
  const activeRentals = mockBookings.filter(b => b.status === 'active' || b.status === 'confirmed').length;
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
          <p className="text-gray-500 dark:text-gray-400">Welcome back! Here's what's happening with your vehicles.</p>
        </div>
        <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-xl font-medium transition-colors">
          Add New Vehicle
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-secondary p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Total Vehicles</p>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{mockCars.length}</h3>
            </div>
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400">
              <Car className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-secondary p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Active Rentals</p>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{activeRentals}</h3>
            </div>
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-xl text-green-600 dark:text-green-400">
              <Calendar className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-secondary p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Monthly Revenue</p>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">$4,250</h3>
            </div>
            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl text-purple-600 dark:text-purple-400">
              <Wallet className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500 font-medium">+12.5%</span>
            <span className="text-gray-500 ml-2">vs last month</span>
          </div>
        </div>

        <div className="bg-white dark:bg-secondary p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Pending Requests</p>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">3</h3>
            </div>
            <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl text-amber-600 dark:text-amber-400">
              <Calendar className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Bookings */}
        <div className="lg:col-span-2 bg-white dark:bg-secondary p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Recent Bookings</h2>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center">
              View All <ArrowUpRight className="w-4 h-4 ml-1" />
            </button>
          </div>
          
          <div className="space-y-4">
            {mockBookings.map(booking => {
              const car = mockCars.find(c => c.id === booking.carId);
              if (!car) return null;
              
              return (
                <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                  <div className="flex items-center gap-4">
                    <img src={car.images[0]} alt={car.model} className="w-16 h-12 object-cover rounded-lg" />
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white">{car.brand} {car.model}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white">${booking.totalPrice}</p>
                    <span className="inline-block mt-1 px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-medium rounded-full">
                      {booking.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions Placeholder */}
        <div className="bg-white dark:bg-secondary p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Quick Tips</h2>
          <div className="space-y-4">
            <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
              <h4 className="font-semibold text-primary-700 dark:text-primary-400 mb-1">Update your pricing</h4>
              <p className="text-sm text-primary-600 dark:text-primary-300">Demand is high this weekend. Consider increasing your daily rates.</p>
            </div>
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
              <h4 className="font-semibold text-amber-700 dark:text-amber-400 mb-1">Complete your profile</h4>
              <p className="text-sm text-amber-600 dark:text-amber-300">Add a profile picture to increase trust with renters.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
