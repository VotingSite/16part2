import { motion } from "framer-motion";
import { StudentSidebar } from "@/components/StudentSidebar";
import { StudentHeader } from "@/components/StudentHeader";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Camera, Mail, Phone, MapPin, Calendar, Award, Trophy } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { auth } from "@/firebase/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { getUserProfile } from "@/firebase/firebase";

export default function StudentProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    joinDate: "",
    bio: "",
  });

  useEffect(() => {
    let mounted = true;
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) return;
      const uid = user.uid;
      const data = await getUserProfile(uid);
      if (!mounted) return;
      if (data) {
        setProfile({
          name: data.name || user.displayName || "",
          email: data.email || user.email || "",
          phone: data.phone || "",
          location: data.location || "",
          joinDate: data.created_at ? new Date(data.created_at.seconds ? data.created_at.seconds * 1000 : data.created_at).toLocaleDateString() : "",
          bio: data.bio || "",
        });
      } else {
        // fallback to auth profile
        setProfile({
          name: user.displayName || "",
          email: user.email || "",
          phone: "",
          location: "",
          joinDate: "",
          bio: "",
        });
      }
    });
    return () => { mounted = false; unsub(); };
  }, []);

  const stats = [
    { icon: Trophy, label: "Tests Completed", value: "24", color: "text-primary" },
    { icon: Award, label: "Average Score", value: "85%", color: "text-accent" },
    { icon: Calendar, label: "Member Since", value: "Jan 2024", color: "text-secondary" },
  ];

  const handleSave = () => {
    setIsEditing(false);
    toast.success("Profile updated successfully!");
  };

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
            <h1 className="text-4xl font-bold text-gradient mb-2">My Profile</h1>
            <p className="text-muted-foreground">Manage your personal information</p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl glass ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Profile Card */}
          <GlassCard className="p-8">
            {/* Avatar Section */}
            <div className="flex items-start gap-8 mb-8 pb-8 border-b border-white/10">
              <div className="relative group">
                <Avatar className="w-32 h-32 border-4 border-white/20">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-primary to-accent text-white">
                    AJ
                  </AvatarFallback>
                </Avatar>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="absolute bottom-0 right-0 p-2 rounded-full bg-primary text-white glow"
                >
                  <Camera className="w-4 h-4" />
                </motion.button>
              </div>

              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-2">{profile.name}</h2>
                <Badge variant="secondary" className="mb-4">Active Student</Badge>
                <p className="text-muted-foreground">{profile.bio}</p>
              </div>

              <Button
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                variant={isEditing ? "default" : "outline"}
                className="glass"
              >
                {isEditing ? "Save Changes" : "Edit Profile"}
              </Button>
            </div>

            {/* Profile Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center gap-2">
                  Full Name
                </Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  disabled={!isEditing}
                  className="glass"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  disabled={!isEditing}
                  className="glass"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Phone
                </Label>
                <Input
                  id="phone"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  disabled={!isEditing}
                  className="glass"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location" className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Location
                </Label>
                <Input
                  id="location"
                  value={profile.location}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  disabled={!isEditing}
                  className="glass"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="bio">Bio</Label>
                <textarea
                  id="bio"
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  disabled={!isEditing}
                  className="w-full min-h-[100px] p-3 rounded-xl glass resize-none"
                />
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </main>

      {/* Background Effects */}
      <div className="fixed top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="fixed bottom-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none animate-float" style={{ animationDelay: "2s" }} />
    </div>
  );
}
