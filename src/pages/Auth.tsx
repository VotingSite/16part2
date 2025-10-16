import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Scene3D } from "@/components/Scene3D";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GlassCard } from "@/components/GlassCard";
import { toast } from "sonner";
import { Sparkles, GraduationCap, Shield } from "lucide-react";
import {
  signInEmail,
  signUpEmail,
  signInWithGoogleClient,
  signInWithGoogleAdminCheck,
  getUserRole,
  setupAdminPermissions,
} from "@/firebase/firebase";

export default function Auth() {
  const navigate = useNavigate();
  const [userType, setUserType] = useState<"student" | "admin">("student");
  const [adminCode, setAdminCode] = useState("");
  // control inner auth tabs so we can switch programmatically on errors
  const [studentAuthMode, setStudentAuthMode] = useState<"login" | "signup">("login");
  const [adminAuthMode, setAdminAuthMode] = useState<"login" | "signup">("login");
  const [studentLoginEmail, setStudentLoginEmail] = useState("");
  const [adminLoginEmail, setAdminLoginEmail] = useState("");

  const handleStudentLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const email = (formData.get("student-email") as string) || "";
    const password = (formData.get("student-password") as string) || "";

    try {
      const cred = await signInEmail(email, password);
      const role = await getUserRole(cred.user.uid);
      if (role !== "student") {
        toast.error("Account is not a student account.");
        return;
      }
      toast.success("Welcome back, Student!");
      navigate("/student");
    } catch (err: any) {
      const code = err?.code || "";
      const msg = err?.message || String(err || "");
      if (code === "auth/network-request-failed" || msg.toLowerCase().includes("network")) {
        toast.error("Network error: failed to reach Firebase. Check your connection and try again.");
      } else if (code === "auth/wrong-password" || msg.toLowerCase().includes("wrong-password")) {
        toast.error("Incorrect password. Please try again.");
      } else if (code === "auth/user-not-found" || msg.toLowerCase().includes("user-not-found")) {
        toast.error("No account found with this email. Please sign up.");
      } else {
        toast.error(msg || "Login failed");
      }
    }
  };

  const handleStudentSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const name = (formData.get("student-name") as string) || "";
    const email = (formData.get("student-email-signup") as string) || "";
    const password = (formData.get("student-password-signup") as string) || "";

    try {
      await signUpEmail(email, password, name, "student");
      toast.success("Account created successfully!");
      navigate("/student");
    } catch (err: any) {
      const code = err?.code || "";
      const msg = err?.message || String(err || "");
      if (code === "auth/email-already-in-use" || msg.includes("EMAIL_EXISTS")) {
        // Switch to login tab and prefill email so user can login
        setStudentAuthMode("login");
        setStudentLoginEmail(email);
        toast.error("Email already in use. Switched to Login tab.");
      } else if (code === "auth/network-request-failed" || msg.toLowerCase().includes("network")) {
        toast.error("Network error: failed to reach Firebase. Check your connection and try again.");
      } else {
        toast.error(msg || "Signup failed");
      }
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const email = (formData.get("admin-email") as string) || "";
    const password = (formData.get("admin-password") as string) || "";

    try {
      const cred = await signInEmail(email, password);
      const role = await getUserRole(cred.user.uid);
      if (role !== "admin") {
        toast.error("Account is not an admin account.");
        return;
      }
      await setupAdminPermissions(cred.user.uid);
      toast.success("Welcome, Admin!");
      navigate("/admin");
    } catch (err: any) {
      toast.error(err?.message || "Admin login failed");
    }
  };

  const handleAdminSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (adminCode !== "admin6969") {
      toast.error("Invalid admin code!");
      return;
    }

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const name = (formData.get("admin-name") as string) || "";
    const email = (formData.get("admin-email-signup") as string) || "";
    const password = (formData.get("admin-password-signup") as string) || "";

    try {
      await signUpEmail(email, password, name, "admin");
      toast.success("Admin request submitted. An existing admin must approve your account.");
      // do not auto-navigate to /admin — wait for approval
    } catch (err: any) {
      const code = err?.code || "";
      const msg = err?.message || String(err || "");
      if (code === "auth/email-already-in-use" || msg.includes("EMAIL_EXISTS")) {
        // Switch to login tab and prefill email so user can login
        setAdminAuthMode("login");
        setAdminLoginEmail(email);
        toast.error("Email already in use. Switched to Login tab.");
      } else if (code === "auth/network-request-failed" || msg.toLowerCase().includes("network")) {
        toast.error("Network error: failed to reach Firebase. Check your connection and try again.");
      } else {
        toast.error(msg || "Signup failed");
      }
    }
  };

  const handleGoogleSignIn = async (role: "student" | "admin") => {
    try {
      if (role === "student") {
        await signInWithGoogleClient();
        toast.success("Signed in with Google");
        navigate("/student");
      } else {
        const { userCred, role: existingRole } = await signInWithGoogleAdminCheck();
        if (existingRole !== "admin") {
          toast.error("Google account is not an admin. Please sign in with an admin account.");
          return;
        }
        await setupAdminPermissions(userCred.user.uid);
        toast.success("Admin signed in with Google");
        navigate("/admin");
      }
    } catch (err: any) {
      toast.error(err?.message || "Google sign-in failed");
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex items-center justify-center p-4">
      <Scene3D />

      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center relative z-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 text-center lg:text-left"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 glass px-6 py-3 rounded-full"
          >
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium">Next-Gen Testing Platform</span>
          </motion.div>

          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
            Welcome to <span className="text-gradient">Aptitude Test X</span>
          </h1>

          <p className="text-xl text-muted-foreground">Unlock Your Potential Through Precision & Design.</p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4">
            <div className="glass px-6 py-4 rounded-xl space-y-1 min-w-[140px]">
              <div className="text-3xl font-bold text-gradient">1000+</div>
              <div className="text-sm text-muted-foreground">Questions</div>
            </div>
            <div className="glass px-6 py-4 rounded-xl space-y-1 min-w-[140px]">
              <div className="text-3xl font-bold text-gradient">50+</div>
              <div className="text-sm text-muted-foreground">Test Series</div>
            </div>
            <div className="glass px-6 py-4 rounded-xl space-y-1 min-w-[140px]">
              <div className="text-3xl font-bold text-gradient">98%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </motion.div>

        {/* Auth Panel */}
        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <GlassCard glow className="max-w-md mx-auto">
            <Tabs defaultValue="student" className="w-full" onValueChange={(v) => setUserType(v as "student" | "admin")}> 
              <TabsList className="grid w-full grid-cols-2 glass mb-6">
                <TabsTrigger value="student" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <GraduationCap className="w-4 h-4 mr-2" />
                  Student
                </TabsTrigger>
                <TabsTrigger value="admin" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Shield className="w-4 h-4 mr-2" />
                  Admin
                </TabsTrigger>
              </TabsList>

              {/* Student Auth */}
              <TabsContent value="student" className="space-y-4">
                <Tabs value={studentAuthMode} onValueChange={(v) => setStudentAuthMode(v as "login" | "signup")} className="w-full">
                  <TabsList className="grid w-full grid-cols-2 mb-4">
                    <TabsTrigger value="login">Login</TabsTrigger>
                    <TabsTrigger value="signup">Sign Up</TabsTrigger>
                  </TabsList>

                  <TabsContent value="login">
                    <form onSubmit={handleStudentLogin} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="student-email">Email</Label>
                        <Input id="student-email" name="student-email" type="email" placeholder="student@example.com" required className="glass" value={studentLoginEmail} onChange={(e) => setStudentLoginEmail((e.target as HTMLInputElement).value)} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="student-password">Password</Label>
                        <Input id="student-password" name="student-password" type="password" required className="glass" />
                      </div>
                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90 glow">
                        Login
                      </Button>

                      <div className="pt-2 flex justify-center">
                        <button type="button" onClick={() => handleGoogleSignIn("student")} className="inline-flex items-center gap-2 glass px-3 py-2 rounded-md">
                          <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" className="w-5 h-5" />
                          <span className="text-sm">Sign in with Google</span>
                        </button>
                      </div>
                    </form>
                  </TabsContent>

                  <TabsContent value="signup">
                    <form onSubmit={handleStudentSignup} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="student-name">Full Name</Label>
                        <Input id="student-name" name="student-name" placeholder="John Doe" required className="glass" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="student-email-signup">Email</Label>
                        <Input id="student-email-signup" name="student-email-signup" type="email" placeholder="student@example.com" required className="glass" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="student-password-signup">Password</Label>
                        <Input id="student-password-signup" name="student-password-signup" type="password" required className="glass" />
                      </div>
                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90 glow">
                        Create Account
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>
              </TabsContent>

              {/* Admin Auth */}
              <TabsContent value="admin" className="space-y-4">
                <Tabs value={adminAuthMode} onValueChange={(v) => setAdminAuthMode(v as "login" | "signup")} className="w-full">
                  <TabsList className="grid w-full grid-cols-2 mb-4">
                    <TabsTrigger value="login">Login</TabsTrigger>
                    <TabsTrigger value="signup">Sign Up</TabsTrigger>
                  </TabsList>

                  <TabsContent value="login">
                    <form onSubmit={handleAdminLogin} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="admin-email">Admin Email</Label>
                        <Input id="admin-email" name="admin-email" type="email" placeholder="admin@example.com" required className="glass" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="admin-password">Password</Label>
                        <Input id="admin-password" name="admin-password" type="password" required className="glass" />
                      </div>
                      <Button type="submit" className="w-full bg-accent hover:bg-accent/90 glow">
                        Admin Login
                      </Button>

                      <div className="pt-2 flex justify-center">
                        <button type="button" onClick={() => handleGoogleSignIn("admin")} className="inline-flex items-center gap-2 glass px-3 py-2 rounded-md">
                          <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" className="w-5 h-5" />
                          <span className="text-sm">Sign in with Google</span>
                        </button>
                      </div>
                    </form>
                  </TabsContent>

                  <TabsContent value="signup">
                    <form onSubmit={handleAdminSignup} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="admin-name">Full Name</Label>
                        <Input id="admin-name" name="admin-name" placeholder="Admin Name" required className="glass" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="admin-email-signup">Admin Email</Label>
                        <Input id="admin-email-signup" name="admin-email-signup" type="email" placeholder="admin@example.com" required className="glass" value={adminLoginEmail} onChange={(e) => setAdminLoginEmail((e.target as HTMLInputElement).value)} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="admin-code">Admin Code</Label>
                        <Input
                          id="admin-code"
                          name="admin-code"
                          type="password"
                          placeholder="Enter admin code"
                          value={adminCode}
                          onChange={(e) => setAdminCode(e.target.value)}
                          required
                          className="glass"
                        />
                        <p className="text-xs text-muted-foreground">Use code: admin6969</p>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="admin-password-signup">Password</Label>
                        <Input id="admin-password-signup" name="admin-password-signup" type="password" required className="glass" />
                      </div>
                      <Button type="submit" className="w-full bg-accent hover:bg-accent/90 glow">
                        Create Admin Account
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>
              </TabsContent>
            </Tabs>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
