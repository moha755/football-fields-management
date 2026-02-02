import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';
import { Checkbox } from '../ui/checkbox';
import { mockPitchSettings } from '../../data/mockData';
import { Settings, Clock, CheckSquare, FileText, Save } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function SettingsPage() {
  const [settings, setSettings] = useState(mockPitchSettings);

  const handleSaveSettings = () => {
    toast.success('Settings saved successfully!');
  };

  const toggleFacility = (facility: string) => {
    const updated = settings.facilities.includes(facility)
      ? settings.facilities.filter((f) => f !== facility)
      : [...settings.facilities, facility];
    setSettings({ ...settings, facilities: updated });
  };

  const allFacilities = [
    'Changing Rooms',
    'Showers',
    'Parking',
    'Floodlights',
    'Water & Refreshments',
    'First Aid Kit',
    'Lockers',
    'Spectator Seating',
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-emerald-800">Pitch Settings</h1>
          <p className="text-emerald-600">Configure your pitch and business settings</p>
        </div>
        <Button onClick={handleSaveSettings} className="bg-emerald-600 hover:bg-emerald-700">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      {/* Basic Information */}
      <Card className="border-emerald-200">
        <CardHeader className="bg-emerald-50">
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-emerald-600" />
            Basic Information
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div>
              <Label>Pitch Name</Label>
              <Input
                value={settings.name}
                onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                className="mt-1"
              />
            </div>
            <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg border border-emerald-200">
              <div>
                <p className="font-semibold">Pitch Status</p>
                <p className="text-sm text-gray-600">Control whether bookings are accepted</p>
              </div>
              <Switch
                checked={settings.isOpen}
                onCheckedChange={(checked) => setSettings({ ...settings, isOpen: checked })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Operating Hours */}
      <Card className="border-emerald-200">
        <CardHeader className="bg-emerald-50">
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-emerald-600" />
            Operating Hours
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Opening Time</Label>
              <Input
                type="time"
                value={settings.openingTime}
                onChange={(e) => setSettings({ ...settings, openingTime: e.target.value })}
                className="mt-1"
              />
            </div>
            <div>
              <Label>Closing Time</Label>
              <Input
                type="time"
                value={settings.closingTime}
                onChange={(e) => setSettings({ ...settings, closingTime: e.target.value })}
                className="mt-1"
              />
            </div>
            <div>
              <Label>Default Slot Duration (minutes)</Label>
              <Input
                type="number"
                value={settings.slotDuration}
                onChange={(e) =>
                  setSettings({ ...settings, slotDuration: parseInt(e.target.value) })
                }
                className="mt-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Facilities */}
      <Card className="border-emerald-200">
        <CardHeader className="bg-emerald-50">
          <CardTitle className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-emerald-600" />
            Available Facilities
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 gap-4">
            {allFacilities.map((facility) => (
              <div key={facility} className="flex items-center space-x-2">
                <Checkbox
                  id={facility}
                  checked={settings.facilities.includes(facility)}
                  onCheckedChange={() => toggleFacility(facility)}
                />
                <label
                  htmlFor={facility}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {facility}
                </label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Cancellation Policy */}
      <Card className="border-emerald-200">
        <CardHeader className="bg-emerald-50">
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-600" />
            Cancellation Policy
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div>
            <Label>Policy Text</Label>
            <Textarea
              value={settings.cancellationPolicy}
              onChange={(e) =>
                setSettings({ ...settings, cancellationPolicy: e.target.value })
              }
              className="mt-1"
              rows={4}
              placeholder="Enter your cancellation policy..."
            />
          </div>
        </CardContent>
      </Card>

      {/* Contact & Social */}
      <Card className="border-emerald-200">
        <CardHeader className="bg-emerald-50">
          <CardTitle>Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Phone Number</Label>
              <Input placeholder="+20 XXX XXX XXXX" className="mt-1" />
            </div>
            <div>
              <Label>Email</Label>
              <Input placeholder="info@pitch.com" className="mt-1" />
            </div>
            <div>
              <Label>WhatsApp Number</Label>
              <Input placeholder="+20 XXX XXX XXXX" className="mt-1" />
            </div>
            <div>
              <Label>Facebook Page</Label>
              <Input placeholder="facebook.com/yourpitch" className="mt-1" />
            </div>
            <div className="col-span-2">
              <Label>Address</Label>
              <Textarea placeholder="Enter full address..." className="mt-1" rows={2} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSaveSettings} className="bg-emerald-600 hover:bg-emerald-700">
          <Save className="w-4 h-4 mr-2" />
          Save All Changes
        </Button>
      </div>
    </div>
  );
}
