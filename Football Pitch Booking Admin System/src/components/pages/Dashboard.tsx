import { KPICard } from '../KPICard';
import { BookingCard } from '../BookingCard';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { AlertCircle, TrendingUp, Clock } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { getTodayBookings, getTodayRevenue, getTotalOutstanding, Booking } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  onBookingClick: (booking: Booking) => void;
}

export function Dashboard({ onBookingClick }: DashboardProps) {
  const todayBookings = getTodayBookings();
  const todayRevenue = getTodayRevenue();
  const totalOutstanding = getTotalOutstanding();
  const peakHoursUsage = 75; // Mock percentage

  const pendingPayments = todayBookings.filter((b) => b.paymentStatus !== 'paid').length;

  // Mock chart data
  const revenueData = [
    { day: 'Mon', revenue: 1200 },
    { day: 'Tue', revenue: 1800 },
    { day: 'Wed', revenue: 1600 },
    { day: 'Thu', revenue: 2100 },
    { day: 'Fri', revenue: 2800 },
    { day: 'Sat', revenue: 3200 },
    { day: 'Sun', revenue: 2400 },
  ];

  const unpaidBookings = todayBookings.filter((b) => b.paymentStatus === 'unpaid');

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative h-64 rounded-xl overflow-hidden shadow-lg">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1764703666646-acc2f7d48857?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHBpdGNoJTIwc3RhZGl1bSUyMGdyZWVufGVufDF8fHx8MTc3MDA1MDk2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Football Pitch"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/80 to-transparent flex items-center">
          <div className="px-8 text-white">
            <h1 className="text-4xl font-bold mb-2">Welcome Back, Admin!</h1>
            <p className="text-xl">Monday, February 2, 2026</p>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Today's Bookings"
          value={todayBookings.length}
          icon="bookings"
          trend="+12% from yesterday"
        />
        <KPICard
          title="Today's Revenue"
          value={`${todayRevenue} EGP`}
          icon="revenue"
          trend="+8% from yesterday"
        />
        <KPICard title="Pending Payments" value={pendingPayments} icon="pending" />
        <KPICard
          title="Peak Hours Usage"
          value={`${peakHoursUsage}%`}
          icon="peak"
          trend="Excellent utilization"
        />
      </div>

      {/* Alerts Section */}
      {unpaidBookings.length > 0 && (
        <Alert className="border-red-300 bg-red-50">
          <AlertCircle className="h-4 w-4 text-red-600" />
          <AlertTitle className="text-red-800">Attention Required</AlertTitle>
          <AlertDescription className="text-red-700">
            You have {unpaidBookings.length} unpaid booking(s) for today. Please follow up with customers.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Timeline */}
        <Card className="border-emerald-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-emerald-600" />
              Today's Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todayBookings.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No bookings for today</p>
              ) : (
                todayBookings.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} onClick={() => onBookingClick(booking)} />
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Revenue Chart */}
        <Card className="border-emerald-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              Weekly Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#d1fae5" />
                <XAxis dataKey="day" stroke="#047857" />
                <YAxis stroke="#047857" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#f0fdf4',
                    border: '1px solid #10b981',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Bookings */}
      <Card className="border-emerald-200">
        <CardHeader>
          <CardTitle>Upcoming Bookings (Next 3 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { date: '2026-02-03', count: 3, revenue: 900 },
              { date: '2026-02-04', count: 5, revenue: 1500 },
              { date: '2026-02-05', count: 4, revenue: 1200 },
            ].map((day) => (
              <div
                key={day.date}
                className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg border border-emerald-200"
              >
                <div>
                  <p className="font-semibold text-emerald-900">{day.date}</p>
                  <p className="text-sm text-emerald-700">{day.count} bookings scheduled</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-emerald-700">{day.revenue} EGP</p>
                  <p className="text-sm text-emerald-600">Expected revenue</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
