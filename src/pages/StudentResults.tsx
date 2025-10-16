import { motion } from "framer-motion";
import { StudentSidebar } from "@/components/StudentSidebar";
import { StudentHeader } from "@/components/StudentHeader";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  TrendingUp,
  TrendingDown,
  Trophy,
  Target,
  Award,
  BarChart3,
  Calendar,
  CheckCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface TestResult {
  id: number;
  name: string;
  score: number;
  total: number;
  percentage: number;
  date: string;
  rank: number;
  totalParticipants: number;
  timeSpent: string;
}

const results: TestResult[] = [
  { id: 1, name: "Quantitative Aptitude", score: 85, total: 100, percentage: 85, date: "2025-10-10", rank: 12, totalParticipants: 150, timeSpent: "52 min" },
  { id: 2, name: "Logical Reasoning", score: 92, total: 100, percentage: 92, date: "2025-10-08", rank: 5, totalParticipants: 150, timeSpent: "40 min" },
  { id: 3, name: "Verbal Ability", score: 78, total: 100, percentage: 78, date: "2025-10-05", rank: 25, totalParticipants: 150, timeSpent: "48 min" },
  { id: 4, name: "Data Interpretation", score: 88, total: 100, percentage: 88, date: "2025-10-03", rank: 8, totalParticipants: 150, timeSpent: "35 min" },
  { id: 5, name: "General Knowledge", score: 75, total: 100, percentage: 75, date: "2025-10-01", rank: 30, totalParticipants: 150, timeSpent: "25 min" },
];

const categoryPerformance = [
  { name: "Quantitative", score: 85, trend: "up", change: 5 },
  { name: "Logical", score: 92, trend: "up", change: 8 },
  { name: "Verbal", score: 78, trend: "down", change: -3 },
  { name: "Data Analysis", score: 88, trend: "up", change: 6 },
  { name: "General", score: 75, trend: "up", change: 2 },
];

export default function StudentResults() {
  const navigate = useNavigate();
  const avgScore = Math.round(results.reduce((acc, r) => acc + r.percentage, 0) / results.length);

  return (
    <div className="min-h-screen bg-background flex">
      <StudentSidebar />
      <StudentHeader />

      <div className="flex-1 ml-20 transition-all duration-300">
        <main className="container mx-auto px-4 py-8 mt-20">
          {/* Performance Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          >
            <GlassCard glow className="relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <Trophy className="w-8 h-8 text-primary" />
                  <Badge className="bg-primary/20 text-primary">Overall</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Average Score</p>
                <h3 className="text-4xl font-bold text-gradient">{avgScore}%</h3>
              </div>
            </GlassCard>

            <GlassCard glow>
              <div className="flex items-center justify-between mb-2">
                <Target className="w-8 h-8 text-accent" />
                <Badge className="bg-accent/20 text-accent">Tests</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Completed</p>
              <h3 className="text-4xl font-bold text-gradient">{results.length}</h3>
            </GlassCard>

            <GlassCard glow>
              <div className="flex items-center justify-between mb-2">
                <Award className="w-8 h-8 text-primary" />
                <Badge className="bg-primary/20 text-primary">Rank</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Best Rank</p>
              <h3 className="text-4xl font-bold text-gradient">#5</h3>
            </GlassCard>

            <GlassCard glow>
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-8 h-8 text-accent" />
                <Badge className="bg-accent/20 text-accent">Growth</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Improvement</p>
              <h3 className="text-4xl font-bold text-gradient">+12%</h3>
            </GlassCard>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Category Performance Chart */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <GlassCard glow>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <BarChart3 className="w-6 h-6 text-primary" />
                  Category Performance
                </h3>
                <div className="space-y-6">
                  {categoryPerformance.map((cat, index) => (
                    <motion.div
                      key={cat.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{cat.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold text-gradient">
                            {cat.score}%
                          </span>
                          <motion.div
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            {cat.trend === "up" ? (
                              <TrendingUp className="w-5 h-5 text-green-500" />
                            ) : (
                              <TrendingDown className="w-5 h-5 text-red-500" />
                            )}
                          </motion.div>
                          <span
                            className={`text-sm font-medium ${
                              cat.trend === "up" ? "text-green-500" : "text-red-500"
                            }`}
                          >
                            {cat.change > 0 ? "+" : ""}
                            {cat.change}%
                          </span>
                        </div>
                      </div>
                      <div className="relative">
                        <Progress value={cat.score} className="h-3" />
                        <motion.div
                          className="absolute top-0 left-0 h-3 bg-gradient-to-r from-primary to-accent rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${cat.score}%` }}
                          transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                          style={{ boxShadow: "0 0 20px rgba(139, 92, 246, 0.5)" }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>

            {/* Recent Test Results */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <GlassCard glow>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-accent" />
                  Recent Test Results
                </h3>
                <div className="space-y-4 max-h-[600px] overflow-y-auto custom-scrollbar">
                  {results.map((result, index) => (
                    <motion.div
                      key={result.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      className="p-4 rounded-xl glass-strong hover:glow transition-all duration-300 cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-semibold text-lg mb-1">{result.name}</h4>
                          <p className="text-sm text-muted-foreground flex items-center gap-2">
                            <Calendar className="w-3 h-3" />
                            {new Date(result.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-gradient">
                            {result.percentage}%
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {result.score}/{result.total}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <Progress value={result.percentage} className="h-2" />

                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-primary" />
                            <span className="text-muted-foreground">
                              Rank: <span className="font-bold text-foreground">#{result.rank}</span> / {result.totalParticipants}
                            </span>
                          </div>
                          <span className="text-muted-foreground">
                            Time: <span className="font-bold text-foreground">{result.timeSpent}</span>
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>

          {/* Performance Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8"
          >
            <GlassCard glow>
              <h3 className="text-2xl font-bold mb-6">Performance Insights</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-6 rounded-xl glass-strong">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-bold mb-2">Strongest Area</h4>
                  <p className="text-2xl font-bold text-gradient mb-1">Logical Reasoning</p>
                  <p className="text-sm text-muted-foreground">92% average score</p>
                </div>

                <div className="p-6 rounded-xl glass-strong">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mb-4">
                    <Target className="w-6 h-6 text-accent" />
                  </div>
                  <h4 className="font-bold mb-2">Focus Area</h4>
                  <p className="text-2xl font-bold text-gradient mb-1">General Knowledge</p>
                  <p className="text-sm text-muted-foreground">75% - Room for improvement</p>
                </div>

                <div className="p-6 rounded-xl glass-strong">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-bold mb-2">Achievement</h4>
                  <p className="text-2xl font-bold text-gradient mb-1">Top 10%</p>
                  <p className="text-sm text-muted-foreground">Consistent performance</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
