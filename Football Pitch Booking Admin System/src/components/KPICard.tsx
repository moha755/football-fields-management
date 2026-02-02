import { BookOpen, Calendar, DollarSign, TrendingUp } from 'lucide-react';
import { Card, CardContent } from './ui/card';

interface KPICardProps {
  title: string;
  value: string | number;
  icon: 'bookings' | 'revenue' | 'pending' | 'peak';
  trend?: string;
  className?: string;
}

export function KPICard({ title, value, icon, trend, className = '' }: KPICardProps) {
  const icons = {
    bookings: BookOpen,
    revenue: DollarSign,
    pending: Calendar,
    peak: TrendingUp,
  };

  const Icon = icons[icon];

  return (
    <Card className={`border-emerald-200 shadow-sm hover:shadow-md transition-shadow ${className}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">{title}</p>
            <h3 className="text-3xl font-bold text-emerald-700">{value}</h3>
            {trend && <p className="text-xs text-emerald-600 mt-1">{trend}</p>}
          </div>
          <div className="bg-emerald-100 p-3 rounded-lg">
            <Icon className="w-8 h-8 text-emerald-600" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
