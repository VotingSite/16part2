import { motion } from "framer-motion";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Search, Filter, Download, Eye, Trash2, Mail, BarChart3, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface Student {
  id: string;
  name: string;
  email: string;
  totalTests: number;
  avgScore: number;
  lastActive: string;
  status: "active" | "inactive";
  testsCompleted: number;
  testsUpcoming: number;
  joinDate: string;
}

export default function StudentManagement() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [students, setStudents] = useState<Student[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchStudents = async () => {
    setIsRefreshing(true);
    try {
      const { getUsers } = await import("@/firebase/firebase");
      const data = await getUsers();

      const mapped: Student[] = (data || [])
        .filter((u: any) => u.role === "student")
        .map((u: any) => {
          const timestamp = u.created_at;
          let joinDate = new Date().toLocaleDateString();
          if (timestamp) {
            if (typeof timestamp === "number") {
              joinDate = new Date(timestamp).toLocaleDateString();
            } else if (timestamp.toDate) {
              joinDate = timestamp.toDate().toLocaleDateString();
            }
          }
          return {
            id: u.id || u.email,
            name: u.name || u.email || "Unknown",
            email: u.email || "N/A",
            totalTests: u.totalTests || 0,
            avgScore: u.avgScore || 0,
            lastActive: u.lastActive || "Never",
            status: "active" as const,
            testsCompleted: u.testsCompleted || 0,
            testsUpcoming: u.testsUpcoming || 0,
            joinDate: joinDate,
          };
        });
      setStudents(mapped);
      if (mapped.length > 0) {
        toast.success(`Loaded ${mapped.length} student(s)`);
      }
    } catch (err) {
      console.error("Error fetching students:", err);
      toast.error("Failed to load students");
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalStudents = students.length;
  const activeStudents = students.filter((s) => s.status === "active").length;
  const avgPerformance = totalStudents > 0
    ? Math.round(students.reduce((acc, s) => acc + s.avgScore, 0) / totalStudents)
    : 0;

  return (
    <div className="min-h-screen bg-background p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gradient mb-2">Student Management</h1>
            <p className="text-muted-foreground">View and manage all registered students</p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={fetchStudents}
              disabled={isRefreshing}
              className="glass hover:glow"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Button variant="outline" onClick={() => navigate("/admin")} className="glass">
              Back to Dashboard
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm text-muted-foreground">Total Students</h3>
                <Badge variant="secondary" className="glass">+12%</Badge>
              </div>
              <p className="text-3xl font-bold text-gradient">{totalStudents}</p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm text-muted-foreground">Active Students</h3>
                <Badge variant="secondary" className="glass">{Math.round((activeStudents / totalStudents) * 100)}%</Badge>
              </div>
              <p className="text-3xl font-bold text-gradient">{activeStudents}</p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm text-muted-foreground">Avg Performance</h3>
                <Badge variant="secondary" className="glass">+3%</Badge>
              </div>
              <p className="text-3xl font-bold text-gradient">{avgPerformance}%</p>
            </GlassCard>
          </motion.div>
        </div>

        {/* Search and Filters */}
        <GlassCard className="p-6 mb-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search students by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 glass"
              />
            </div>
            <Button variant="outline" className="glass">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" className="glass">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </GlassCard>

        {/* Students Table */}
        <GlassCard className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left p-4 font-medium text-muted-foreground">Student</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Tests</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Performance</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Last Active</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student, index) => (
                  <motion.tr
                    key={student.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">
                            {student.name.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.email}</p>
                          <p className="text-xs text-muted-foreground">Joined {student.joinDate}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge
                        variant={student.status === "active" ? "default" : "secondary"}
                        className={student.status === "active" ? "glow" : ""}
                      >
                        {student.status}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <p className="text-sm font-medium">{student.totalTests} Total</p>
                        <p className="text-xs text-muted-foreground">
                          {student.testsCompleted} completed, {student.testsUpcoming} upcoming
                        </p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-2 min-w-[120px]">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{student.avgScore}%</span>
                          <Badge
                            variant="secondary"
                            className={
                              student.avgScore >= 85
                                ? "bg-green-500/20 text-green-400"
                                : student.avgScore >= 70
                                ? "bg-yellow-500/20 text-yellow-400"
                                : "bg-red-500/20 text-red-400"
                            }
                          >
                            {student.avgScore >= 85 ? "Excellent" : student.avgScore >= 70 ? "Good" : "Fair"}
                          </Badge>
                        </div>
                        <Progress value={student.avgScore} className="h-2" />
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-muted-foreground">{student.lastActive}</p>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="glass" title="View Details">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="glass" title="View Analytics">
                          <BarChart3 className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="glass" title="Send Email">
                          <Mail className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="glass hover:bg-destructive/10 hover:text-destructive"
                          title="Remove Student"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </motion.div>

      {/* Background Effects */}
      <div className="fixed top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="fixed bottom-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none animate-float" style={{ animationDelay: "2s" }} />
    </div>
  );
}
