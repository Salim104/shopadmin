"use client";

import React from 'react';
import { 
  User,
  Bell,
  Lock,
  Globe,
  Palette,
  Shield,
  CreditCard,
  Mail,
  Save,
  Camera
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/shared/ui/card";
import { Button } from "@/components/shared/ui/button";
import { Input } from "@/components/shared/ui/input";
import { Badge } from "@/components/shared/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/shared/ui/tabs";
import { Switch } from "@/components/shared/ui/switch";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-5xl mx-auto pb-10">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Settings</h1>
          <p className="text-muted-foreground font-medium">Manage your account settings and store preferences.</p>
        </div>
        <Button className="shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow">
          <Save className="w-4 h-4 mr-2" /> Save Changes
        </Button>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="bg-muted p-1 h-12 mb-8 w-full justify-start rounded-lg overflow-x-auto">
          <TabsTrigger value="profile" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm h-full px-6 text-sm font-medium">
            <User className="w-4 h-4 mr-2" /> Profile
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm h-full px-6 text-sm font-medium">
            <Bell className="w-4 h-4 mr-2" /> Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm h-full px-6 text-sm font-medium">
            <Lock className="w-4 h-4 mr-2" /> Security
          </TabsTrigger>
          <TabsTrigger value="billing" className="data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm h-full px-6 text-sm font-medium">
            <CreditCard className="w-4 h-4 mr-2" /> Billing
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
          <Card className="bg-card border-border overflow-hidden relative shadow-sm">
             {/* Abstract background decorative element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] -mr-32 -mt-32 pointer-events-none" />
            <CardContent className="p-8 flex flex-col md:flex-row items-center gap-8 relative z-10">
              <div className="relative group cursor-pointer">
                <Avatar className="w-32 h-32 border-4 border-card ring-4 ring-muted/50">
                  <AvatarImage src="https://ui-avatars.com/api/?name=Admin+User&background=random&color=fff&size=200" />
                  <AvatarFallback className="text-4xl font-bold">AU</AvatarFallback>
                </Avatar>
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-foreground">Admin User</h3>
                <p className="text-muted-foreground font-medium mt-1">Super Administrator • San Francisco, CA</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-4">
                  <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 border-0">Active</Badge>
                  <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 border-0">Verified</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-card border-border shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg font-semibold text-foreground">
                  <User className="w-4 h-4 text-primary" /> Personal Info
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Full Name</label>
                  <Input defaultValue="Admin User" className="bg-muted/30 border-input focus-visible:ring-primary/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Email Address</label>
                  <Input defaultValue="admin@lumina-dash.com" className="bg-muted/30 border-input focus-visible:ring-primary/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Phone Number</label>
                  <Input defaultValue="+1 (555) 000-0000" className="bg-muted/30 border-input focus-visible:ring-primary/20" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg font-semibold text-foreground">
                   <Globe className="w-4 h-4 text-emerald-500" /> Regional Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Language</label>
                  <Input defaultValue="English (US)" className="bg-muted/30 border-input focus-visible:ring-primary/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Time Zone</label>
                  <Input defaultValue="Pacific Time (PT)" className="bg-muted/30 border-input focus-visible:ring-primary/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Currency</label>
                  <Input defaultValue="USD ($)" className="bg-muted/30 border-input focus-visible:ring-primary/20" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="animate-in fade-in duration-500">
           <Card className="bg-card border-border shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-foreground">Notification Preferences</CardTitle>
                <CardDescription className="text-muted-foreground">Customize how you want to be alerted for store activities.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { title: 'Email Notifications', desc: 'Receive daily sales summaries and alerts.', defaultChecked: true },
                  { title: 'SMS Alerts', desc: 'Critical stock alerts and security warnings.', defaultChecked: false },
                  { title: 'Push Notifications', desc: 'Real-time order and user activity alerts.', defaultChecked: true },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-lg border border-border bg-muted/20 hover:bg-muted/40 transition-colors">
                    <div className="space-y-0.5">
                      <h4 className="text-sm font-medium text-foreground">{item.title}</h4>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                    <Switch defaultChecked={item.defaultChecked} />
                  </div>
                ))}
              </CardContent>
           </Card>
        </TabsContent>

        <TabsContent value="security" className="animate-in fade-in duration-500">
             <Card className="bg-card border-border shadow-sm">
                <CardHeader>
                    <CardTitle className="text-foreground">Security Settings</CardTitle>
                    <CardDescription className="text-muted-foreground">Manage your password and 2FA settings.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-sm text-muted-foreground bg-muted/20 p-4 rounded-lg border border-border">
                        Security settings are currently managed through your identity provider.
                    </div>
                </CardContent>
             </Card>
        </TabsContent>

        <TabsContent value="billing" className="animate-in fade-in duration-500">
             <Card className="bg-card border-border shadow-sm">
                <CardHeader>
                    <CardTitle className="text-foreground">Billing & Plans</CardTitle>
                    <CardDescription className="text-muted-foreground">Manage your subscription and payment methods.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-sm text-muted-foreground bg-muted/20 p-4 rounded-lg border border-border">
                        Billing information is managed via the billing portal.
                    </div>
                </CardContent>
             </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
