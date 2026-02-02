import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Textarea } from '../ui/textarea';
import { mockCustomers, mockPitchSettings } from '../../data/mockData';
import { Calendar, Clock, DollarSign, User, CheckCircle, ArrowRight } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface NewBookingPageProps {
  onBookingCreated: () => void;
}

export function NewBookingPage({ onBookingCreated }: NewBookingPageProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '2026-02-02',
    startTime: '10:00',
    duration: 1,
    customerId: '',
    customerName: '',
    customerPhone: '',
    price: 200,
    paidAmount: 0,
    paymentMethod: 'cash',
    notes: '',
  });

  const durations = [1, 1.5, 2, 2.5, 3];

  const calculatePrice = (duration: number, time: string, date: string) => {
    // Simplified pricing logic
    const hour = parseInt(time.split(':')[0]);
    let basePrice = 200;
    
    // Weekend pricing
    const dayOfWeek = new Date(date).getDay();
    if (dayOfWeek === 5 || dayOfWeek === 6) {
      basePrice = 250;
    }
    
    // Peak hours
    if (hour >= 17 && hour < 22) {
      basePrice = 250;
    }
    
    // Night hours
    if (hour >= 22 || hour < 2) {
      basePrice = 300;
    }
    
    return basePrice * duration;
  };

  const handleDateTimeChange = (field: string, value: string | number) => {
    const updated = { ...formData, [field]: value };
    
    if (field === 'date' || field === 'startTime' || field === 'duration') {
      updated.price = calculatePrice(
        field === 'duration' ? (value as number) : formData.duration,
        field === 'startTime' ? (value as string) : formData.startTime,
        field === 'date' ? (value as string) : formData.date
      );
      updated.paidAmount = Math.floor(updated.price * (mockPitchSettings.depositPercentage / 100));
    }
    
    setFormData(updated);
  };

  const handleCustomerSelect = (customerId: string) => {
    const customer = mockCustomers.find((c) => c.id === customerId);
    if (customer) {
      setFormData({
        ...formData,
        customerId: customer.id,
        customerName: customer.name,
        customerPhone: customer.phone,
      });
    }
  };

  const handleSubmit = () => {
    if (!formData.customerName || !formData.customerPhone) {
      toast.error('Please complete all required fields');
      return;
    }
    
    toast.success('Booking created successfully!');
    onBookingCreated();
  };

  const endTime = () => {
    const [hours, minutes] = formData.startTime.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes + formData.duration * 60;
    const endHours = Math.floor(totalMinutes / 60) % 24;
    const endMinutes = totalMinutes % 60;
    return `${endHours.toString().padStart(2, '0')}:${endMinutes.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-emerald-800">Create New Booking</h1>
        <p className="text-emerald-600">Fill in the details to create a new pitch booking</p>
      </div>

      {/* Progress Steps */}
      <Card className="border-emerald-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            {[
              { num: 1, label: 'Date & Time', icon: Calendar },
              { num: 2, label: 'Customer', icon: User },
              { num: 3, label: 'Payment', icon: DollarSign },
              { num: 4, label: 'Confirm', icon: CheckCircle },
            ].map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={s.num} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        step >= s.num
                          ? 'bg-emerald-600 text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-sm mt-2 font-medium">{s.label}</span>
                  </div>
                  {idx < 3 && (
                    <div
                      className={`flex-1 h-1 mx-4 ${
                        step > s.num ? 'bg-emerald-600' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      <Card className="border-emerald-200">
        <CardHeader className="bg-emerald-50">
          <CardTitle>
            {step === 1 && 'Select Date & Time'}
            {step === 2 && 'Choose Customer'}
            {step === 3 && 'Payment Details'}
            {step === 4 && 'Confirmation'}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {/* Step 1: Date & Time */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Booking Date</Label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleDateTimeChange('date', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Start Time</Label>
                  <Input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => handleDateTimeChange('startTime', e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
              <div>
                <Label>Duration (hours)</Label>
                <Select
                  value={formData.duration.toString()}
                  onValueChange={(v) => handleDateTimeChange('duration', parseFloat(v))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {durations.map((d) => (
                      <SelectItem key={d} value={d.toString()}>
                        {d} hour{d > 1 ? 's' : ''}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-emerald-700">End Time</p>
                    <p className="text-lg font-bold text-emerald-900">{endTime()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-emerald-700">Calculated Price</p>
                    <p className="text-lg font-bold text-emerald-900">{formData.price} EGP</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Customer */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <Label>Select Existing Customer</Label>
                <Select value={formData.customerId} onValueChange={handleCustomerSelect}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Choose customer or create new" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockCustomers.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.name} - {c.phone}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-emerald-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-white px-2 text-emerald-600">Or create new customer</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Customer Name *</Label>
                  <Input
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    placeholder="Enter full name"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Phone Number *</Label>
                  <Input
                    value={formData.customerPhone}
                    onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                    placeholder="+20 XXX XXX XXXX"
                    className="mt-1"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-emerald-700">Total Price:</span>
                  <span className="text-2xl font-bold text-emerald-900">{formData.price} EGP</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Amount to Pay Now</Label>
                  <Input
                    type="number"
                    value={formData.paidAmount}
                    onChange={(e) =>
                      setFormData({ ...formData, paidAmount: parseFloat(e.target.value) })
                    }
                    max={formData.price}
                    className="mt-1"
                  />
                  <p className="text-xs text-emerald-600 mt-1">
                    Minimum deposit: {Math.floor(formData.price * 0.5)} EGP (50%)
                  </p>
                </div>
                <div>
                  <Label>Payment Method</Label>
                  <Select
                    value={formData.paymentMethod}
                    onValueChange={(v) => setFormData({ ...formData, paymentMethod: v })}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash">Cash</SelectItem>
                      <SelectItem value="card">Credit/Debit Card</SelectItem>
                      <SelectItem value="instapay">InstaPay</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Booking Notes (Optional)</Label>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Add any special notes or requirements..."
                  className="mt-1"
                  rows={3}
                />
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="bg-emerald-50 p-6 rounded-lg border-2 border-emerald-300">
                <h3 className="font-bold text-lg text-emerald-900 mb-4">Booking Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-emerald-700">Date:</span>
                    <span className="font-semibold">{formData.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-700">Time:</span>
                    <span className="font-semibold">
                      {formData.startTime} - {endTime()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-700">Duration:</span>
                    <span className="font-semibold">{formData.duration} hour(s)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-700">Customer:</span>
                    <span className="font-semibold">{formData.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-700">Phone:</span>
                    <span className="font-semibold">{formData.customerPhone}</span>
                  </div>
                  <hr className="border-emerald-300" />
                  <div className="flex justify-between text-lg">
                    <span className="text-emerald-700">Total Price:</span>
                    <span className="font-bold text-emerald-900">{formData.price} EGP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-700">Paid Now:</span>
                    <span className="font-bold text-emerald-900">{formData.paidAmount} EGP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-700">Remaining:</span>
                    <span className="font-bold text-red-600">
                      {formData.price - formData.paidAmount} EGP
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-6 pt-6 border-t">
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              disabled={step === 1}
              className="border-emerald-300"
            >
              Previous
            </Button>
            {step < 4 ? (
              <Button onClick={() => setStep(step + 1)} className="bg-emerald-600 hover:bg-emerald-700">
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} className="bg-emerald-600 hover:bg-emerald-700">
                <CheckCircle className="w-4 h-4 mr-2" />
                Create Booking
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Live Availability Preview */}
      <Card className="border-emerald-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-emerald-600" />
            Availability Check
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Badge className="bg-emerald-600">
            ✓ Selected time slot is available
          </Badge>
        </CardContent>
      </Card>
    </div>
  );
}
