import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/ThemeToggle";
import { User, Settings, LogOut, ChevronDown } from "lucide-react";

export function StudentHeader() {
  const navigate = useNavigate();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 right-0 left-20 z-30 glass-strong border-b backdrop-blur-2xl"
    >
      <div className="container mx-auto px-8 py-4 flex items-center justify-end gap-3">
        <ThemeToggle />
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              className="glass hover:glow transition-all duration-300 flex items-center gap-2"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                A
              </div>
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 glass-strong backdrop-blur-2xl">
            <DropdownMenuItem 
              onClick={() => navigate("/student/profile")}
              className="cursor-pointer hover:glass transition-all duration-300 flex items-center gap-3 py-3"
            >
              <User className="w-4 h-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => navigate("/student/settings")}
              className="cursor-pointer hover:glass transition-all duration-300 flex items-center gap-3 py-3"
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => navigate("/")}
              className="cursor-pointer hover:bg-destructive/10 hover:text-destructive transition-all duration-300 flex items-center gap-3 py-3"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.header>
  );
}
