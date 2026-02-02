import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { mockPricingRules, PricingRule } from '../../data/mockData';
import { DollarSign, Clock, Calendar, Moon, Plus, Edit, Trash } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function PricingPage() {
  const [rules] = useState<PricingRule[]>(mockPricingRules);
  const [depositPercentage, setDepositPercentage] = useState(50);

  const handleSavePricing = () => {
    toast.success('Pricing rules updated successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-emerald-800">Pricing & Offers</h1>
          <p className="text-emerald-600">Manage pricing rules and special offers</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Pricing Rule
        </Button>
      </div>

      {/* Pricing Rules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rules.map((rule) => {
          const icons = {
            weekday: Calendar,
            weekend: Calendar,
            peak: Clock,
            night: Moon,
          };
          const Icon = icons[rule.type];
          const colors = {
            weekday: 'bg-blue-50 border-blue-200',
            weekend: 'bg-purple-50 border-purple-200',
            peak: 'bg-orange-50 border-orange-200',
            night: 'bg-indigo-50 border-indigo-200',
          };

          return (
            <Card key={rule.id} className={`${colors[rule.type]} border-2`}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className="w-5 h-5" />
                    {rule.description}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-red-600">
                      <Trash className="w-4 h-4" />
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Price per Hour:</span>
                    <span className="text-2xl font-bold text-emerald-700">
                      {rule.pricePerHour} EGP
                    </span>
                  </div>
                  {rule.startTime && rule.endTime && (
                    <div className="flex justify-between items-center text-sm">
                      <span>Time Range:</span>
                      <span className="font-semibold">
                        {rule.startTime} - {rule.endTime}
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Deposit Settings */}
      <Card className="border-emerald-200">
        <CardHeader className="bg-emerald-50">
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-600" />
            Deposit Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div>
              <Label>Minimum Deposit Percentage</Label>
              <div className="flex items-center gap-4 mt-2">
                <Input
                  type="number"
                  value={depositPercentage}
                  onChange={(e) => setDepositPercentage(parseInt(e.target.value))}
                  className="w-32"
                  min="0"
                  max="100"
                />
                <span className="text-emerald-700 font-semibold">%</span>
                <span className="text-sm text-gray-600">
                  Customers must pay at least {depositPercentage}% when booking
                </span>
              </div>
            </div>
            <Button onClick={handleSavePricing} className="bg-emerald-600 hover:bg-emerald-700">
              Save Settings
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Special Offers */}
      <Card className="border-emerald-200">
        <CardHeader className="bg-emerald-50">
          <CardTitle>Special Offers & Discounts</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-lg">Early Bird Special</h4>
                <Badge className="bg-yellow-600">Active</Badge>
              </div>
              <p className="text-sm text-gray-700 mb-2">
                10% discount for bookings made 48 hours in advance
              </p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="border-yellow-400">
                  <Edit className="w-3 h-3 mr-2" />
                  Edit
                </Button>
                <Button size="sm" variant="outline" className="border-yellow-400">
                  Disable
                </Button>
              </div>
            </div>

            <div className="p-4 bg-emerald-50 border-2 border-emerald-300 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-lg">Loyalty Discount</h4>
                <Badge className="bg-emerald-600">Active</Badge>
              </div>
              <p className="text-sm text-gray-700 mb-2">
                5% off for customers with 10+ bookings
              </p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="border-emerald-400">
                  <Edit className="w-3 h-3 mr-2" />
                  Edit
                </Button>
                <Button size="sm" variant="outline" className="border-emerald-400">
                  Disable
                </Button>
              </div>
            </div>

            <Button variant="outline" className="w-full border-emerald-300">
              <Plus className="w-4 h-4 mr-2" />
              Create New Offer
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Pricing Calculator */}
      <Card className="border-emerald-200">
        <CardHeader className="bg-emerald-50">
          <CardTitle>Quick Price Calculator</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>Date</Label>
              <Input type="date" className="mt-1" />
            </div>
            <div>
              <Label>Start Time</Label>
              <Input type="time" className="mt-1" />
            </div>
            <div>
              <Label>Duration (hours)</Label>
              <Input type="number" defaultValue="1" className="mt-1" />
            </div>
          </div>
          <div className="mt-4 p-4 bg-emerald-100 rounded-lg border-2 border-emerald-300">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-emerald-800">Calculated Price:</span>
              <span className="text-3xl font-bold text-emerald-700">200 EGP</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}