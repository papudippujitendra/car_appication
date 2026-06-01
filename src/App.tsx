import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Landing } from './pages/Landing';
import { BrowseCars } from './pages/BrowseCars';
import { CarDetails } from './pages/CarDetails';
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { DashboardHome } from './pages/dashboard/DashboardHome';
import { AddVehicle } from './pages/dashboard/AddVehicle';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/browse" element={<BrowseCars />} />
          <Route path="/cars/:id" element={<CarDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="vehicles" element={<div className="p-8 text-2xl font-bold">My Vehicles</div>} />
          <Route path="add-vehicle" element={<AddVehicle />} />
          <Route path="bookings" element={<div className="p-8 text-2xl font-bold">Bookings</div>} />
          <Route path="settings" element={<div className="p-8 text-2xl font-bold">Settings</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
