import { Scale, FileText, BarChart3, Settings, User, Shield, Brain, GitCompare, Calendar, BookOpen, Upload, TrendingUp, Sliders, BookText, Phone } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "./ui/dropdown-menu";
import { useState } from "react";
import { CallAgent } from "./CallAgent";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isCallAgentOpen, setIsCallAgentOpen] = useState(false);

  const mainNavItems = [
    { id: 'dashboard', label: 'My Files', icon: FileText },
    { id: 'features', label: 'AI Features', icon: Brain },
    { id: 'insights', label: 'Insights', icon: TrendingUp },
  ];

  const advancedFeatures = [
    { id: 'version-comparison', label: 'Version Comparison', icon: GitCompare },
    { id: 'obligations', label: 'Obligation Tracker', icon: Calendar },
    { id: 'playbook', label: 'Clause Playbook', icon: BookOpen },
    { id: 'bulk-analysis', label: 'Bulk Analysis', icon: Upload },
    { id: 'risk-scoring', label: 'Risk Scoring', icon: Sliders },
    { id: 'glossary', label: 'Legal Glossary', icon: BookText },
  ];

  return (
    <>
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.button 
              onClick={() => onNavigate('landing')}
              className="flex items-center gap-2"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center">
                <Scale className="h-6 w-6 text-[#A5D7E8]" />
              </div>
              <span className="text-xl text-[#0B2447]">LexiSummarize</span>
            </motion.button>

            {/* Navigation Items */}
            <div className="flex items-center gap-1">
              {mainNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <motion.div key={item.id} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Button
                      variant="ghost"
                      onClick={() => onNavigate(item.id)}
                      className={`gap-2 ${
                        isActive 
                          ? 'bg-[#0B2447] text-white hover:bg-[#0B2447]/90' 
                          : 'text-gray-700 hover:text-[#0B2447]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Button>
                  </motion.div>
                );
              })}

              {/* Advanced Features Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Button variant="ghost" className="gap-2 text-gray-700 hover:text-[#0B2447]">
                      <Brain className="h-4 w-4" />
                      More Tools
                    </Button>
                  </motion.div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  {advancedFeatures.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.id;
                    return (
                      <DropdownMenuItem
                        key={item.id}
                        onClick={() => onNavigate(item.id)}
                        className={`gap-2 cursor-pointer ${isActive ? 'bg-[#A5D7E8]/20' : ''}`}
                      >
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </DropdownMenuItem>
                    );
                  })}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => onNavigate('analytics')} className="gap-2 cursor-pointer">
                    <BarChart3 className="h-4 w-4" />
                    Analytics
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onNavigate('risk')} className="gap-2 cursor-pointer">
                    <Shield className="h-4 w-4" />
                    Risk Analysis
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onNavigate('settings')} className="gap-2 cursor-pointer">
                    <Settings className="h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Call Agent Button */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={() => setIsCallAgentOpen(true)}
                  className="gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg"
                >
                  <Phone className="h-4 w-4" />
                  Call Support
                </Button>
              </motion.div>
            </div>

            {/* User Avatar */}
            <motion.div whileHover={{ scale: 1.05 }}>
              <Avatar className="cursor-pointer">
                <AvatarFallback className="bg-[#A5D7E8] text-[#0B2447]">
                  <User className="h-5 w-5" />
                </AvatarFallback>
              </Avatar>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Call Agent Modal */}
      <CallAgent isOpen={isCallAgentOpen} onClose={() => setIsCallAgentOpen(false)} />
    </>
  );
}