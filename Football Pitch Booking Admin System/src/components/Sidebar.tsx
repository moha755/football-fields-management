import {
  LayoutDashboard,
  Calendar,
  PlusCircle,
  Users,
  Wallet,
  DollarSign,
  Settings,
  FileText,
  MessageSquare,
  Circle,
} from 'lucide-react';
import { mockPitchSettings } from '../data/mockData';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'new-booking', label: 'New Booking', icon: PlusCircle },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'payments', label: 'Payments & Wallet', icon: Wallet },
    { id: 'pricing', label: 'Pricing & Offers', icon: DollarSign },
    { id: 'settings', label: 'Pitch Settings', icon: Settings },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'notifications', label: 'Notifications', icon: MessageSquare },
  ];

  return (
    <div className="w-64 bg-[#064e3b] text-white h-screen fixed left-0 top-0 flex flex-col shadow-xl">
      {/* Logo and Pitch Name */}
      <div className="p-6 border-b border-emerald-700">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Circle className="w-8 h-8" fill="white" />
          </div>
          <div>
            <h2 className="font-bold text-lg">{mockPitchSettings.name}</h2>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${
              mockPitchSettings.isOpen ? 'bg-emerald-400' : 'bg-red-400'
            }`}
          />
          <span className="text-sm">{mockPitchSettings.isOpen ? 'Open' : 'Closed'}</span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto py-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-colors ${
                isActive
                  ? 'bg-emerald-700 text-white border-l-4 border-emerald-400'
                  : 'text-emerald-100 hover:bg-emerald-800'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-emerald-700 text-xs text-emerald-200">
        <p>© 2026 Football Pitch Management</p>
      </div>
    </div>
  );
}
