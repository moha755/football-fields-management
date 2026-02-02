import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { mockBookings, mockPayments } from '../../data/mockData';
import { FileText, Download, Printer, Calendar, TrendingUp, DollarSign } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export function ReportsPage() {
  const [startDate, setStartDate] = useState('2026-02-01');
  const [endDate, setEndDate] = useState('2026-02-28');

  // Calculate statistics
  const totalBookings = mockBookings.length;
  const totalRevenue = mockPayments.reduce((sum, p) => sum + p.amount, 0);
  const avgBookingValue = totalRevenue / totalBookings;

  // Mock data for charts
  const dailyRevenue = [
    { date: 'Feb 1', revenue: 800 },
    { date: 'Feb 2', revenue: 1700 },
    { date: 'Feb 3', revenue: 900 },
    { date: 'Feb 4', revenue: 500 },
    { date: 'Feb 5', revenue: 1200 },
    { date: 'Feb 6', revenue: 1800 },
    { date: 'Feb 7', revenue: 2100 },
  ];

  const bookingsByStatus = [
    { name: 'Confirmed', value: mockBookings.filter((b) => b.status === 'confirmed').length },
    { name: 'Pending', value: mockBookings.filter((b) => b.status === 'pending').length },
    { name: 'Cancelled', value: mockBookings.filter((b) => b.status === 'cancelled').length },
  ];

  const peakHours = [
    { hour: '08:00', bookings: 2 },
    { hour: '10:00', bookings: 3 },
    { hour: '14:00', bookings: 2 },
    { hour: '16:00', bookings: 1 },
    { hour: '18:00', bookings: 4 },
    { hour: '20:00', bookings: 3 },
    { hour: '22:00', bookings: 1 },
  ];

  const COLORS = ['#10b981', '#fbbf24', '#ef4444'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-emerald-800">Reports & Analytics</h1>
          <p className="text-emerald-600">View detailed business insights and reports</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-emerald-300">
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Date Range Filter */}
      <Card className="border-emerald-200">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <Calendar className="w-5 h-5 text-emerald-600" />
            <div className="flex items-center gap-2">
              <Label>From:</Label>
              <Input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-auto"
              />
            </div>
            <div className="flex items-center gap-2">
              <Label>To:</Label>
              <Input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-auto"
              />
            </div>
            <Button className="bg-emerald-600 hover:bg-emerald-700">Generate Report</Button>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-emerald-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Bookings</p>
                <h3 className="text-3xl font-bold text-emerald-700">{totalBookings}</h3>
              </div>
              <FileText className="w-10 h-10 text-emerald-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-emerald-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                <h3 className="text-3xl font-bold text-emerald-700">{totalRevenue} EGP</h3>
              </div>
              <DollarSign className="w-10 h-10 text-emerald-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-emerald-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg Booking Value</p>
                <h3 className="text-3xl font-bold text-emerald-700">{Math.round(avgBookingValue)} EGP</h3>
              </div>
              <TrendingUp className="w-10 h-10 text-emerald-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-emerald-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Growth Rate</p>
                <h3 className="text-3xl font-bold text-emerald-700">+15%</h3>
              </div>
              <TrendingUp className="w-10 h-10 text-emerald-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card className="border-emerald-200">
          <CardHeader className="bg-emerald-50">
            <CardTitle>Daily Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#d1fae5" />
                <XAxis dataKey="date" stroke="#047857" />
                <YAxis stroke="#047857" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#f0fdf4',
                    border: '1px solid #10b981',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ fill: '#047857', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Bookings by Status */}
        <Card className="border-emerald-200">
          <CardHeader className="bg-emerald-50">
            <CardTitle>Bookings by Status</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={bookingsByStatus}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {bookingsByStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Peak Hours Analysis */}
        <Card className="border-emerald-200 lg:col-span-2">
          <CardHeader className="bg-emerald-50">
            <CardTitle>Peak Hours Analysis</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={peakHours}>
                <CartesianGrid strokeDasharray="3 3" stroke="#d1fae5" />
                <XAxis dataKey="hour" stroke="#047857" />
                <YAxis stroke="#047857" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#f0fdf4',
                    border: '1px solid #10b981',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="bookings" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Customer Insights */}
      <Card className="border-emerald-200">
        <CardHeader className="bg-emerald-50">
          <CardTitle>Top Customers</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-3">
            {[
              { name: 'Ahmed Hassan', bookings: 15, revenue: 3000 },
              { name: 'Khaled Ibrahim', bookings: 22, revenue: 4400 },
              { name: 'Mahmoud Salah', bookings: 12, revenue: 2400 },
              { name: 'Mohamed Ali', bookings: 8, revenue: 1600 },
            ].map((customer, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg border border-emerald-200"
              >
                <div>
                  <p className="font-semibold text-emerald-900">{customer.name}</p>
                  <p className="text-sm text-emerald-700">{customer.bookings} bookings</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-emerald-700">{customer.revenue} EGP</p>
                  <p className="text-sm text-emerald-600">Total spent</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
