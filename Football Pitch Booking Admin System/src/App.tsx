import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/pages/Dashboard';
import { BookingsPage } from './components/pages/BookingsPage';
import { NewBookingPage } from './components/pages/NewBookingPage';
import { CustomersPage } from './components/pages/CustomersPage';
import { PaymentsPage } from './components/pages/PaymentsPage';
import { PricingPage } from './components/pages/PricingPage';
import { SettingsPage } from './components/pages/SettingsPage';
import { ReportsPage } from './components/pages/ReportsPage';
import { NotificationsPage } from './components/pages/NotificationsPage';
import { BookingDetailsDrawer } from './components/BookingDetailsDrawer';
import { Toaster } from './components/ui/sonner';
import { Booking } from './data/mockData';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedDate, setSelectedDate] = useState('2026-02-02');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showBookingDetails, setShowBookingDetails] = useState(false);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const handleNewBooking = () => {
    setCurrentPage('new-booking');
  };

  const handleBookingClick = (booking: Booking) => {
    setSelectedBooking(booking);
    setShowBookingDetails(true);
  };

  const handleBookingCreated = () => {
    setCurrentPage('bookings');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onBookingClick={handleBookingClick} />;
      case 'bookings':
        return (
          <BookingsPage
            selectedDate={selectedDate}
            onBookingClick={handleBookingClick}
          />
        );
      case 'new-booking':
        return <NewBookingPage onBookingCreated={handleBookingCreated} />;
      case 'customers':
        return <CustomersPage />;
      case 'payments':
        return <PaymentsPage />;
      case 'pricing':
        return <PricingPage />;
      case 'settings':
        return <SettingsPage />;
      case 'reports':
        return <ReportsPage />;
      case 'notifications':
        return <NotificationsPage />;
      default:
        return <Dashboard onBookingClick={handleBookingClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />
      <div className="ml-64">
        <Header
          onNewBooking={handleNewBooking}
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
        />
        <main className="p-6">{renderPage()}</main>
      </div>
      <BookingDetailsDrawer
        booking={selectedBooking}
        open={showBookingDetails}
        onClose={() => setShowBookingDetails(false)}
      />
      <Toaster position="top-right" />
    </div>
  );
}
