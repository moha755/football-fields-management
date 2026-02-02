import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { MessageSquare, Send, Edit, Trash, Plus } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface MessageTemplate {
  id: string;
  name: string;
  type: 'confirmation' | 'reminder' | 'cancellation';
  message: string;
}

export function NotificationsPage() {
  const [templates] = useState<MessageTemplate[]>([
    {
      id: '1',
      name: 'Booking Confirmation',
      type: 'confirmation',
      message:
        'Hello {{customerName}}, your booking at {{pitchName}} is confirmed for {{date}} at {{time}}. Total: {{price}} EGP. See you soon!',
    },
    {
      id: '2',
      name: 'Payment Reminder',
      type: 'reminder',
      message:
        'Hi {{customerName}}, this is a reminder that you have an outstanding balance of {{amount}} EGP for your booking on {{date}}. Please pay before your session.',
    },
    {
      id: '3',
      name: 'Booking Cancellation',
      type: 'cancellation',
      message:
        'Dear {{customerName}}, your booking for {{date}} at {{time}} has been cancelled. Refund of {{refund}} EGP will be processed within 3-5 business days.',
    },
  ]);

  const [selectedTemplate, setSelectedTemplate] = useState<MessageTemplate | null>(null);
  const [previewMessage, setPreviewMessage] = useState('');

  const handlePreview = (template: MessageTemplate) => {
    setSelectedTemplate(template);
    const preview = template.message
      .replace('{{customerName}}', 'Ahmed Hassan')
      .replace('{{pitchName}}', 'Champions Football Pitch')
      .replace('{{date}}', '2026-02-05')
      .replace('{{time}}', '18:00')
      .replace('{{price}}', '400')
      .replace('{{amount}}', '200')
      .replace('{{refund}}', '300');
    setPreviewMessage(preview);
  };

  const handleSendTest = () => {
    toast.success('Test message sent successfully!');
  };

  const typeColors = {
    confirmation: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    reminder: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    cancellation: 'bg-red-100 text-red-800 border-red-300',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-emerald-800">Notifications & Templates</h1>
          <p className="text-emerald-600">Manage WhatsApp and SMS message templates</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700">
          <Plus className="w-4 h-4 mr-2" />
          New Template
        </Button>
      </div>

      {/* Message Templates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="font-semibold text-lg text-emerald-800">Message Templates</h3>
          {templates.map((template) => (
            <Card key={template.id} className="border-emerald-200">
              <CardHeader className="bg-emerald-50">
                <CardTitle className="flex items-center justify-between text-base">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    {template.name}
                  </div>
                  <Badge className={typeColors[template.type]}>{template.type}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <p className="text-sm text-gray-700 mb-4 bg-gray-50 p-3 rounded border">
                  {template.message}
                </p>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handlePreview(template)}
                    className="border-emerald-300"
                  >
                    Preview
                  </Button>
                  <Button size="sm" variant="outline" className="border-emerald-300">
                    <Edit className="w-3 h-3 mr-2" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" className="border-red-300 text-red-600">
                    <Trash className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Preview Panel */}
        <div>
          <h3 className="font-semibold text-lg text-emerald-800 mb-4">Preview & Test</h3>
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle>
                {selectedTemplate ? selectedTemplate.name : 'Select a template to preview'}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {selectedTemplate ? (
                <div className="space-y-4">
                  <div>
                    <Label>Preview Message</Label>
                    <div className="mt-2 p-4 bg-emerald-50 rounded-lg border-2 border-emerald-200 min-h-32">
                      <p className="text-sm">{previewMessage}</p>
                    </div>
                  </div>
                  <div>
                    <Label>Test Phone Number</Label>
                    <div className="flex gap-2 mt-1">
                      <input
                        type="tel"
                        placeholder="+20 XXX XXX XXXX"
                        className="flex-1 px-3 py-2 border border-emerald-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                      <Button onClick={handleSendTest} className="bg-emerald-600 hover:bg-emerald-700">
                        <Send className="w-4 h-4 mr-2" />
                        Send Test
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  <MessageSquare className="w-16 h-16 mx-auto mb-4" />
                  <p>Select a template from the left to preview</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Variables Guide */}
          <Card className="border-emerald-200 mt-4">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-base">Available Variables</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <code className="text-emerald-700">{'{{customerName}}'}</code>
                  <span className="text-gray-600">Customer's name</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <code className="text-emerald-700">{'{{pitchName}}'}</code>
                  <span className="text-gray-600">Pitch name</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <code className="text-emerald-700">{'{{date}}'}</code>
                  <span className="text-gray-600">Booking date</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <code className="text-emerald-700">{'{{time}}'}</code>
                  <span className="text-gray-600">Booking time</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <code className="text-emerald-700">{'{{price}}'}</code>
                  <span className="text-gray-600">Total price</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <code className="text-emerald-700">{'{{amount}}'}</code>
                  <span className="text-gray-600">Outstanding amount</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Notification Settings */}
      <Card className="border-emerald-200">
        <CardHeader className="bg-emerald-50">
          <CardTitle>Notification Settings</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg border border-emerald-200">
              <div>
                <p className="font-semibold">Auto-send Confirmation</p>
                <p className="text-sm text-gray-600">Automatically send booking confirmation after payment</p>
              </div>
              <Badge className="bg-emerald-600">Enabled</Badge>
            </div>
            <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg border border-emerald-200">
              <div>
                <p className="font-semibold">Payment Reminders</p>
                <p className="text-sm text-gray-600">Send reminders 24 hours before booking for unpaid amounts</p>
              </div>
              <Badge className="bg-emerald-600">Enabled</Badge>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div>
                <p className="font-semibold">Cancellation Notifications</p>
                <p className="text-sm text-gray-600">Notify customers when bookings are cancelled</p>
              </div>
              <Badge className="bg-gray-400">Disabled</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
