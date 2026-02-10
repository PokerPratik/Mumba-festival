import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { mockUser } from "@/lib/mockData";
import { CreditCard, Shield, Eye, User } from "lucide-react";

const AccountSettings = () => {
  const [profileVisible, setProfileVisible] = useState(true);
  const [emailNotifs, setEmailNotifs] = useState(true);

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-3xl">
      <h1 className="text-2xl font-display font-bold text-primary">Account Settings</h1>

      <Tabs defaultValue="general">
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="general" className="text-xs sm:text-sm"><User className="h-3.5 w-3.5 mr-1 hidden sm:inline" /> General</TabsTrigger>
          <TabsTrigger value="privacy" className="text-xs sm:text-sm"><Eye className="h-3.5 w-3.5 mr-1 hidden sm:inline" /> Privacy</TabsTrigger>
          <TabsTrigger value="security" className="text-xs sm:text-sm"><Shield className="h-3.5 w-3.5 mr-1 hidden sm:inline" /> Security</TabsTrigger>
          <TabsTrigger value="payment" className="text-xs sm:text-sm"><CreditCard className="h-3.5 w-3.5 mr-1 hidden sm:inline" /> Payment</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader><CardTitle className="font-display">General Settings</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input defaultValue={mockUser.name} />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input defaultValue={mockUser.email} type="email" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Email Notifications</Label>
                  <p className="text-xs text-muted-foreground">Receive updates about submissions</p>
                </div>
                <Switch checked={emailNotifs} onCheckedChange={setEmailNotifs} />
              </div>
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy">
          <Card>
            <CardHeader><CardTitle className="font-display">Privacy Settings</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Profile Visibility</Label>
                  <p className="text-xs text-muted-foreground">Make your profile visible to other users</p>
                </div>
                <Switch checked={profileVisible} onCheckedChange={setProfileVisible} />
              </div>
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader><CardTitle className="font-display">Change Password</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Current Password</Label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <div className="space-y-2">
                <Label>New Password</Label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <div className="space-y-2">
                <Label>Confirm New Password</Label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Update Password</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment">
          <Card>
            <CardHeader><CardTitle className="font-display">Payment Methods</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Visa ending in 4242</p>
                    <p className="text-xs text-muted-foreground">Expires 12/2027</p>
                  </div>
                </div>
                <Badge variant="secondary">Default</Badge>
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Mastercard ending in 8888</p>
                    <p className="text-xs text-muted-foreground">Expires 06/2026</p>
                  </div>
                </div>
              </div>
              <Button variant="outline">+ Add Payment Method</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AccountSettings;
