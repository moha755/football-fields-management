import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { mockBookings, Booking, mockPitchSettings } from '../../data/mockData';
import { BookingCard } from '../BookingCard';
import { Calendar as CalendarIcon, Clock, Filter } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

interface BookingsPageProps {
  selectedDate: string;
  onBookingClick: (booking: Booking) => void;
}

export function BookingsPage({ selectedDate, onBookingClick }: BookingsPageProps) {
  const [view, setView] = useState<'timeline' | 'calendar'>('timeline');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [paymentFilter, setPaymentFilter] = useState<string>('all');

  // Generate time slots from opening to closing time
  const generateTimeSlots = () => {
    const slots: string[] = [];
    const [openHour] = mockPitchSettings.openingTime.split(':').map(Number);
    const [closeHour] = mockPitchSettings.closingTime.split(':').map(Number);
    
    let currentHour = openHour;
    while (currentHour < (closeHour > openHour ? closeHour : 24)) {
      slots.push(`${currentHour.toString().padStart(2, '0')}:00`);
      currentHour++;
    }
    if (closeHour < openHour) {
      for (let h = 0; h < closeHour; h++) {
        slots.push(`${h.toString().padStart(2, '0')}:00`);
      }
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  // Filter bookings
  const filteredBookings = mockBookings
    .filter((b) => b.date === selectedDate)
    .filter((b) => statusFilter === 'all' || b.status === statusFilter)
    .filter((b) => paymentFilter === 'all' || b.paymentStatus === paymentFilter);

  // Get booking for a specific time slot
  const getBookingForSlot = (time: string) => {
    return filteredBookings.find((b) => {
      const bookingStartHour = parseInt(b.startTime.split(':')[0]);
      const slotHour = parseInt(time.split(':')[0]);
      const bookingEndHour = parseInt(b.endTime.split(':')[0]);
      return slotHour >= bookingStartHour && slotHour < bookingEndHour;
    });
  };

  // Generate calendar days (current month)
  const generateCalendarDays = () => {
    const days: { date: string; bookings: number; revenue: number }[] = [];
    for (let i = 1; i <= 28; i++) {
      const date = `2026-02-${i.toString().padStart(2, '0')}`;
      const dayBookings = mockBookings.filter((b) => b.date === date);
      const revenue = dayBookings.reduce((sum, b) => sum + b.paidAmount, 0);
      days.push({ date, bookings: dayBookings.length, revenue });
    }
    return days;
  };

  const calendarDays = generateCalendarDays();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-emerald-800">Bookings Management</h1>
          <p className="text-emerald-600">View and manage all pitch bookings</p>
        </div>
        <Tabs value={view} onValueChange={(v) => setView(v as 'timeline' | 'calendar')}>
          <TabsList className="bg-emerald-100">
            <TabsTrigger value="timeline" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
              <Clock className="w-4 h-4 mr-2" />
              Timeline
            </TabsTrigger>
            <TabsTrigger value="calendar" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
              <CalendarIcon className="w-4 h-4 mr-2" />
              Calendar
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Filters */}
      <Card className="border-emerald-200">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <Filter className="w-5 h-5 text-emerald-600" />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={paymentFilter} onValueChange={setPaymentFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by payment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Payments</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="partial">Partial</SelectItem>
                <SelectItem value="unpaid">Unpaid</SelectItem>
              </SelectContent>
            </Select>
            <div className="ml-auto">
              <Badge variant="outline" className="text-emerald-700 border-emerald-300">
                {filteredBookings.length} bookings found
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timeline View */}
      {view === 'timeline' && (
        <Card className="border-emerald-200">
          <CardHeader className="bg-emerald-50">
            <CardTitle>Timeline - {selectedDate}</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-2">
              {timeSlots.map((slot) => {
                const booking = getBookingForSlot(slot);
                const isStartSlot = booking && booking.startTime === slot;
                
                if (booking && isStartSlot) {
                  const duration = parseInt(booking.endTime.split(':')[0]) - parseInt(booking.startTime.split(':')[0]);
                  return (
                    <div key={slot} className="flex items-start gap-4">
                      <div className="w-20 text-sm font-semibold text-emerald-700 pt-2">{slot}</div>
                      <div className="flex-1" style={{ height: `${duration * 80}px` }}>
                        <BookingCard booking={booking} onClick={() => onBookingClick(booking)} />
                      </div>
                    </div>
                  );
                }
                
                if (!booking || isStartSlot) {
                  return (
                    <div key={slot} className="flex items-start gap-4 h-20">
                      <div className="w-20 text-sm font-semibold text-emerald-700">{slot}</div>
                      <div className="flex-1 border-2 border-dashed border-emerald-200 rounded-lg bg-emerald-50/30 flex items-center justify-center text-emerald-400">
                        Available
                      </div>
                    </div>
                  );
                }
                
                return null;
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Calendar View */}
      {view === 'calendar' && (
        <Card className="border-emerald-200">
          <CardHeader className="bg-emerald-50">
            <CardTitle>Calendar - February 2026</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-7 gap-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center font-semibold text-emerald-700 py-2">
                  {day}
                </div>
              ))}
              {calendarDays.map((day) => (
                <div
                  key={day.date}
                  className={`border rounded-lg p-3 min-h-24 ${
                    day.date === selectedDate
                      ? 'bg-emerald-100 border-emerald-500 border-2'
                      : 'bg-white border-emerald-200'
                  } hover:shadow-md transition-shadow cursor-pointer`}
                >
                  <div className="text-sm font-semibold text-emerald-800 mb-2">
                    {parseInt(day.date.split('-')[2])}
                  </div>
                  {day.bookings > 0 && (
                    <div className="space-y-1">
                      <Badge className="bg-emerald-600 text-white text-xs">
                        {day.bookings} bookings
                      </Badge>
                      <div className="text-xs text-emerald-700 font-semibold">
                        {day.revenue} EGP
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
