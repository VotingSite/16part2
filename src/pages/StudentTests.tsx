import { motion } from "framer-motion";
import { StudentSidebar } from "@/components/StudentSidebar";
import { StudentHeader } from "@/components/StudentHeader";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Clock,
  Calendar,
  PlayCircle,
  AlertCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Test {
  id: number;
  name: string;
  date: string;
  questions: number;
  duration: string;
  status: "Available" | "Scheduled" | "In Progress";
  difficulty: "Easy" | "Medium" | "Hard";
}

const upcomingTests: Test[] = [
  { id: 1, name: "Quantitative Aptitude", date: "2025-10-15", questions: 50, duration: "60 min", status: "Available", difficulty: "Medium" },
  { id: 2, name: "Logical Reasoning", date: "2025-10-18", questions: 40, duration: "45 min", status: "Scheduled", difficulty: "Hard" },
  { id: 3, name: "Verbal Ability", date: "2025-10-22", questions: 45, duration: "50 min", status: "Scheduled", difficulty: "Easy" },
  { id: 4, name: "Data Interpretation", date: "2025-10-25", questions: 35, duration: "40 min", status: "Available", difficulty: "Medium" },
  { id: 5, name: "General Knowledge", date: "2025-10-28", questions: 30, duration: "30 min", status: "Scheduled", difficulty: "Easy" },
  { id: 6, name: "Current Affairs", date: "2025-11-01", questions: 25, duration: "25 min", status: "Available", difficulty: "Easy" },
];

export default function StudentTests() {
  const navigate = useNavigate();

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "Hard":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      default:
        return "bg-primary/20 text-primary border-primary/30";
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <StudentSidebar />
      <StudentHeader />

      <div className="flex-1 ml-20 transition-all duration-300">
        <main className="container mx-auto px-4 py-8 mt-20">
          {/* Floating particles background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-primary/30 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -150, 0],
                  x: [0, Math.random() * 50 - 25, 0],
                  opacity: [0, 0.8, 0],
                  scale: [0, 1.5, 0],
                }}
                transition={{
                  duration: 4 + Math.random() * 3,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                }}
              />
            ))}
          </div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          >
            <GlassCard glow className="relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent"
                animate={{
                  x: [-100, 100],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              <div className="relative z-10">
                <p className="text-sm text-muted-foreground mb-1">Available Now</p>
                <h3 className="text-3xl font-bold text-gradient">
                  {upcomingTests.filter((t) => t.status === "Available").length}
                </h3>
              </div>
            </GlassCard>

            <GlassCard glow className="relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-accent/10 to-transparent"
                animate={{
                  x: [-100, 100],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 1,
                }}
              />
              <div className="relative z-10">
                <p className="text-sm text-muted-foreground mb-1">Scheduled</p>
                <h3 className="text-3xl font-bold text-gradient">
                  {upcomingTests.filter((t) => t.status === "Scheduled").length}
                </h3>
              </div>
            </GlassCard>

            <GlassCard glow className="relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-transparent"
                animate={{
                  x: [-100, 100],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 2,
                }}
              />
              <div className="relative z-10">
                <p className="text-sm text-muted-foreground mb-1">Total Questions</p>
                <h3 className="text-3xl font-bold text-gradient">
                  {upcomingTests.reduce((acc, test) => acc + test.questions, 0)}
                </h3>
              </div>
            </GlassCard>
          </motion.div>

          {/* Test Cards with Floating Animation */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingTests.map((test, index) => (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  y: -15,
                  scale: 1.02,
                  transition: { duration: 0.3, type: "spring", stiffness: 300 }
                }}
              >
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 3 + (index * 0.3),
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2,
                  }}
                >
                <GlassCard glow hover className="group relative overflow-hidden h-full">
                  {/* Animated background gradient */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-transparent opacity-0 group-hover:opacity-100"
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />

                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-xl mb-2 text-gradient group-hover:scale-105 transition-transform">
                          {test.name}
                        </h3>
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground">
                            {new Date(test.date).toLocaleDateString("en-US", {
                              month: "long",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      <motion.div
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          test.status === "Available"
                            ? "bg-primary/20 text-primary border border-primary/30"
                            : "bg-accent/20 text-accent border border-accent/30"
                        }`}
                        animate={{
                          boxShadow:
                            test.status === "Available"
                              ? [
                                  "0 0 10px rgba(139, 92, 246, 0.3)",
                                  "0 0 20px rgba(139, 92, 246, 0.6)",
                                  "0 0 10px rgba(139, 92, 246, 0.3)",
                                ]
                              : undefined,
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {test.status}
                      </motion.div>
                      <Badge className={getDifficultyColor(test.difficulty)}>
                        {test.difficulty}
                      </Badge>
                    </div>

                    {/* Details */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                      <span className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        {test.questions} questions
                      </span>
                      <span className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {test.duration}
                      </span>
                    </div>

                    {/* Action Button */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        className={`w-full ${
                          test.status === "Available"
                            ? "bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 glow"
                            : "bg-muted hover:bg-muted/80"
                        } font-medium transition-all duration-300`}
                        disabled={test.status !== "Available"}
                        onClick={() => test.status === "Available" && navigate(`/student/test/${test.id}`)}
                      >
                        {test.status === "Available" ? (
                          <>
                            <PlayCircle className="w-4 h-4 mr-2" />
                            Start Test
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-4 h-4 mr-2" />
                            Coming Soon
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </div>

                  {/* Decorative corner element */}
                  <motion.div
                    className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100"
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                  />
                </GlassCard>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
