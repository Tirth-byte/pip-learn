import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, Shield, Moon, Sun, Monitor, Palette } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto pb-10">
      <div className="border-b border-neutral-100 pb-4 mt-4">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 mb-1">Settings</h1>
        <p className="text-neutral-500 text-sm">Manage your account preferences and application settings.</p>
      </div>

      <Tabs defaultValue="appearance" className="flex flex-col md:flex-row gap-10">
        <TabsList className="flex flex-col h-auto bg-transparent items-start w-full md:w-56 space-y-0.5 p-0 border-r border-transparent md:border-neutral-100 pr-6">
          <TabsTrigger value="appearance" className="w-full justify-start px-3 py-2 data-[state=active]:bg-neutral-100 data-[state=active]:text-neutral-900 text-neutral-600 data-[state=active]:shadow-none rounded text-sm font-medium transition-colors hover:bg-neutral-50">
            <Palette className="mr-2 size-4" /> Appearance
          </TabsTrigger>
          <TabsTrigger value="notifications" className="w-full justify-start px-3 py-2 data-[state=active]:bg-neutral-100 data-[state=active]:text-neutral-900 text-neutral-600 data-[state=active]:shadow-none rounded text-sm font-medium transition-colors hover:bg-neutral-50">
            <Bell className="mr-2 size-4" /> Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="w-full justify-start px-3 py-2 data-[state=active]:bg-neutral-100 data-[state=active]:text-neutral-900 text-neutral-600 data-[state=active]:shadow-none rounded text-sm font-medium transition-colors hover:bg-neutral-50">
            <Shield className="mr-2 size-4" /> Security
          </TabsTrigger>
        </TabsList>
        
        <div className="flex-1">
          <TabsContent value="appearance" className="m-0 space-y-6 animate-in fade-in duration-300">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-neutral-900 mb-1">Theme</h3>
              <p className="text-sm text-neutral-500 mb-5">Customize the appearance of the application.</p>
              <div className="flex flex-wrap gap-4">
                <button className="flex flex-col items-center justify-center w-28 h-24 gap-3 border border-neutral-900 rounded bg-[#F7F7F5] shadow-none focus:outline-none focus:ring-1 focus:ring-neutral-300">
                  <Sun className="size-5 text-neutral-900" />
                  <span className="text-sm font-medium text-neutral-900">Light</span>
                </button>
                <button className="flex flex-col items-center justify-center w-28 h-24 gap-3 border border-neutral-200 hover:bg-neutral-50 rounded bg-white transition-colors focus:outline-none focus:ring-1 focus:ring-neutral-300">
                  <Moon className="size-5 text-neutral-500" />
                  <span className="text-sm font-medium text-neutral-600">Dark</span>
                </button>
                <button className="flex flex-col items-center justify-center w-28 h-24 gap-3 border border-neutral-200 hover:bg-neutral-50 rounded bg-white transition-colors focus:outline-none focus:ring-1 focus:ring-neutral-300">
                  <Monitor className="size-5 text-neutral-500" />
                  <span className="text-sm font-medium text-neutral-600">System</span>
                </button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="m-0 space-y-6 animate-in fade-in duration-300">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-neutral-900 mb-1">Email Notifications</h3>
              <p className="text-sm text-neutral-500 mb-5">Choose what updates you want to receive.</p>
              <div className="space-y-4">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="flex h-5 items-center">
                    <input type="checkbox" className="size-4 rounded border-neutral-300 text-neutral-900 focus:ring-1 focus:ring-neutral-300" defaultChecked />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-neutral-900 transition-colors">Course Updates</div>
                    <div className="text-sm text-neutral-500">Get notified when new lessons are added.</div>
                  </div>
                </label>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="flex h-5 items-center">
                    <input type="checkbox" className="size-4 rounded border-neutral-300 text-neutral-900 focus:ring-1 focus:ring-neutral-300" defaultChecked />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-neutral-900 transition-colors">Community Mentions</div>
                    <div className="text-sm text-neutral-500">Receive an email when someone replies to you.</div>
                  </div>
                </label>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="flex h-5 items-center">
                    <input type="checkbox" className="size-4 rounded border-neutral-300 text-neutral-900 focus:ring-1 focus:ring-neutral-300" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-neutral-900 transition-colors">Marketing Emails</div>
                    <div className="text-sm text-neutral-500">Receive tips, offers, and platform news.</div>
                  </div>
                </label>
              </div>
            </div>
            <div className="pt-4">
              <Button className="h-8 px-4 font-medium shadow-none bg-black text-white hover:bg-neutral-800 text-xs rounded transition-colors">Save Preferences</Button>
            </div>
          </TabsContent>

          <TabsContent value="security" className="m-0 space-y-6 animate-in fade-in duration-300">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-neutral-900 mb-1">Change Password</h3>
              <p className="text-sm text-neutral-500 mb-5">Update your password to keep your account secure.</p>
              <div className="space-y-4 max-w-sm">
                <div className="space-y-1.5">
                  <Label htmlFor="current" className="text-sm font-medium text-neutral-700">Current Password</Label>
                  <Input id="current" type="password" className="h-9 bg-[#F7F7F5] border-neutral-200 focus-visible:ring-1 focus-visible:ring-neutral-300 focus-visible:border-neutral-300 shadow-none rounded transition-colors" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="new" className="text-sm font-medium text-neutral-700">New Password</Label>
                  <Input id="new" type="password" className="h-9 bg-[#F7F7F5] border-neutral-200 focus-visible:ring-1 focus-visible:ring-neutral-300 focus-visible:border-neutral-300 shadow-none rounded transition-colors" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="confirm" className="text-sm font-medium text-neutral-700">Confirm New Password</Label>
                  <Input id="confirm" type="password" className="h-9 bg-[#F7F7F5] border-neutral-200 focus-visible:ring-1 focus-visible:ring-neutral-300 focus-visible:border-neutral-300 shadow-none rounded transition-colors" />
                </div>
                <div className="pt-2">
                  <Button className="h-8 px-4 font-medium shadow-none bg-black text-white hover:bg-neutral-800 text-xs w-full sm:w-auto rounded transition-colors">Update Password</Button>
                </div>
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
