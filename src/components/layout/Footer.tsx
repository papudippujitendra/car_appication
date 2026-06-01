import { Car, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white dark:bg-secondary border-t border-gray-100 dark:border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Car className="h-8 w-8 text-primary-600" />
              <span className="font-bold text-xl text-gray-900 dark:text-white">CarShare</span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Rent the perfect car anywhere, anytime. Join the largest peer-to-peer car sharing marketplace.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Top Locations</h3>
            <ul className="space-y-3 text-gray-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-primary-600">New York</a></li>
              <li><a href="#" className="hover:text-primary-600">Los Angeles</a></li>
              <li><a href="#" className="hover:text-primary-600">Chicago</a></li>
              <li><a href="#" className="hover:text-primary-600">Miami</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Explore</h3>
            <ul className="space-y-3 text-gray-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-primary-600">Book a car</a></li>
              <li><a href="#" className="hover:text-primary-600">List your car</a></li>
              <li><a href="#" className="hover:text-primary-600">Trust & Safety</a></li>
              <li><a href="#" className="hover:text-primary-600">Help Center</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Company</h3>
            <ul className="space-y-3 text-gray-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-primary-600">About us</a></li>
              <li><a href="#" className="hover:text-primary-600">Careers</a></li>
              <li><a href="#" className="hover:text-primary-600">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-600">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 dark:border-gray-800 text-center text-gray-400 dark:text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} CarShare Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
