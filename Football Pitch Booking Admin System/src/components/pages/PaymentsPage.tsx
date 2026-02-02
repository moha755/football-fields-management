import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { mockPayments, mockBookings, getTodayRevenue } from '../../data/mockData';
import { Wallet, TrendingUp, DollarSign, CreditCard, Printer, Plus } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function PaymentsPage() {
  const [showCollectPayment, setShowCollectPayment] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState('');
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');

  const todayRevenue = getTodayRevenue();
  const weeklyRevenue = mockPayments
    .filter((p) => {
      const paymentDate = new Date(p.date);
      const now = new Date('2026-02-02');
      const weekAgo = new Date(now);
      weekAgo.setDate(now.getDate() - 7);
      return paymentDate >= weekAgo && paymentDate <= now;
    })
    .reduce((sum, p) => sum + p.amount, 0);

  const totalOutstanding = mockBookings.reduce(
    (sum, b) => sum + (b.price - b.paidAmount),
    0
  );

  const handleCollectPayment = () => {
    if (!selectedBooking || !paymentAmount) {
      toast.error('Please fill all fields');
      return;
    }
    toast.success('Payment collected successfully!');
    setShowCollectPayment(false);
    setSelectedBooking('');
    setPaymentAmount('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-emerald-800">Payments & Wallet</h1>
          <p className="text-emerald-600">Track payments and revenue</p>
        </div>
        <Dialog open={showCollectPayment} onOpenChange={setShowCollectPayment}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="w-4 h-4 mr-2" />
              Collect Payment
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Collect Payment</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Select Booking</Label>
                <Select value={selectedBooking} onValueChange={setSelectedBooking}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Choose booking" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockBookings
                      .filter((b) => b.paymentStatus !== 'paid')
                      .map((b) => (
                        <SelectItem key={b.id} value={b.id}>
                          {b.customerName} - {b.date} ({b.price - b.paidAmount} EGP remaining)
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Amount</Label>
                <Input
                  type="number"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Payment Method</Label>
                <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="card">Card</SelectItem>
                    <SelectItem value="instapay">InstaPay</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={handleCollectPayment}
                className="w-full bg-emerald-600 hover:bg-emerald-700"
              >
                Collect Payment
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Wallet Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-emerald-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Today's Revenue</p>
                <h3 className="text-3xl font-bold text-emerald-700">{todayRevenue} EGP</h3>
              </div>
              <DollarSign className="w-10 h-10 text-emerald-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-emerald-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Weekly Revenue</p>
                <h3 className="text-3xl font-bold text-emerald-700">{weeklyRevenue} EGP</h3>
              </div>
              <TrendingUp className="w-10 h-10 text-emerald-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-emerald-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Outstanding Balance</p>
                <h3 className="text-3xl font-bold text-red-600">{totalOutstanding} EGP</h3>
              </div>
              <Wallet className="w-10 h-10 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Methods Breakdown */}
      <Card className="border-emerald-200">
        <CardHeader className="bg-emerald-50">
          <CardTitle>Payment Methods Today</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-3 gap-4">
            {['cash', 'card', 'instapay'].map((method) => {
              const total = mockPayments
                .filter((p) => p.method === method && p.date === '2026-02-02')
                .reduce((sum, p) => sum + p.amount, 0);
              return (
                <div key={method} className="text-center p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                  <CreditCard className="w-8 h-8 mx-auto text-emerald-600 mb-2" />
                  <p className="text-sm text-emerald-700 capitalize mb-1">{method}</p>
                  <p className="text-2xl font-bold text-emerald-900">{total} EGP</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Payments Table */}
      <Card className="border-emerald-200">
        <CardHeader className="bg-emerald-50 flex flex-row items-center justify-between">
          <CardTitle>Recent Payments</CardTitle>
          <Button variant="outline" size="sm" className="border-emerald-300">
            <Printer className="w-4 h-4 mr-2" />
            Print Report
          </Button>
        </CardHeader>
        <CardContent className="p-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Receipt #</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPayments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-mono text-sm">{payment.receiptNumber}</TableCell>
                  <TableCell className="font-semibold">{payment.customerName}</TableCell>
                  <TableCell>{payment.date}</TableCell>
                  <TableCell>{payment.time}</TableCell>
                  <TableCell>
                    <span className="font-bold text-emerald-700">{payment.amount} EGP</span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        payment.method === 'cash'
                          ? 'bg-green-100 text-green-800'
                          : payment.method === 'card'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-purple-100 text-purple-800'
                      }
                    >
                      {payment.method}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline" className="border-emerald-300">
                      <Printer className="w-4 h-4 mr-2" />
                      Print
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
