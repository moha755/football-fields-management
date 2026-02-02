// Mock Data for Football Pitch Booking System

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  totalBookings: number;
  outstandingBalance: number;
  notes?: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number; // in hours
  price: number;
  paidAmount: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  paymentStatus: 'paid' | 'partial' | 'unpaid';
  createdAt: string;
  notes?: string;
}

export interface Payment {
  id: string;
  bookingId: string;
  customerId: string;
  customerName: string;
  amount: number;
  method: 'cash' | 'card' | 'instapay';
  date: string;
  time: string;
  receiptNumber: string;
}

export interface PricingRule {
  id: string;
  type: 'weekday' | 'weekend' | 'peak' | 'night';
  pricePerHour: number;
  startTime?: string;
  endTime?: string;
  description: string;
}

export interface PitchSettings {
  name: string;
  openingTime: string;
  closingTime: string;
  slotDuration: number; // in minutes
  facilities: string[];
  cancellationPolicy: string;
  depositPercentage: number;
  isOpen: boolean;
}

// Mock Customers
export const mockCustomers: Customer[] = [
  {
    id: 'c1',
    name: 'Ahmed Hassan',
    phone: '+20 100 123 4567',
    email: 'ahmed.hassan@email.com',
    totalBookings: 15,
    outstandingBalance: 0,
    createdAt: '2025-12-01',
  },
  {
    id: 'c2',
    name: 'Mohamed Ali',
    phone: '+20 111 234 5678',
    email: 'mohamed.ali@email.com',
    totalBookings: 8,
    outstandingBalance: 200,
    notes: 'Regular customer, prefers evening slots',
    createdAt: '2025-12-15',
  },
  {
    id: 'c3',
    name: 'Khaled Ibrahim',
    phone: '+20 122 345 6789',
    totalBookings: 22,
    outstandingBalance: 0,
    createdAt: '2025-11-20',
  },
  {
    id: 'c4',
    name: 'Omar Youssef',
    phone: '+20 101 456 7890',
    email: 'omar.youssef@email.com',
    totalBookings: 5,
    outstandingBalance: 150,
    createdAt: '2026-01-10',
  },
  {
    id: 'c5',
    name: 'Mahmoud Salah',
    phone: '+20 112 567 8901',
    totalBookings: 12,
    outstandingBalance: 0,
    createdAt: '2025-12-28',
  },
];

// Mock Bookings
export const mockBookings: Booking[] = [
  {
    id: 'b1',
    customerId: 'c1',
    customerName: 'Ahmed Hassan',
    customerPhone: '+20 100 123 4567',
    date: '2026-02-02',
    startTime: '10:00',
    endTime: '12:00',
    duration: 2,
    price: 400,
    paidAmount: 400,
    status: 'confirmed',
    paymentStatus: 'paid',
    createdAt: '2026-01-25',
  },
  {
    id: 'b2',
    customerId: 'c2',
    customerName: 'Mohamed Ali',
    customerPhone: '+20 111 234 5678',
    date: '2026-02-02',
    startTime: '14:00',
    endTime: '16:00',
    duration: 2,
    price: 400,
    paidAmount: 200,
    status: 'confirmed',
    paymentStatus: 'partial',
    createdAt: '2026-01-28',
  },
  {
    id: 'b3',
    customerId: 'c3',
    customerName: 'Khaled Ibrahim',
    customerPhone: '+20 122 345 6789',
    date: '2026-02-02',
    startTime: '18:00',
    endTime: '20:00',
    duration: 2,
    price: 500,
    paidAmount: 500,
    status: 'confirmed',
    paymentStatus: 'paid',
    createdAt: '2026-01-30',
  },
  {
    id: 'b4',
    customerId: 'c4',
    customerName: 'Omar Youssef',
    customerPhone: '+20 101 456 7890',
    date: '2026-02-02',
    startTime: '20:00',
    endTime: '22:00',
    duration: 2,
    price: 600,
    paidAmount: 300,
    status: 'pending',
    paymentStatus: 'partial',
    createdAt: '2026-02-01',
  },
  {
    id: 'b5',
    customerId: 'c5',
    customerName: 'Mahmoud Salah',
    customerPhone: '+20 112 567 8901',
    date: '2026-02-03',
    startTime: '16:00',
    endTime: '18:00',
    duration: 2,
    price: 400,
    paidAmount: 0,
    status: 'pending',
    paymentStatus: 'unpaid',
    createdAt: '2026-02-02',
  },
  {
    id: 'b6',
    customerId: 'c1',
    customerName: 'Ahmed Hassan',
    customerPhone: '+20 100 123 4567',
    date: '2026-02-03',
    startTime: '10:00',
    endTime: '11:00',
    duration: 1,
    price: 200,
    paidAmount: 200,
    status: 'confirmed',
    paymentStatus: 'paid',
    createdAt: '2026-02-01',
  },
  {
    id: 'b7',
    customerId: 'c2',
    customerName: 'Mohamed Ali',
    customerPhone: '+20 111 234 5678',
    date: '2026-02-04',
    startTime: '19:00',
    endTime: '21:00',
    duration: 2,
    price: 500,
    paidAmount: 500,
    status: 'confirmed',
    paymentStatus: 'paid',
    createdAt: '2026-02-01',
  },
];

// Mock Payments
export const mockPayments: Payment[] = [
  {
    id: 'p1',
    bookingId: 'b1',
    customerId: 'c1',
    customerName: 'Ahmed Hassan',
    amount: 400,
    method: 'cash',
    date: '2026-02-02',
    time: '10:00',
    receiptNumber: 'RCP-001',
  },
  {
    id: 'p2',
    bookingId: 'b2',
    customerId: 'c2',
    customerName: 'Mohamed Ali',
    amount: 200,
    method: 'instapay',
    date: '2026-02-02',
    time: '14:00',
    receiptNumber: 'RCP-002',
  },
  {
    id: 'p3',
    bookingId: 'b3',
    customerId: 'c3',
    customerName: 'Khaled Ibrahim',
    amount: 500,
    method: 'card',
    date: '2026-02-02',
    time: '18:00',
    receiptNumber: 'RCP-003',
  },
  {
    id: 'p4',
    bookingId: 'b4',
    customerId: 'c4',
    customerName: 'Omar Youssef',
    amount: 300,
    method: 'cash',
    date: '2026-02-02',
    time: '20:00',
    receiptNumber: 'RCP-004',
  },
  {
    id: 'p5',
    bookingId: 'b6',
    customerId: 'c1',
    customerName: 'Ahmed Hassan',
    amount: 200,
    method: 'cash',
    date: '2026-02-03',
    time: '10:00',
    receiptNumber: 'RCP-005',
  },
  {
    id: 'p6',
    bookingId: 'b7',
    customerId: 'c2',
    customerName: 'Mohamed Ali',
    amount: 500,
    method: 'card',
    date: '2026-02-04',
    time: '19:00',
    receiptNumber: 'RCP-006',
  },
];

// Mock Pricing Rules
export const mockPricingRules: PricingRule[] = [
  {
    id: 'pr1',
    type: 'weekday',
    pricePerHour: 200,
    description: 'Sunday to Thursday (Regular hours)',
  },
  {
    id: 'pr2',
    type: 'weekend',
    pricePerHour: 250,
    description: 'Friday and Saturday',
  },
  {
    id: 'pr3',
    type: 'peak',
    pricePerHour: 250,
    startTime: '17:00',
    endTime: '22:00',
    description: 'Peak hours (5 PM - 10 PM)',
  },
  {
    id: 'pr4',
    type: 'night',
    pricePerHour: 300,
    startTime: '22:00',
    endTime: '02:00',
    description: 'Night hours (10 PM - 2 AM)',
  },
];

// Mock Pitch Settings
export const mockPitchSettings: PitchSettings = {
  name: 'Champions Football Pitch',
  openingTime: '08:00',
  closingTime: '02:00',
  slotDuration: 60,
  facilities: [
    'Changing Rooms',
    'Showers',
    'Parking',
    'Floodlights',
    'Water & Refreshments',
    'First Aid Kit',
  ],
  cancellationPolicy:
    'Free cancellation up to 24 hours before booking. 50% refund for cancellations within 24 hours.',
  depositPercentage: 50,
  isOpen: true,
};

// Helper functions
export function getCustomerById(id: string): Customer | undefined {
  return mockCustomers.find((c) => c.id === id);
}

export function getBookingById(id: string): Booking | undefined {
  return mockBookings.find((b) => b.id === id);
}

export function getBookingsByDate(date: string): Booking[] {
  return mockBookings.filter((b) => b.date === date);
}

export function getBookingsByCustomerId(customerId: string): Booking[] {
  return mockBookings.filter((b) => b.customerId === customerId);
}

export function getPaymentsByBookingId(bookingId: string): Payment[] {
  return mockPayments.filter((p) => p.bookingId === bookingId);
}

export function getTodayBookings(): Booking[] {
  const today = '2026-02-02'; // Mock today's date
  return getBookingsByDate(today);
}

export function getTodayRevenue(): number {
  const todayPayments = mockPayments.filter((p) => p.date === '2026-02-02');
  return todayPayments.reduce((sum, p) => sum + p.amount, 0);
}

export function getTotalOutstanding(): number {
  return mockCustomers.reduce((sum, c) => sum + c.outstandingBalance, 0);
}
