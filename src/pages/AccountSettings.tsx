import { useState, useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Shield, Eye, User } from "lucide-react";

const AccountSettings = () => {
  const { user } = useUser();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [profileVisible, setProfileVisible] = useState(true);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [loading, setLoading] = useState(false);

  // Prefill Clerk data
  useEffect(() => {
    if (user) {
      setFullName(user.fullName || "");
      setEmail(user.primaryEmailAddress?.emailAddress || "");
    }
  }, [user]);

  const handleSaveProfile = async () => {
    if (!user) return;

    try {
      setLoading(true);

      const nameParts = fullName.trim().split(" ");

      await user.update({
        firstName: nameParts[0] || "",
        lastName: nameParts.slice(1).join(" ") || "",
      });

      alert("Profile updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-3xl">
      <h1 className="text-2xl font-display font-bold text-primary">
        Account Settings
      </h1>

      <Tabs defaultValue="general">
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="general">
            <User className="h-4 w-4 mr-1" /> General
          </TabsTrigger>
          <TabsTrigger value="privacy">
            <Eye className="h-4 w-4 mr-1" /> Privacy
          </TabsTrigger>
          <TabsTrigger value="security">
            <Shield className="h-4 w-4 mr-1" /> Security
          </TabsTrigger>
          <TabsTrigger value="payment">
            <CreditCard className="h-4 w-4 mr-1" /> Payment
          </TabsTrigger>
        </TabsList>

        {/* ================= GENERAL ================= */}
        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle className="font-display">General Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Email</Label>
                <Input value={email} disabled />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Email Notifications</Label>
                  <p className="text-xs text-muted-foreground">
                    Receive updates about submissions
                  </p>
                </div>
                <Switch
                  checked={emailNotifs}
                  onCheckedChange={setEmailNotifs}
                />
              </div>

              <Button
                onClick={handleSaveProfile}
                disabled={loading}
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {loading ? "Saving..." : "Save Changes"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ================= PRIVACY ================= */}
        <TabsContent value="privacy">
          <Card>
            <CardHeader>
              <CardTitle className="font-display">Privacy Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Profile Visibility</Label>
                  <p className="text-xs text-muted-foreground">
                    Make your profile visible to other users
                  </p>
                </div>
                <Switch
                  checked={profileVisible}
                  onCheckedChange={setProfileVisible}
                />
              </div>
              <Button variant="outline">Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ================= SECURITY ================= */}
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle className="font-display">Security Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Password changes are managed securely via Clerk.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ================= PAYMENT ================= */}
        <TabsContent value="payment">
          <Card>
            <CardHeader>
              <CardTitle className="font-display">Payment Methods</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Visa ending in 4242</p>
                    <p className="text-xs text-muted-foreground">
                      Expires 12/2027
                    </p>
                  </div>
                </div>
                <Badge variant="secondary">Default</Badge>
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
