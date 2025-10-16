import { motion } from "framer-motion";
import { StudentSidebar } from "@/components/StudentSidebar";
import { StudentHeader } from "@/components/StudentHeader";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Bell, Moon, Globe, Zap, Volume2, Lock, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function StudentSettings() {
  const [settings, setSettings] = useState({
    notifications: true,
    emailNotifications: true,
    darkMode: false,
    language: "en",
    animationIntensity: 80,
    soundEffects: true,
  });

  const handleSave = () => {
    toast.success("Settings saved successfully!");
  };

  const settingsSections = [
    {
      title: "Notifications",
      icon: Bell,
      items: [
        {
          id: "notifications",
          label: "Push Notifications",
          description: "Receive notifications about upcoming tests and results",
          type: "switch" as const,
        },
        {
          id: "emailNotifications",
          label: "Email Notifications",
          description: "Get email updates about your test performance",
          type: "switch" as const,
        },
      ],
    },
    {
      title: "Appearance",
      icon: Moon,
      items: [
        {
          id: "darkMode",
          label: "Dark Mode",
          description: "Toggle between light and dark theme",
          type: "switch" as const,
        },
        {
          id: "animationIntensity",
          label: "Animation Intensity",
          description: "Adjust the level of animations and effects",
          type: "slider" as const,
        },
      ],
    },
    {
      title: "General",
      icon: Globe,
      items: [
        {
          id: "language",
          label: "Language",
          description: "Choose your preferred language",
          type: "select" as const,
          options: [
            { value: "en", label: "English" },
            { value: "es", label: "Spanish" },
            { value: "fr", label: "French" },
            { value: "de", label: "German" },
          ],
        },
        {
          id: "soundEffects",
          label: "Sound Effects",
          description: "Enable or disable UI sound effects",
          type: "switch" as const,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex w-full bg-background">
      <StudentSidebar />
      <StudentHeader />
      
      <main className="flex-1 ml-20 p-8 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gradient mb-2">Settings</h1>
            <p className="text-muted-foreground">Customize your experience</p>
          </div>

          {/* Settings Sections */}
          <div className="space-y-6">
            {settingsSections.map((section, sectionIndex) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: sectionIndex * 0.1 }}
              >
                <GlassCard className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-lg glass">
                      <section.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="text-xl font-semibold">{section.title}</h2>
                  </div>

                  <div className="space-y-6">
                    {section.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between py-4 border-b border-white/10 last:border-0">
                        <div className="flex-1">
                          <Label htmlFor={item.id} className="text-base font-medium cursor-pointer">
                            {item.label}
                          </Label>
                          <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                        </div>

                        <div className="ml-4">
                          {item.type === "switch" && (
                            <Switch
                              id={item.id}
                              checked={settings[item.id as keyof typeof settings] as boolean}
                              onCheckedChange={(checked) =>
                                setSettings({ ...settings, [item.id]: checked })
                              }
                            />
                          )}

                          {item.type === "select" && (
                            <Select
                              value={settings[item.id as keyof typeof settings] as string}
                              onValueChange={(value) =>
                                setSettings({ ...settings, [item.id]: value })
                              }
                            >
                              <SelectTrigger className="w-[180px] glass">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {item.options?.map((option) => (
                                  <SelectItem key={option.value} value={option.value}>
                                    {option.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}

                          {item.type === "slider" && (
                            <div className="w-[200px]">
                              <Slider
                                value={[settings[item.id as keyof typeof settings] as number]}
                                onValueChange={([value]) =>
                                  setSettings({ ...settings, [item.id]: value })
                                }
                                max={100}
                                step={10}
                              />
                              <p className="text-xs text-muted-foreground text-center mt-2">
                                {settings[item.id as keyof typeof settings]}%
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}

            {/* Security Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <GlassCard className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg glass">
                    <Lock className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold">Security</h2>
                </div>

                <div className="space-y-4">
                  <Button variant="outline" className="w-full glass justify-start">
                    <Lock className="w-4 h-4 mr-2" />
                    Change Password
                  </Button>
                  <Button variant="outline" className="w-full glass justify-start hover:bg-destructive/10 hover:text-destructive">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Account
                  </Button>
                </div>
              </GlassCard>
            </motion.div>

            {/* Save Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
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
      </main>

      {/* Background Effects */}
      <div className="fixed top-1/3 right-1/3 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none animate-float" />
    </div>
  );
}
