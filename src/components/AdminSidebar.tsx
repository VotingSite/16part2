import { motion } from "framer-motion";
import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  BarChart3,
  Users,
  FileText,
  Plus,
  Brain,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState, useEffect } from "react";

interface NavItem {
  id: string;
  label: string;
  icon: any;
  action?: () => void;
}

interface AdminSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onCollapse?: (collapsed: boolean) => void;
  isCollapsed?: boolean;
}

export function AdminSidebar({ activeTab, onTabChange, onCollapse, isCollapsed: externalCollapsed }: AdminSidebarProps) {
  const navigate = useNavigate();
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  
  // Use external collapsed state if provided, otherwise use internal
  const isCollapsed = externalCollapsed !== undefined ? externalCollapsed : internalCollapsed;

  const handleCollapseToggle = () => {
    const newValue = !isCollapsed;
    if (externalCollapsed === undefined) {
      setInternalCollapsed(newValue);
    }
    onCollapse?.(newValue);
  };

  // Keyboard shortcut for collapse/expand (Ctrl/Cmd + B)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault();
        handleCollapseToggle();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems: NavItem[] = [
    { id: "overview", label: "Dashboard", icon: BarChart3 },
    { 
      id: "student-management", 
      label: "Student Management", 
      icon: Users,
      action: () => navigate("/admin/students")
    },
    { id: "students", label: "Student Requests", icon: FileText },
    { id: "create-question", label: "Create Question", icon: Plus },
    { id: "question-banks", label: "Question Banks", icon: Brain },
    { id: "tests", label: "Create Test", icon: FileText },
  ];

  const handleNavClick = (item: NavItem) => {
    if (item.action) {
      item.action();
    } else {
      onTabChange(item.id);
    }
    // Auto-collapse on navigation
    handleCollapseToggle();
  };

  return (
    <>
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
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white font-bold text-lg glow-strong shrink-0">
              A
            </div>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="font-bold text-lg text-gradient">Admin Portal</h2>
                <p className="text-xs text-muted-foreground">Control Center</p>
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
              <button
                onClick={() => handleNavClick(item)}
                className={`group relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 w-full ${
                  activeTab === item.id
                    ? "glass-strong glow text-primary font-medium"
                    : "hover:glass hover:text-primary"
                }`}
              >
                {/* Active indicator strip */}
                {activeTab === item.id && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-accent to-primary rounded-r-full glow-strong" />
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
                  className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/5 to-accent/0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  animate={{
                    x: [-100, 100],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </button>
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
          onClick={handleCollapseToggle}
          className="glass hover:glow transition-all duration-300 w-10 h-10 p-0"
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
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
      <div className="absolute top-1/4 -right-8 w-32 h-32 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-8 w-32 h-32 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
    </motion.aside>

    {/* Floating Expand Button - Only visible when collapsed */}
    {isCollapsed && (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ delay: 0.3 }}
        className="fixed left-2 top-20 z-50"
      >
        <Button
          onClick={handleCollapseToggle}
          size="icon"
          className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary hover:from-accent/90 hover:to-primary/90 text-white shadow-lg glow transition-all duration-300 hover:scale-110"
          title="Expand sidebar"
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </motion.div>
    )}
    </>
  );
}
