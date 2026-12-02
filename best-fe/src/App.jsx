import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import DesktopLayout from './components/desktop/DesktopLayout';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import FloatingButtons from './components/FloatingButtons';
import MobileBottomNav from './components/MobileBottomNav';
import { BookingProvider } from './context/BookingContext';

const AppContent = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    if (window.gtag) {
      window.gtag('config', 'AW-18225094695', {
        page_path: location.pathname + location.search,
      });
    }
  }, [location]);

  // Dynamic Route Titles
  useEffect(() => {
    const routeTitles = {
      '/': 'MADURAI BEST TAXI TRAVEL | Best Taxi Service in Madurai & Outstation Cabs',
      '/about': 'About Us | MADURAI BEST TAXI TRAVEL | Trusted Cab Operator in Palanganatham',
      '/vehicles': 'Our Fleet - Innova Crysta, Etios & Tempo Travellers | MADURAI BEST TAXI TRAVEL',
      '/packages': 'South India Tour Packages | MADURAI BEST TAXI TRAVEL',
      '/gallery': 'Travel Memories & Fleet Gallery | MADURAI BEST TAXI TRAVEL',
      '/contact': 'Contact Us 24/7 | MADURAI BEST TAXI TRAVEL | Palanganatham, Madurai',
      '/privacy-policy': 'Privacy Policy | MADURAI BEST TAXI TRAVEL',
      '/terms-and-conditions': 'Terms & Conditions | MADURAI BEST TAXI TRAVEL',
      '/blog': 'Travel Guides & Tips | MADURAI BEST TAXI TRAVEL',
      '/madurai-taxi-service': 'Madurai Taxi Service & 24/7 Cab Booking | MADURAI BEST TAXI TRAVEL',
      '/madurai-airport-taxi': 'Madurai Airport Taxi & Transfers | MADURAI BEST TAXI TRAVEL',
      '/madurai-tour-packages': 'Best Madurai Tour Packages | MADURAI BEST TAXI TRAVEL',
      '/madurai-to-rameswaram-taxi': 'Madurai to Rameswaram Taxi & Cabs | MADURAI BEST TAXI TRAVEL',
      '/madurai-to-kodaikanal-taxi': 'Madurai to Kodaikanal Taxi Service | MADURAI BEST TAXI TRAVEL',
      '/tempo-traveller-rental-madurai': 'Tempo Traveller Rental in Madurai | MADURAI BEST TAXI TRAVEL',
      '/madurai-outstation-taxi': 'Madurai Outstation Taxi Service | One-Way & Round Trip Cabs | MADURAI BEST TAXI TRAVEL',
      '/madurai-local-sightseeing': 'Madurai Local Sightseeing Taxi | Meenakshi Temple & City Tours | MADURAI BEST TAXI TRAVEL',
      '/madurai-one-way-taxi': 'Madurai One Way Taxi & Drop Cabs | Save on Return Fare | MADURAI BEST TAXI TRAVEL',
      '/madurai-round-trip-taxi': 'Madurai Round Trip Taxi & Holiday Tour Cabs | MADURAI BEST TAXI TRAVEL',
      '/innova-crysta-rental-madurai': 'Innova Crysta Rental in Madurai | 7 Seater Luxury Taxi | MADURAI BEST TAXI TRAVEL',
      '/family-tour-packages-madurai': 'Family Tour Packages from Madurai | South India Holidays | MADURAI BEST TAXI TRAVEL',
      '/madurai-to-kanyakumari-taxi': 'Madurai to Kanyakumari Taxi Service | Express NH44 Cabs | MADURAI BEST TAXI TRAVEL',
      '/madurai-to-thanjavur-taxi': 'Madurai to Thanjavur Taxi Service | Big Temple Cabs | MADURAI BEST TAXI TRAVEL',
      '/madurai-to-trichy-taxi': 'Madurai to Trichy Taxi Service | Airport & Srirangam Cabs | MADURAI BEST TAXI TRAVEL',
      '/madurai-to-chennai-taxi': 'Madurai to Chennai Taxi Service | Express GST Road Cabs | MADURAI BEST TAXI TRAVEL',
      '/madurai-to-tirunelveli-taxi': 'Madurai to Tirunelveli Taxi Service | Express NH44 Cabs | MADURAI BEST TAXI TRAVEL',
      '/madurai-to-palani-taxi': 'Madurai to Palani Taxi Service | Murugan Temple Pilgrimage Cabs | MADURAI BEST TAXI TRAVEL',
      '/madurai-to-munnar-taxi': 'Madurai to Munnar Taxi Service | Kerala Hill Station Cabs | MADURAI BEST TAXI TRAVEL',
      '/madurai-to-ooty-taxi': 'Madurai to Ooty Taxi Service | Nilgiris Hill Tour Cabs | MADURAI BEST TAXI TRAVEL'
    };

    if (location.pathname.startsWith('/blog/')) {
      const slug = location.pathname.replace('/blog/', '');
      const formattedTitle = slug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      document.title = `${formattedTitle} | MADURAI BEST TAXI TRAVEL`;
    } else {
      document.title = routeTitles[location.pathname] || routeTitles['/'];
    }
  }, [location.pathname]);

  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-sand-50 text-ink-900">
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    );
  }

  return (
    <BookingProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] btn btn-dark">
        Skip to content
      </a>
      <div className="min-h-screen flex flex-col bg-sand-50 text-ink-900 pb-0">
        <DesktopLayout />
        <FloatingButtons />
        <MobileBottomNav />
      </div>
    </BookingProvider>
  );
};

export default function App() {
  return <AppContent />;
}
