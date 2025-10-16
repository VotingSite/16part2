import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/GlassCard";
import { AdminSidebar } from "@/components/AdminSidebar";
import { AdminHeader } from "@/components/AdminHeader";
import { CreateQuestionAdvanced } from "@/components/CreateQuestionAdvanced";
import { QuestionBankManager } from "@/components/QuestionBankManager";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Plus,
  Search,
  Check,
  X,
  TrendingUp,
  Brain,
  Trash2,
  Edit,
  FileText,
  RefreshCw,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { getUsers, getQuestions, getQuestionBanks } from "@/firebase/firebase";

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  marks: number;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [questionBank, setQuestionBank] = useState<Question[]>([]);
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateQuestion, setShowCreateQuestion] = useState(false);
  const [stats, setStats] = useState<any[]>([]);
  const [studentRequests, setStudentRequests] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchData = async () => {
    setIsRefreshing(true);
    try {
      const [users, questions, banks] = await Promise.all([getUsers(), getQuestions(), getQuestionBanks()]);

      const studentList = (users || [])
        .filter((u: any) => u.role === "student")
        .map((u: any, idx: number) => {
          const timestamp = u.created_at;
          let date = new Date().toISOString();
          if (timestamp) {
            if (typeof timestamp === "number") {
              date = new Date(timestamp).toISOString();
            } else if (timestamp.toDate) {
              date = timestamp.toDate().toISOString();
            }
          }
          return {
            id: u.id || idx + 1,
            name: u.name || u.email || "Unknown",
            email: u.email || "N/A",
            date: date
          };
        });
      setStudents(studentList);

      const totalStudents = studentList.length;
      const totalQuestions = (questions || []).length;
      const totalBanks = (banks || []).length;
      const avgPerformance = Math.round(((users || []).reduce((acc: number, u: any) => acc + (u.avgScore || 0), 0) / Math.max(1, totalStudents)) || 0);

      setStats([
        { label: "Total Students", value: totalStudents.toString(), change: "+0%", icon: Users, color: "primary" },
        { label: "Active Tests", value: "—", change: "+0%", icon: FileText, color: "accent" },
        { label: "Questions Bank", value: totalQuestions.toString(), change: "+0%", icon: Brain, color: "primary" },
        { label: "Avg Performance", value: `${avgPerformance}%`, change: "+0%", icon: TrendingUp, color: "accent" },
      ]);

      const pending = (users || [])
        .filter((u: any) => u.role === "pending")
        .map((u: any, idx: number) => {
          const timestamp = u.created_at;
          let date = new Date().toISOString();
          if (timestamp) {
            if (typeof timestamp === "number") {
              date = new Date(timestamp).toISOString();
            } else if (timestamp.toDate) {
              date = timestamp.toDate().toISOString();
            }
          }
          return {
            id: idx + 1,
            name: u.name || u.email || "Unknown",
            email: u.email || "N/A",
            date: date
          };
        });
      setStudentRequests(pending);
    } catch (err) {
      console.error("AdminDashboard data fetch error:", err);
      toast.error("Failed to fetch data");
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleMainContentClick = (e: React.MouseEvent) => {
    // Only collapse if clicking directly on main content, not on interactive elements
    if ((e.target as HTMLElement).closest('button, input, textarea, select, a')) {
      return;
    }
    if (!isSidebarCollapsed) {
      setIsSidebarCollapsed(true);
    }
  };

  const handleApprove = (id: number) => {
    console.log("Approved request:", id);
  };

  const handleReject = (id: number) => {
    console.log("Rejected request:", id);
  };

  const handleQuestionCreated = (question: Question) => {
    setQuestionBank([...questionBank, question]);
    setShowCreateQuestion(false);
  };

  const handleDeleteQuestion = (id: string) => {
    setQuestionBank(questionBank.filter(q => q.id !== id));
    toast.success("Question deleted from bank");
  };

  const toggleQuestionSelection = (id: string) => {
    setSelectedQuestions(prev =>
      prev.includes(id) ? prev.filter(qId => qId !== id) : [...prev, id]
    );
  };

  const filteredQuestions = questionBank.filter(q =>
    q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <AdminSidebar 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        onCollapse={setIsSidebarCollapsed}
        isCollapsed={isSidebarCollapsed}
      />

      {/* Header */}
      <AdminHeader />

      {/* Main Content */}
      <main
        onClick={handleMainContentClick}
        className={`flex-1 overflow-auto mt-[73px] transition-all duration-300 ${
          isSidebarCollapsed ? "ml-20" : "ml-72"
        }`}
      >
        <div className="container mx-auto px-8 py-8">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              <div>
                <h1 className="text-4xl font-bold mb-2">Welcome, Admin</h1>
                <p className="text-muted-foreground">
                  Here's what's happening with your platform today.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <GlassCard glow>
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 rounded-xl bg-${stat.color}/10 flex items-center justify-center`}>
                          <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                        </div>
                        <Badge variant="secondary" className="glass">
                          {stat.change}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <h3 className="text-3xl font-bold text-gradient">{stat.value}</h3>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>

              {/* Recent Activity */}
              <GlassCard>
                <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
                <div className="space-y-4">
                  {[
                    { action: "New student registered", time: "2 hours ago", type: "user" },
                    { action: "Test completed by 45 students", time: "5 hours ago", type: "test" },
                    { action: "Question bank updated", time: "1 day ago", type: "update" },
                  ].map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex items-center gap-4 p-4 rounded-lg glass-strong"
                    >
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-primary animate-glow-pulse" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.time}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* Student Management Tab */}
          {activeTab === "student-management" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-4xl font-bold mb-2">Student Management</h1>
                  <p className="text-muted-foreground">View and manage all registered students</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    onClick={fetchData}
                    disabled={isRefreshing}
                    className="glass hover:glow"
                    size="sm"
                  >
                    <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
                    Refresh
                  </Button>
                  <Badge variant="secondary" className="glass text-lg px-4 py-2">
                    {students.length} Students
                  </Badge>
                </div>
              </div>

              <div className="space-y-4">
                {students.length === 0 ? (
                  <p className="text-muted-foreground">No students registered yet.</p>
                ) : (
                  students.map((student, index) => (
                    <motion.div
                      key={student.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <GlassCard hover>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                            {student.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{student.name}</h3>
                            <p className="text-sm text-muted-foreground">{student.email}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Registered on {new Date(student.date).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </GlassCard>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          )}
          {/* Student Requests Tab */}
          {activeTab === "students" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-4xl font-bold mb-2">Student Requests</h1>
                  <p className="text-muted-foreground">Review and manage student applications</p>
                </div>
                <Badge variant="secondary" className="glass text-lg px-4 py-2">
                  {studentRequests.length} Pending
                </Badge>
              </div>

              <div className="space-y-4">
                {studentRequests.map((student, index) => (
                  <motion.div
                    key={student.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <GlassCard hover>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                            {student.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{student.name}</h3>
                            <p className="text-sm text-muted-foreground">{student.email}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Applied on {new Date(student.date).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleApprove(student.id)}
                            className="bg-primary hover:bg-primary/90 glow"
                          >
                            <Check className="w-4 h-4 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleReject(student.id)}
                            className="glass hover:bg-destructive hover:text-destructive-foreground"
                          >
                            <X className="w-4 h-4 mr-1" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Create Question Tab */}
          {activeTab === "create-question" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div>
                <h1 className="text-4xl font-bold mb-2">Create Question</h1>
                <p className="text-muted-foreground">Add new questions manually or generate with AI</p>
              </div>

              <CreateQuestionAdvanced />
            </motion.div>
          )}

          {/* Question Bank Tab */}
          {activeTab === "question-banks" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div>
                <h1 className="text-4xl font-bold mb-2">Question Banks</h1>
                <p className="text-muted-foreground">Create collections of questions for tests</p>
              </div>

              <QuestionBankManager />
            </motion.div>
          )}

          {/* Create Test Tab */}
          {activeTab === "tests" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div>
                <h1 className="text-4xl font-bold mb-2">Create New Test</h1>
                <p className="text-muted-foreground">Build a custom aptitude test from question banks</p>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Test Details */}
                <GlassCard glow>
                  <h3 className="font-bold text-xl mb-4 text-gradient">Test Details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Test Name</label>
                      <Input
                        placeholder="e.g., Advanced Quantitative Aptitude"
                        className="glass"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Duration (min)</label>
                        <Input type="number" placeholder="60" className="glass" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Pass %</label>
                        <Input type="number" placeholder="40" className="glass" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Description</label>
                      <Input
                        placeholder="Brief description of the test"
                        className="glass"
                      />
                    </div>
                  </div>
                </GlassCard>

                {/* Selected Questions Summary */}
                <GlassCard glow>
                  <h3 className="font-bold text-xl mb-4 text-gradient">Selected Questions</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-lg glass-strong">
                      <span className="text-sm">Total Questions</span>
                      <Badge variant="secondary" className="glass">
                        {selectedQuestions.length}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg glass-strong">
                      <span className="text-sm">Total Marks</span>
                      <Badge variant="secondary" className="glass">
                        {selectedQuestions.reduce((acc, id) => {
                          const q = questionBank.find(q => q.id === id);
                          return acc + (q?.marks || 0);
                        }, 0)}
                      </Badge>
                    </div>
                    <div className="max-h-48 overflow-y-auto space-y-2 mt-4">
                      {selectedQuestions.map(id => {
                        const q = questionBank.find(q => q.id === id);
                        return q ? (
                          <div key={id} className="p-2 rounded glass-strong text-sm">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs">{q.id}</span>
                              <X
                                className="w-4 h-4 cursor-pointer hover:text-destructive"
                                onClick={() => toggleQuestionSelection(id)}
                              />
                            </div>
                            <p className="text-xs text-muted-foreground truncate">{q.question}</p>
                          </div>
                        ) : null;
                      })}
                    </div>
                  </div>
                </GlassCard>
              </div>

              {/* Select Questions from Bank */}
              <GlassCard>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-xl text-gradient">Import Questions from Bank</h3>
                  <Badge variant="secondary" className="glass">
                    {questionBank.length} available
                  </Badge>
                </div>

                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by ID, question, or category..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 glass"
                  />
                </div>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {filteredQuestions.map((q, index) => (
                    <motion.div
                      key={q.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                      onClick={() => toggleQuestionSelection(q.id)}
                      className={`p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                        selectedQuestions.includes(q.id)
                          ? "glass-strong glow border-2 border-primary"
                          : "glass-strong hover:glass hover:glow"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <input
                              type="checkbox"
                              checked={selectedQuestions.includes(q.id)}
                              onChange={() => {}}
                              className="w-4 h-4 accent-primary"
                            />
                            <Badge variant="secondary" className="glass text-xs font-mono">
                              {q.id}
                            </Badge>
                            <Badge variant="outline" className="glass text-xs">
                              {q.category}
                            </Badge>
                            <Badge
                              className={`text-xs ${
                                q.difficulty === "Easy"
                                  ? "bg-green-500/20 text-green-400"
                                  : q.difficulty === "Medium"
                                  ? "bg-yellow-500/20 text-yellow-400"
                                  : "bg-red-500/20 text-red-400"
                              }`}
                            >
                              {q.difficulty}
                            </Badge>
                            <Badge variant="outline" className="glass text-xs">
                              {q.marks}m
                            </Badge>
                          </div>
                          <p className="text-sm font-medium">{q.question}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>

              {/* Publish Test Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-medium glow py-6 text-lg"
                  disabled={selectedQuestions.length === 0}
                  onClick={() => {
                    toast.success("Test created successfully!", {
                      description: `${selectedQuestions.length} questions added`,
                    });
                  }}
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Publish Test ({selectedQuestions.length} questions)
                </Button>
              </motion.div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
