import { Outlet, Link, useLocation } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { 
  LayoutDashboard, 
  Car, 
  PlusCircle, 
  CalendarCheck, 
  Wallet, 
  Star, 
  Settings 
} from 'lucide-react';

const sidebarLinks = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'My Vehicles', path: '/dashboard/vehicles', icon: Car },
  { name: 'Add Vehicle', path: '/dashboard/add-vehicle', icon: PlusCircle },
  { name: 'Bookings', path: '/dashboard/bookings', icon: CalendarCheck },
  { name: 'Earnings', path: '/dashboard/earnings', icon: Wallet },
  { name: 'Reviews', path: '/dashboard/reviews', icon: Star },
  { name: 'Settings', path: '/dashboard/settings', icon: Settings },
];

export const DashboardLayout = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      <div className="flex-grow flex max-w-7xl w-full mx-auto">
        
        {/* Sidebar */}
        <aside className="w-64 flex-shrink-0 hidden md:block border-r border-gray-200 dark:border-gray-800 py-8 px-4">
          <nav className="space-y-1">
            {sidebarLinks.map((link) => {
              const isActive = location.pathname === link.path;
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                    isActive 
                      ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400' 
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-grow p-4 md:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
