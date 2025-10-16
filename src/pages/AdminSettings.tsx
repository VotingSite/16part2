import { motion } from "framer-motion";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bell, Shield, Database, Mail, Globe, Lock, Key } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function AdminSettings() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    autoApproveStudents: false,
    emailNotifications: true,
    testReminders: true,
    systemMaintenance: false,
    dataBackup: "daily",
    sessionTimeout: "30",
    twoFactorAuth: false,
  });

  const handleSave = () => {
    toast.success("Settings saved successfully!");
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gradient mb-2">Admin Settings</h1>
            <p className="text-muted-foreground">Configure system-wide settings</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/admin")} className="glass">
            Back to Dashboard
          </Button>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {/* Student Management */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg glass">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">Student Management</h2>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between py-4 border-b border-white/10">
                  <div className="flex-1">
                    <Label htmlFor="autoApprove" className="text-base font-medium cursor-pointer">
                      Auto-approve Student Registrations
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Automatically approve new student sign-ups without manual review
                    </p>
                  </div>
                  <Switch
                    id="autoApprove"
                    checked={settings.autoApproveStudents}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, autoApproveStudents: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between py-4">
                  <div className="flex-1">
                    <Label htmlFor="sessionTimeout" className="text-base font-medium">
                      Session Timeout (minutes)
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Auto logout students after inactivity
                    </p>
                  </div>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    value={settings.sessionTimeout}
                    onChange={(e) =>
                      setSettings({ ...settings, sessionTimeout: e.target.value })
                    }
                    className="w-24 glass"
                  />
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg glass">
                  <Bell className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">Notifications</h2>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between py-4 border-b border-white/10">
                  <div className="flex-1">
                    <Label htmlFor="emailNotif" className="text-base font-medium cursor-pointer">
                      Email Notifications
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Receive email alerts for important system events
                    </p>
                  </div>
                  <Switch
                    id="emailNotif"
                    checked={settings.emailNotifications}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, emailNotifications: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between py-4">
                  <div className="flex-1">
                    <Label htmlFor="testReminders" className="text-base font-medium cursor-pointer">
                      Test Reminders
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Send reminders to students before scheduled tests
                    </p>
                  </div>
                  <Switch
                    id="testReminders"
                    checked={settings.testReminders}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, testReminders: checked })
                    }
                  />
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* System */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg glass">
                  <Database className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">System & Data</h2>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between py-4 border-b border-white/10">
                  <div className="flex-1">
                    <Label htmlFor="maintenance" className="text-base font-medium cursor-pointer">
                      Maintenance Mode
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Prevent student access during system maintenance
                    </p>
                  </div>
                  <Switch
                    id="maintenance"
                    checked={settings.systemMaintenance}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, systemMaintenance: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between py-4">
                  <div className="flex-1">
                    <Label htmlFor="backup" className="text-base font-medium">
                      Data Backup Frequency
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Automatic backup schedule
                    </p>
                  </div>
                  <Select
                    value={settings.dataBackup}
                    onValueChange={(value) =>
                      setSettings({ ...settings, dataBackup: value })
                    }
                  >
                    <SelectTrigger className="w-[180px] glass">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Hourly</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Security */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg glass">
                  <Lock className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">Security</h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-4 border-b border-white/10">
                  <div className="flex-1">
                    <Label htmlFor="twoFactor" className="text-base font-medium cursor-pointer">
                      Two-Factor Authentication
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <Switch
                    id="twoFactor"
                    checked={settings.twoFactorAuth}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, twoFactorAuth: checked })
                    }
                  />
                </div>

                <Button variant="outline" className="w-full glass justify-start">
                  <Key className="w-4 h-4 mr-2" />
                  Change Admin Password
                </Button>

                <Button variant="outline" className="w-full glass justify-start">
                  <Shield className="w-4 h-4 mr-2" />
                  View Security Logs
                </Button>
              </div>
            </GlassCard>
          </motion.div>

          {/* Save Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-end gap-4"
          >
            <Button variant="outline" className="glass">
              Reset to Default
            </Button>
            <Button onClick={handleSave} className="glow">
              Save Changes
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Background Effects */}
      <div className="fixed top-1/3 right-1/3 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none animate-float" />
    </div>
  );
}
