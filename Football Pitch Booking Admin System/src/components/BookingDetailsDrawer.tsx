import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Separator } from './ui/separator';
import { Booking, getCustomerById } from '../data/mockData';
import {
  User,
  Phone,
  Calendar,
  Clock,
  DollarSign,
  Edit,
  X,
  Send,
  Printer,
  AlertCircle,
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface BookingDetailsDrawerProps {
  booking: Booking | null;
  open: boolean;
  onClose: () => void;
}

export function BookingDetailsDrawer({ booking, open, onClose }: BookingDetailsDrawerProps) {
  if (!booking) return null;

  const customer = getCustomerById(booking.customerId);
  const remainingAmount = booking.price - booking.paidAmount;

  const handleEdit = () => {
    toast.info('Edit booking functionality');
  };

  const handleCancel = () => {
    toast.success('Booking cancelled');
    onClose();
  };

  const handleAddPayment = () => {
    toast.success('Payment added');
  };

  const handleSendReminder = () => {
    toast.success('Reminder sent to customer');
  };

  const handlePrintReceipt = () => {
    toast.info('Printing receipt...');
  };

  const statusColors = {
    confirmed: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    cancelled: 'bg-red-100 text-red-800 border-red-300',
  };

  const paymentStatusColors = {
    paid: 'bg-emerald-600',
    partial: 'bg-yellow-600',
    unpaid: 'bg-red-600',
  };

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            <span>Booking Details</span>
            <div className="flex gap-2">
              <Badge className={statusColors[booking.status]}>{booking.status}</Badge>
              <Badge className={paymentStatusColors[booking.paymentStatus]}>
                {booking.paymentStatus}
              </Badge>
            </div>
          </SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Customer Information */}
          <div>
            <h3 className="font-semibold text-emerald-800 mb-3 flex items-center gap-2">
              <User className="w-5 h-5" />
              Customer Information
            </h3>
            <div className="space-y-2 bg-emerald-50 p-4 rounded-lg border border-emerald-200">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Name:</span>
                <span className="font-semibold">{booking.customerName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Phone:</span>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <span className="font-semibold">{booking.customerPhone}</span>
                </div>
              </div>
              {customer?.email && (
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Email:</span>
                  <span className="font-semibold">{customer.email}</span>
                </div>
              )}
              {customer && (
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Bookings:</span>
                  <Badge variant="outline" className="border-emerald-300">
                    {customer.totalBookings}
                  </Badge>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Booking Information */}
          <div>
            <h3 className="font-semibold text-emerald-800 mb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Booking Details
            </h3>
            <div className="space-y-2 bg-emerald-50 p-4 rounded-lg border border-emerald-200">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Date:</span>
                <span className="font-semibold">{booking.date}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Time:</span>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span className="font-semibold">
                    {booking.startTime} - {booking.endTime}
                  </span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Duration:</span>
                <span className="font-semibold">{booking.duration} hour(s)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Booked on:</span>
                <span className="font-semibold">{booking.createdAt}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Payment Information */}
          <div>
            <h3 className="font-semibold text-emerald-800 mb-3 flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Payment Breakdown
            </h3>
            <div className="space-y-3">
              <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200 space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Price:</span>
                  <span className="font-semibold">{booking.price} EGP</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Paid Amount:</span>
                  <span className="font-semibold text-emerald-700">{booking.paidAmount} EGP</span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Remaining:</span>
                  <span
                    className={`text-xl font-bold ${
                      remainingAmount > 0 ? 'text-red-600' : 'text-emerald-700'
                    }`}
                  >
                    {remainingAmount} EGP
                  </span>
                </div>
              </div>

              {remainingAmount > 0 && (
                <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-300 flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-700 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-yellow-800">Payment Required</p>
                    <p className="text-xs text-yellow-700">
                      Customer has an outstanding balance of {remainingAmount} EGP
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {booking.notes && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold text-emerald-800 mb-2">Notes</h3>
                <p className="text-sm text-gray-700 bg-yellow-50 p-3 rounded border border-yellow-200">
                  {booking.notes}
                </p>
              </div>
            </>
          )}

          <Separator />

          {/* Actions */}
          <div className="space-y-2">
            <h3 className="font-semibold text-emerald-800 mb-3">Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                onClick={handleEdit}
                className="border-emerald-300 w-full"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
              <Button
                variant="outline"
                onClick={handleAddPayment}
                className="border-emerald-300 w-full"
                disabled={remainingAmount === 0}
              >
                <DollarSign className="w-4 h-4 mr-2" />
                Add Payment
              </Button>
              <Button
                variant="outline"
                onClick={handleSendReminder}
                className="border-emerald-300 w-full"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Reminder
              </Button>
              <Button
                variant="outline"
                onClick={handlePrintReceipt}
                className="border-emerald-300 w-full"
              >
                <Printer className="w-4 h-4 mr-2" />
                Print Receipt
              </Button>
            </div>
            <Button
              variant="outline"
              onClick={handleCancel}
              className="w-full border-red-300 text-red-600 hover:bg-red-50"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel Booking
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
