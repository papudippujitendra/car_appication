import { Search, MapPin, Calendar } from 'lucide-react';

export const SearchBar = () => {
  return (
    <div className="bg-white dark:bg-secondary p-4 rounded-2xl shadow-xl max-w-4xl mx-auto border border-gray-100 dark:border-gray-800">
      <form className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
          <MapPin className="w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="City, airport, or address" 
            className="bg-transparent border-none outline-none w-full text-gray-900 dark:text-white placeholder-gray-500"
          />
        </div>
        
        <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
          <Calendar className="w-5 h-5 text-gray-400" />
          <div className="flex items-center w-full gap-2">
            <input 
              type="date" 
              className="bg-transparent border-none outline-none w-full text-gray-900 dark:text-white text-sm"
            />
            <span className="text-gray-300 dark:text-gray-600">-</span>
            <input 
              type="date" 
              className="bg-transparent border-none outline-none w-full text-gray-900 dark:text-white text-sm"
            />
          </div>
        </div>

        <button 
          type="button" 
          className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
        >
          <Search className="w-5 h-5" />
          Search
        </button>
      </form>
    </div>
  );
};
