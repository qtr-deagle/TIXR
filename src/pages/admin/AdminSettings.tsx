import { Bell, Globe, Lock, Palette, Shield, User } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { AdminLayout } from "@/components/admin/AdminLayout";

const settingsSections = [
  {
    title: "General Settings",
    icon: Globe,
    settings: [
      { label: "Site Name", type: "input", value: "TIXR" },
      { label: "Support Email", type: "input", value: "support@tixr.com" },
      { label: "Default Currency", type: "input", value: "USD" },
    ],
  },
  {
    title: "Notifications",
    icon: Bell,
    settings: [
      { label: "Email notifications for new bookings", type: "toggle", value: true },
      { label: "SMS notifications for urgent issues", type: "toggle", value: false },
      { label: "Weekly reports via email", type: "toggle", value: true },
    ],
  },
  {
    title: "Security",
    icon: Shield,
    settings: [
      { label: "Two-factor authentication", type: "toggle", value: true },
      { label: "Session timeout (minutes)", type: "input", value: "30" },
      { label: "IP whitelist enabled", type: "toggle", value: false },
    ],
  },
];

export default function AdminSettings() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">System Settings</h1>
          <p className="text-muted-foreground">Configure your admin panel and system preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Settings Sections */}
          <div className="lg:col-span-2 space-y-6">
            {settingsSections.map((section, index) => (
              <Card key={index} className="border-0 shadow-travel-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 font-display text-xl">
                    <div className="w-10 h-10 rounded-lg bg-ocean/10 flex items-center justify-center">
                      <section.icon className="w-5 h-5 text-ocean" />
                    </div>
                    {section.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {section.settings.map((setting, settingIndex) => (
                    <div
                      key={settingIndex}
                      className="flex items-center justify-between py-3 border-b border-border last:border-0"
                    >
                      <label className="text-foreground font-medium">{setting.label}</label>
                      {setting.type === "input" ? (
                        <Input
                          defaultValue={setting.value as string}
                          className="max-w-xs"
                        />
                      ) : (
                        <Switch defaultChecked={setting.value as boolean} />
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card className="border-0 shadow-travel-sm">
              <CardHeader>
                <CardTitle className="font-display text-xl">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start gap-3">
                  <User className="w-4 h-4" />
                  Update Admin Profile
                </Button>
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Lock className="w-4 h-4" />
                  Change Password
                </Button>
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Palette className="w-4 h-4" />
                  Customize Theme
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-travel-sm bg-ocean/5">
              <CardHeader>
                <CardTitle className="font-display text-lg">System Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Database</span>
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-tropical" />
                    <span className="text-tropical font-medium">Online</span>
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">API</span>
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-tropical" />
                    <span className="text-tropical font-medium">Healthy</span>
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Storage</span>
                  <span className="text-foreground font-medium">78% used</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Last Backup</span>
                  <span className="text-foreground font-medium">2 hours ago</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-travel-sm border-destructive/20 bg-destructive/5">
              <CardHeader>
                <CardTitle className="font-display text-lg text-destructive">Danger Zone</CardTitle>
                <CardDescription>Irreversible actions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full text-destructive border-destructive/30 hover:bg-destructive/10">
                  Clear All Cache
                </Button>
                <Button variant="outline" className="w-full text-destructive border-destructive/30 hover:bg-destructive/10">
                  Reset All Settings
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end gap-4">
          <Button variant="outline">Cancel</Button>
          <Button variant="ocean">Save Changes</Button>
        </div>
      </div>
    </AdminLayout>
  );
}
