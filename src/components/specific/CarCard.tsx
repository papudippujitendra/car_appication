import { Link } from 'react-router-dom';
import { MapPin, Star, Users, Fuel, Settings2 } from 'lucide-react';
import { Car as CarType } from '../../types';

interface CarCardProps {
  car: CarType;
}

export const CarCard = ({ car }: CarCardProps) => {
  return (
    <div className="glass-card rounded-2xl overflow-hidden group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-secondary/90">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={car.images[0]} 
          alt={car.model} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1 shadow-sm">
          <Star className="w-4 h-4 text-accent fill-accent" />
          {car.rating.toFixed(1)}
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 line-clamp-1">{car.brand} {car.model}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{car.year}</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-primary-600 dark:text-primary-400">${car.pricePerDay}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">/day</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{car.seats}</span>
          </div>
          <div className="flex items-center gap-1">
            <Fuel className="w-4 h-4" />
            <span>{car.fuelType}</span>
          </div>
          <div className="flex items-center gap-1">
            <Settings2 className="w-4 h-4" />
            <span>{car.transmission === 'Automatic' ? 'Auto' : 'Manual'}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-5">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span className="truncate">{car.location.city}, {car.location.state}</span>
        </div>

        <Link 
          to={`/cars/${car.id}`}
          className="block w-full py-3 text-center bg-primary-50 hover:bg-primary-600 text-primary-700 hover:text-white dark:bg-primary-900/30 dark:text-primary-400 dark:hover:bg-primary-600 dark:hover:text-white rounded-xl font-medium transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};
