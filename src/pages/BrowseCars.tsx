import { useState } from 'react';
import { mockCars } from '../utils/mockData';
import { CarCard } from '../components/specific/CarCard';
import { Filter, Search } from 'lucide-react';

export const BrowseCars = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Dummy filter state
  const [filters, setFilters] = useState({
    type: 'All',
    maxPrice: 200,
  });

  const filteredCars = mockCars.filter(car => {
    const matchesSearch = car.brand.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          car.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filters.type === 'All' || car.type === filters.type;
    const matchesPrice = car.pricePerDay <= filters.maxPrice;
    
    return matchesSearch && matchesType && matchesPrice;
  });

  return (
    <div className="bg-background dark:bg-gray-900 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white dark:bg-secondary p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 sticky top-24">
              <div className="flex items-center gap-2 mb-6 text-gray-900 dark:text-white font-bold text-lg">
                <Filter className="w-5 h-5" />
                Filters
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Search</label>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Brand or model"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:border-primary-500 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Vehicle Type</label>
                <select 
                  value={filters.type}
                  onChange={(e) => setFilters({...filters, type: e.target.value})}
                  className="w-full p-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl outline-none focus:border-primary-500 text-gray-900 dark:text-white"
                >
                  <option value="All">All Types</option>
                  <option value="Sedan">Sedan</option>
                  <option value="SUV">SUV</option>
                  <option value="Luxury">Luxury</option>
                  <option value="Sports">Sports</option>
                  <option value="Electric">Electric</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Max Price: ${filters.maxPrice}/day</label>
                <input 
                  type="range" 
                  min="30" max="300" step="10"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({...filters, maxPrice: Number(e.target.value)})}
                  className="w-full accent-primary-600"
                />
              </div>
              
              <button 
                onClick={() => { setSearchTerm(''); setFilters({type: 'All', maxPrice: 200}); }}
                className="w-full py-2 text-primary-600 dark:text-primary-400 font-medium hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-xl transition-colors"
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* Car Grid */}
          <div className="flex-grow">
            <div className="mb-6 flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Available Vehicles</h1>
              <span className="text-gray-500 dark:text-gray-400">{filteredCars.length} results</span>
            </div>

            {filteredCars.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCars.map(car => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white dark:bg-secondary rounded-2xl border border-gray-100 dark:border-gray-800">
                <CarCard className="w-16 h-16 text-gray-300 mx-auto mb-4 hidden" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No cars found</h3>
                <p className="text-gray-500 dark:text-gray-400">Try adjusting your filters or search term.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
