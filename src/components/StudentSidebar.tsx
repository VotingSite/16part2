import { motion } from "framer-motion";
import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Home,
  Calendar,
  TrendingUp,
  Trophy,
  Award,
  User,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
} from "lucide-react";
import { useState } from "react";

interface NavItem {
  id: string;
  label: string;
  icon: any;
  path: string;
}

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard Overview", icon: Home, path: "/student" },
  { id: "tests", label: "Upcoming Tests", icon: Calendar, path: "/student/tests" },
  { id: "results", label: "Results / Performance", icon: TrendingUp, path: "/student/results" },
  { id: "leaderboard", label: "Leaderboard", icon: Trophy, path: "/student/leaderboard" },
  { id: "achievements", label: "Achievements", icon: Award, path: "/student/achievements" },
  { id: "minigames", label: "Mini Games", icon: Gamepad2, path: "/student/minigames" },
  { id: "profile", label: "Profile", icon: User, path: "/student/profile" },
  { id: "settings", label: "Settings", icon: Settings, path: "/student/settings" },
];

export function StudentSidebar() {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleNavClick = () => {
    // Auto-collapse on navigation
    setIsCollapsed(true);
  };

  return (
    <motion.aside
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed left-0 top-0 h-screen glass-strong border-r backdrop-blur-2xl z-40 transition-all duration-300 ${
        isCollapsed ? "w-20" : "w-72"
      }`}
    >
      {/* Logo Section */}
      <motion.div
        className="p-6 border-b border-white/10"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg glow shrink-0">
            A
          </div>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="font-bold text-lg text-gradient">Aptitude Test X</h2>
              <p className="text-xs text-muted-foreground">Student Portal</p>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-4">
        <nav className="py-4 space-y-2">
        {navItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 * index }}
          >
            <NavLink
              to={item.path}
              onClick={handleNavClick}
              end
              className={({ isActive }) =>
                `group relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "glass-strong glow text-primary font-medium"
                    : "hover:glass hover:text-primary"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* Active indicator strip */}
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-r-full glow-strong" />
                  )}

                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="shrink-0"
                  >
                    <item.icon className="w-5 h-5" />
                  </motion.div>

                  {/* Label */}
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="whitespace-nowrap group-hover:text-gradient transition-all duration-300"
                    >
                      {item.label}
                    </motion.span>
                  )}

                  {/* Tooltip for collapsed state */}
                  {isCollapsed && (
                    <div className="absolute left-full ml-2 px-3 py-2 bg-popover text-popover-foreground rounded-lg shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap text-sm glass-strong z-50">
                      {item.label}
                    </div>
                  )}

                  {/* Hover glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    animate={{
                      x: [-100, 100],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </>
              )}
            </NavLink>
          </motion.div>
        ))}
        </nav>
      </ScrollArea>

      {/* Bottom Actions */}
      <motion.div
        className="p-4 border-t border-white/10 space-y-3"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {/* Collapse Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`glass hover:glow transition-all duration-300 ${
            isCollapsed ? "w-full" : "w-10 h-10"
          } p-0 flex items-center justify-center`}
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <motion.div
            animate={{ rotate: isCollapsed ? 180 : 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="flex items-center justify-center"
          >
            {isCollapsed ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <ChevronLeft className="w-5 h-5" />
            )}
          </motion.div>
        </Button>

        {/* Logout */}
        <Button
          variant="outline"
          onClick={() => navigate("/")}
          className={`glass hover:glow hover:bg-destructive/10 hover:text-destructive transition-all duration-300 ${
            isCollapsed ? "w-full justify-center px-2" : "w-full"
          }`}
        >
          <LogOut className="w-4 h-4" />
          {!isCollapsed && <span className="ml-2">Logout</span>}
        </Button>
      </motion.div>

      {/* Decorative glow orbs */}
      <div className="absolute top-1/4 -right-8 w-32 h-32 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-8 w-32 h-32 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
    </motion.aside>
  );
}
