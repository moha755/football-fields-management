import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Clock, User, DollarSign } from 'lucide-react';
import { Booking } from '../data/mockData';

interface BookingCardProps {
  booking: Booking;
  onClick?: () => void;
}

export function BookingCard({ booking, onClick }: BookingCardProps) {
  const statusColors = {
    confirmed: 'bg-emerald-500',
    pending: 'bg-yellow-500',
    cancelled: 'bg-red-500',
  };

  const paymentStatusColors = {
    paid: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    partial: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    unpaid: 'bg-red-100 text-red-800 border-red-300',
  };

  return (
    <Card
      className={`${statusColors[booking.status]} border-0 cursor-pointer hover:opacity-90 transition-opacity`}
      onClick={onClick}
    >
      <CardContent className="p-4 text-white">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span className="font-semibold">{booking.customerName}</span>
          </div>
          <Badge className={paymentStatusColors[booking.paymentStatus]}>
            {booking.paymentStatus}
          </Badge>
        </div>
        <div className="flex items-center gap-2 text-sm mb-1">
          <Clock className="w-4 h-4" />
          <span>
            {booking.startTime} - {booking.endTime}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <DollarSign className="w-4 h-4" />
          <span>
            {booking.paidAmount} / {booking.price} EGP
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
