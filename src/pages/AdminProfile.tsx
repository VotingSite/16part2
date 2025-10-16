import { motion } from "framer-motion";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Camera, Mail, Phone, Building, Shield, Calendar } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { auth, getUserProfile } from "@/firebase/firebase";
import { onAuthStateChanged } from "firebase/auth";

export default function AdminProfile() {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    role: "",
    joinDate: "",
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
          department: data.department || "",
          role: data.role || "",
          joinDate: data.created_at ? new Date(data.created_at.seconds ? data.created_at.seconds * 1000 : data.created_at).toLocaleDateString() : "",
        });
      } else {
        setProfile({
          name: user.displayName || "",
          email: user.email || "",
          phone: "",
          department: "",
          role: "",
          joinDate: "",
        });
      }
    });
    return () => { mounted = false; unsub(); };
  }, []);

  const handleSave = () => {
    setIsEditing(false);
    toast.success("Profile updated successfully!");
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
            <h1 className="text-4xl font-bold text-gradient mb-2">Admin Profile</h1>
            <p className="text-muted-foreground">Manage your administrator information</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/admin")} className="glass">
            Back to Dashboard
          </Button>
        </div>

        {/* Profile Card */}
        <GlassCard className="p-8">
          {/* Avatar Section */}
          <div className="flex items-start gap-8 mb-8 pb-8 border-b border-white/10">
            <div className="relative group">
              <Avatar className="w-32 h-32 border-4 border-primary/20">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-primary to-accent text-white">
                  AD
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
              <div className="flex gap-2 mb-4">
                <Badge variant="default" className="glow">
                  <Shield className="w-3 h-3 mr-1" />
                  {profile.role}
                </Badge>
                <Badge variant="secondary">{profile.department}</Badge>
              </div>
              <p className="text-muted-foreground flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Member since {profile.joinDate}
              </p>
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
              <Label htmlFor="name">Full Name</Label>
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
              <Label htmlFor="department" className="flex items-center gap-2">
                <Building className="w-4 h-4" />
                Department
              </Label>
              <Input
                id="department"
                value={profile.department}
                onChange={(e) => setProfile({ ...profile, department: e.target.value })}
                disabled={!isEditing}
                className="glass"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="role" className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Role
              </Label>
              <Input
                id="role"
                value={profile.role}
                disabled
                className="glass"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="joinDate" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Join Date
              </Label>
              <Input
                id="joinDate"
                value={profile.joinDate}
                disabled
                className="glass"
              />
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Background Effects */}
      <div className="fixed top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="fixed bottom-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none animate-float" style={{ animationDelay: "2s" }} />
    </div>
  );
}
