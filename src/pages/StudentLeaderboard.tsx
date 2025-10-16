import { motion, AnimatePresence } from "framer-motion";
import { StudentSidebar } from "@/components/StudentSidebar";
import { StudentHeader } from "@/components/StudentHeader";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Trophy,
  Medal,
  Award,
  TrendingUp,
  Crown,
  Filter,
  Star,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  tests: number;
  avgScore: number;
  trend: "up" | "down" | "same";
  change: number;
  badge?: string;
}

const leaderboardData: LeaderboardEntry[] = [
  { rank: 1, name: "Emma Watson", score: 2850, tests: 28, avgScore: 95, trend: "up", change: 2, badge: "🏆" },
  { rank: 2, name: "Alex Johnson", score: 2720, tests: 30, avgScore: 92, trend: "up", change: 1, badge: "🥈" },
  { rank: 3, name: "Sarah Miller", score: 2680, tests: 26, avgScore: 91, trend: "same", change: 0, badge: "🥉" },
  { rank: 4, name: "Michael Chen", score: 2590, tests: 29, avgScore: 89, trend: "up", change: 3 },
  { rank: 5, name: "You", score: 2510, tests: 24, avgScore: 88, trend: "up", change: 2, badge: "⭐" },
  { rank: 6, name: "David Lee", score: 2480, tests: 27, avgScore: 87, trend: "down", change: -1 },
  { rank: 7, name: "Lisa Anderson", score: 2450, tests: 25, avgScore: 86, trend: "up", change: 1 },
  { rank: 8, name: "James Wilson", score: 2420, tests: 28, avgScore: 85, trend: "same", change: 0 },
  { rank: 9, name: "Maria Garcia", score: 2380, tests: 26, avgScore: 84, trend: "up", change: 2 },
  { rank: 10, name: "Robert Brown", score: 2350, tests: 24, avgScore: 83, trend: "down", change: -2 },
];

export default function StudentLeaderboard() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<"all" | "week" | "month">("all");

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500 animate-bounce" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-orange-600" />;
      default:
        return <span className="text-2xl font-bold text-muted-foreground">{rank}</span>;
    }
  };

  const getTrendIcon = (trend: string, change: number) => {
    if (trend === "same") return null;
    return (
      <motion.div
        animate={{ y: trend === "up" ? [-2, 2, -2] : [2, -2, 2] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className={`flex items-center gap-1 ${
          trend === "up" ? "text-green-500" : "text-red-500"
        }`}
      >
        <TrendingUp
          className={`w-4 h-4 ${trend === "down" ? "rotate-180" : ""}`}
        />
        <span className="text-xs font-bold">
          {change > 0 ? "+" : ""}
          {change}
        </span>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-background flex">
      <StudentSidebar />
      <StudentHeader />

      <div className="flex-1 ml-20 transition-all duration-300">
        <main className="container mx-auto px-4 py-8 mt-20">
          {/* Top 3 Podium */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-end justify-center gap-8 mb-8">
              {/* 2nd Place */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="relative"
              >
                <GlassCard glow className="w-48 h-56 flex flex-col items-center justify-end p-6 relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-gray-400/20 to-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                  <Avatar className="w-20 h-20 mb-3 relative z-10 border-4 border-gray-400">
                    <AvatarFallback className="text-2xl bg-gradient-to-br from-gray-400 to-gray-600">
                      {leaderboardData[1].name.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="font-bold text-center mb-1 relative z-10">
                    {leaderboardData[1].name}
                  </h3>
                  <p className="text-2xl font-bold text-gradient relative z-10">
                    {leaderboardData[1].score}
                  </p>
                  <Badge className="mt-2 bg-gray-400/20 text-gray-300 relative z-10">
                    2nd Place
                  </Badge>
                </GlassCard>
              </motion.div>

              {/* 1st Place */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="relative"
              >
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <GlassCard glow className="w-56 h-72 flex flex-col items-center justify-end p-6 relative overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-yellow-500/30 via-orange-500/20 to-transparent"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    />
                    <Crown className="absolute top-4 w-12 h-12 text-yellow-500 animate-pulse" />
                    <Avatar className="w-24 h-24 mb-3 relative z-10 border-4 border-yellow-500 shadow-lg shadow-yellow-500/50">
                      <AvatarFallback className="text-3xl bg-gradient-to-br from-yellow-500 to-orange-600">
                        {leaderboardData[0].name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="font-bold text-center mb-1 relative z-10">
                      {leaderboardData[0].name}
                    </h3>
                    <p className="text-3xl font-bold text-gradient relative z-10">
                      {leaderboardData[0].score}
                    </p>
                    <Badge className="mt-2 bg-yellow-500/20 text-yellow-500 relative z-10">
                      👑 Champion
                    </Badge>
                  </GlassCard>
                </motion.div>
              </motion.div>

              {/* 3rd Place */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="relative"
              >
                <GlassCard glow className="w-48 h-52 flex flex-col items-center justify-end p-6 relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                  <Avatar className="w-20 h-20 mb-3 relative z-10 border-4 border-orange-600">
                    <AvatarFallback className="text-2xl bg-gradient-to-br from-orange-600 to-orange-800">
                      {leaderboardData[2].name.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="font-bold text-center mb-1 relative z-10">
                    {leaderboardData[2].name}
                  </h3>
                  <p className="text-2xl font-bold text-gradient relative z-10">
                    {leaderboardData[2].score}
                  </p>
                  <Badge className="mt-2 bg-orange-600/20 text-orange-400 relative z-10">
                    3rd Place
                  </Badge>
                </GlassCard>
              </motion.div>
            </div>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-between mb-6"
          >
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <Trophy className="w-6 h-6 text-primary" />
              Full Rankings
            </h3>
            <div className="flex gap-2">
              <Button
                variant={filter === "all" ? "default" : "outline"}
                onClick={() => setFilter("all")}
                className="glass"
              >
                All Time
              </Button>
              <Button
                variant={filter === "week" ? "default" : "outline"}
                onClick={() => setFilter("week")}
                className="glass"
              >
                This Week
              </Button>
              <Button
                variant={filter === "month" ? "default" : "outline"}
                onClick={() => setFilter("month")}
                className="glass"
              >
                This Month
              </Button>
            </div>
          </motion.div>

          {/* Leaderboard Table */}
          <GlassCard glow>
            <div className="space-y-2">
              <AnimatePresence>
                {leaderboardData.map((entry, index) => (
                  <motion.div
                    key={entry.rank}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ delay: 0.05 * index }}
                    whileHover={{ scale: 1.02, x: 10 }}
                    className={`p-4 rounded-xl glass-strong flex items-center gap-4 cursor-pointer hover:glow transition-all duration-300 ${
                      entry.name === "You" ? "border-2 border-primary shadow-lg shadow-primary/30" : ""
                    }`}
                  >
                    {/* Rank */}
                    <div className="w-16 flex items-center justify-center">
                      {getRankIcon(entry.rank)}
                    </div>

                    {/* Avatar */}
                    <Avatar className={`w-12 h-12 ${entry.name === "You" ? "border-2 border-primary" : ""}`}>
                      <AvatarFallback className="bg-gradient-to-br from-primary to-accent">
                        {entry.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>

                    {/* Name & Badge */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-lg">
                          {entry.name}
                          {entry.name === "You" && (
                            <span className="ml-2 text-xs text-primary">(You)</span>
                          )}
                        </h4>
                        {entry.badge && <span className="text-xl">{entry.badge}</span>}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {entry.tests} tests • {entry.avgScore}% average
                      </p>
                    </div>

                    {/* Score */}
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gradient">{entry.score}</p>
                      <p className="text-xs text-muted-foreground">points</p>
                    </div>

                    {/* Trend */}
                    <div className="w-16 flex items-center justify-center">
                      {getTrendIcon(entry.trend, entry.change)}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </GlassCard>
        </main>
      </div>
    </div>
  );
}
