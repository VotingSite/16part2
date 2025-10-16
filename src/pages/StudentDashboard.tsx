import { motion } from "framer-motion";
import { GlassCard } from "@/components/GlassCard";
import { StudentSidebar } from "@/components/StudentSidebar";
import { StudentHeader } from "@/components/StudentHeader";
import { PublishedTests } from "@/components/PublishedTests";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  BookOpen,
  Clock,
  Trophy,
  TrendingUp,
  Calendar,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function StudentDashboard() {
  const navigate = useNavigate();

  const upcomingTests = [
    { id: 1, name: "Quantitative Aptitude", date: "2025-10-15", questions: 50, duration: "60 min" },
    { id: 2, name: "Logical Reasoning", date: "2025-10-18", questions: 40, duration: "45 min" },
    { id: 3, name: "Verbal Ability", date: "2025-10-22", questions: 45, duration: "50 min" },
  ];

  const recentResults = [
    { id: 1, name: "Data Interpretation", score: 85, total: 100, date: "2025-10-08" },
    { id: 2, name: "English Comprehension", score: 92, total: 100, date: "2025-10-05" },
    { id: 3, name: "Quantitative Methods", score: 78, total: 100, date: "2025-10-02" },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <StudentSidebar />

      {/* Header */}
      <StudentHeader />

      {/* Main Content */}
      <div className="flex-1 ml-20 transition-all duration-300">
        <main className="container mx-auto px-4 py-8 mt-20">
        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <GlassCard glow>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Tests</p>
                <h3 className="text-3xl font-bold text-gradient">24</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
            </div>
          </GlassCard>

          <GlassCard glow>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Upcoming</p>
                <h3 className="text-3xl font-bold text-gradient">3</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-accent" />
              </div>
            </div>
          </GlassCard>

          <GlassCard glow>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg Score</p>
                <h3 className="text-3xl font-bold text-gradient">85%</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
            </div>
          </GlassCard>

          <GlassCard glow>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Improvement</p>
                <h3 className="text-3xl font-bold text-gradient">+12%</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upcoming Tests */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-primary" />
              Upcoming Tests
            </h2>
            <div className="space-y-4">
              {upcomingTests.map((test, index) => (
                <motion.div
                  key={test.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <GlassCard hover glow>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-lg">{test.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {new Date(test.date).toLocaleDateString('en-US', { 
                            month: 'long', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}
                        </p>
                      </div>
                      <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        Scheduled
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-4 h-4" />
                        {test.questions} questions
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {test.duration}
                      </span>
                    </div>
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90 glow"
                      onClick={() => navigate(`/student/test/${test.id}`)}
                    >
                      Start Test
                    </Button>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recent Results */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Trophy className="w-6 h-6 text-accent" />
              Recent Results
            </h2>
            <div className="space-y-4">
              {recentResults.map((result, index) => (
                <motion.div
                  key={result.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <GlassCard hover>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-lg">{result.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {new Date(result.date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gradient">
                          {result.score}%
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {result.score}/{result.total}
                        </p>
                      </div>
                    </div>
                    <Progress value={result.score} className="h-2" />
                  </GlassCard>
                </motion.div>
              ))}
            </div>

            {/* Performance Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-6"
            >
              <GlassCard glow>
                <h3 className="font-semibold text-lg mb-4">Overall Performance</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Quantitative</span>
                      <span className="font-medium">88%</span>
                    </div>
                    <Progress value={88} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Logical Reasoning</span>
                      <span className="font-medium">82%</span>
                    </div>
                    <Progress value={82} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Verbal Ability</span>
                      <span className="font-medium">90%</span>
                    </div>
                    <Progress value={90} className="h-2" />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        </div>

        {/* Published Tests Section */}
        <PublishedTests />
        </main>
      </div>
    </div>
  );
}
