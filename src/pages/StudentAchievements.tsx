import { motion } from "framer-motion";
import { StudentSidebar } from "@/components/StudentSidebar";
import { StudentHeader } from "@/components/StudentHeader";
import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Trophy,
  Award,
  Star,
  Zap,
  Target,
  Crown,
  Flame,
  TrendingUp,
  Lock,
  CheckCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: any;
  color: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  rarity: "Common" | "Rare" | "Epic" | "Legendary";
  points: number;
}

const achievements: Achievement[] = [
  {
    id: 1,
    title: "First Steps",
    description: "Complete your first test",
    icon: Star,
    color: "from-blue-500 to-blue-600",
    unlocked: true,
    progress: 1,
    maxProgress: 1,
    rarity: "Common",
    points: 10,
  },
  {
    id: 2,
    title: "Perfect Score",
    description: "Score 100% in any test",
    icon: Trophy,
    color: "from-yellow-500 to-orange-600",
    unlocked: false,
    progress: 95,
    maxProgress: 100,
    rarity: "Epic",
    points: 100,
  },
  {
    id: 3,
    title: "Speed Demon",
    description: "Complete a test in under 30 minutes",
    icon: Zap,
    color: "from-purple-500 to-pink-600",
    unlocked: true,
    progress: 25,
    maxProgress: 30,
    rarity: "Rare",
    points: 50,
  },
  {
    id: 4,
    title: "Consistent Performer",
    description: "Maintain 80%+ score for 10 tests",
    icon: Target,
    color: "from-green-500 to-emerald-600",
    unlocked: false,
    progress: 7,
    maxProgress: 10,
    rarity: "Rare",
    points: 75,
  },
  {
    id: 5,
    title: "Top of the Class",
    description: "Reach rank 1 on the leaderboard",
    icon: Crown,
    color: "from-yellow-400 to-yellow-600",
    unlocked: false,
    progress: 5,
    maxProgress: 1,
    rarity: "Legendary",
    points: 200,
  },
  {
    id: 6,
    title: "Hot Streak",
    description: "Score above 90% in 5 consecutive tests",
    icon: Flame,
    color: "from-red-500 to-orange-600",
    unlocked: true,
    progress: 5,
    maxProgress: 5,
    rarity: "Epic",
    points: 100,
  },
  {
    id: 7,
    title: "Rising Star",
    description: "Improve your average score by 15%",
    icon: TrendingUp,
    color: "from-cyan-500 to-blue-600",
    unlocked: false,
    progress: 12,
    maxProgress: 15,
    rarity: "Rare",
    points: 60,
  },
  {
    id: 8,
    title: "Test Master",
    description: "Complete 50 tests",
    icon: Award,
    color: "from-indigo-500 to-purple-600",
    unlocked: false,
    progress: 24,
    maxProgress: 50,
    rarity: "Epic",
    points: 150,
  },
];

const rarityColors = {
  Common: "bg-gray-500/20 text-gray-400 border-gray-500/30",
  Rare: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Epic: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Legendary: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
};

export default function StudentAchievements() {
  const navigate = useNavigate();
  const totalPoints = achievements
    .filter((a) => a.unlocked)
    .reduce((acc, a) => acc + a.points, 0);
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="min-h-screen bg-background flex">
      <StudentSidebar />
      <StudentHeader />

      <div className="flex-1 ml-20 transition-all duration-300">
        <main className="container mx-auto px-4 py-8 mt-20">
          {/* Stats Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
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
                  <Badge className="bg-primary/20 text-primary">Total</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Achievements</p>
                <h3 className="text-4xl font-bold text-gradient">
                  {unlockedCount}/{achievements.length}
                </h3>
                <Progress
                  value={(unlockedCount / achievements.length) * 100}
                  className="mt-3 h-2"
                />
              </div>
            </GlassCard>

            <GlassCard glow className="relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent"
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <Star className="w-8 h-8 text-accent" />
                  <Badge className="bg-accent/20 text-accent">Points</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Total Points</p>
                <h3 className="text-4xl font-bold text-gradient">{totalPoints}</h3>
              </div>
            </GlassCard>

            <GlassCard glow className="relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-transparent"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <Flame className="w-8 h-8 text-orange-500" />
                  <Badge className="bg-orange-500/20 text-orange-400">Streak</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Current Streak</p>
                <h3 className="text-4xl font-bold text-gradient">7 days</h3>
              </div>
            </GlassCard>
          </motion.div>

          {/* Achievement Cards */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <Award className="w-6 h-6 text-primary" />
              Your Achievements
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="relative"
                >
                  <GlassCard
                    glow={achievement.unlocked}
                    className={`relative overflow-hidden h-full ${
                      !achievement.unlocked ? "opacity-70" : ""
                    }`}
                  >
                    {/* Animated background */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-20`}
                      animate={
                        achievement.unlocked
                          ? { rotate: 360 }
                          : { opacity: [0.1, 0.2, 0.1] }
                      }
                      transition={
                        achievement.unlocked
                          ? { duration: 20, repeat: Infinity, ease: "linear" }
                          : { duration: 2, repeat: Infinity }
                      }
                    />

                    <div className="relative z-10">
                      {/* Icon & Status */}
                      <div className="flex items-start justify-between mb-4">
                        <motion.div
                          className={`w-16 h-16 rounded-full bg-gradient-to-br ${achievement.color} flex items-center justify-center relative`}
                          animate={
                            achievement.unlocked
                              ? {
                                  boxShadow: [
                                    "0 0 20px rgba(139, 92, 246, 0.3)",
                                    "0 0 40px rgba(139, 92, 246, 0.6)",
                                    "0 0 20px rgba(139, 92, 246, 0.3)",
                                  ],
                                }
                              : {}
                          }
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          {achievement.unlocked ? (
                            <achievement.icon className="w-8 h-8 text-white" />
                          ) : (
                            <Lock className="w-8 h-8 text-white/50" />
                          )}
                          {achievement.unlocked && (
                            <motion.div
                              className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: 0.3 }}
                            >
                              <CheckCircle className="w-4 h-4 text-white" />
                            </motion.div>
                          )}
                        </motion.div>
                        <Badge className={rarityColors[achievement.rarity]}>
                          {achievement.rarity}
                        </Badge>
                      </div>

                      {/* Content */}
                      <h4 className="font-bold text-lg mb-2">{achievement.title}</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        {achievement.description}
                      </p>

                      {/* Progress */}
                      {!achievement.unlocked && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Progress</span>
                            <span className="font-bold">
                              {achievement.progress}/{achievement.maxProgress}
                            </span>
                          </div>
                          <Progress
                            value={
                              (achievement.progress / achievement.maxProgress) * 100
                            }
                            className="h-2"
                          />
                        </div>
                      )}

                      {/* Points */}
                      <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Points</span>
                        <motion.span
                          className="text-xl font-bold text-gradient"
                          animate={
                            achievement.unlocked
                              ? { scale: [1, 1.1, 1] }
                              : {}
                          }
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          +{achievement.points}
                        </motion.span>
                      </div>
                    </div>

                    {/* Unlock celebration particles */}
                    {achievement.unlocked && (
                      <div className="absolute inset-0 pointer-events-none">
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-primary rounded-full"
                            style={{
                              left: `${50 + Math.cos((i * 2 * Math.PI) / 5) * 30}%`,
                              top: `${50 + Math.sin((i * 2 * Math.PI) / 5) * 30}%`,
                            }}
                            animate={{
                              scale: [0, 1, 0],
                              opacity: [0, 1, 0],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: i * 0.2,
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
