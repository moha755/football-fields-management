import { Search, Bell, User, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface HeaderProps {
  onNewBooking: () => void;
  selectedDate: string;
  onDateChange: (date: string) => void;
}

export function Header({ onNewBooking, selectedDate, onDateChange }: HeaderProps) {
  return (
    <header className="bg-white border-b border-emerald-200 px-6 py-4 ml-64 sticky top-0 z-10 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Date Picker and Search */}
        <div className="flex items-center gap-4 flex-1">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => onDateChange(e.target.value)}
            className="px-4 py-2 border border-emerald-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search bookings, customers..."
              className="pl-10 bg-gray-50 border-emerald-200"
            />
          </div>
        </div>

        {/* Quick Actions and Profile */}
        <div className="flex items-center gap-3">
          <Button onClick={onNewBooking} className="bg-emerald-600 hover:bg-emerald-700">
            <Plus className="w-4 h-4 mr-2" />
            New Booking
          </Button>

          <Button variant="outline" size="icon" className="relative border-emerald-300">
            <Bell className="w-5 h-5 text-emerald-700" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
              3
            </span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="border-emerald-300">
                <User className="w-5 h-5 text-emerald-700" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Admin Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile Settings</DropdownMenuItem>
              <DropdownMenuItem>Change Password</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600">Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
