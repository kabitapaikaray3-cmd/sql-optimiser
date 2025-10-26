import React, { useState } from 'react';
import { Database, BarChart3, Target, GitBranch, Menu, X, Cpu } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { path: "/", label: "Overview", icon: Database },
    { path: "/architecture", label: "Architecture", icon: GitBranch },
    { path: "/progress", label: "Progress", icon: BarChart3 },
    { path: "/objectives", label: "Objectives", icon: Target },
    { path: "/optimizer", label: "SQL Optimizer", icon: Cpu }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-gradient-to-r from-card to-card/80 border-b border-border shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo and brand */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Database className="w-4 h-4 sm:w-6 sm:h-6 text-background" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg sm:text-xl font-bold text-foreground">SQL Query Optimizer</h1>
              <p className="text-xs sm:text-sm text-muted-foreground">Intelligent Query Performance Enhancement</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <a key={item.path} href={item.path}>
                  <button
                    className={`flex items-center space-x-2 px-3 py-2 sm:px-4 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-gradient-primary text-background shadow-md" 
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                </a>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-3 sm:mt-4 pb-3 sm:pb-4">
            <div className="flex flex-col space-y-1 sm:space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <a 
                    key={item.path} 
                    href={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <button
                      className={`flex items-center space-x-2 w-full px-3 py-2 sm:px-4 sm:py-3 rounded-md text-sm sm:text-base font-medium transition-colors ${
                        isActive
                          ? "bg-gradient-primary text-background shadow-md" 
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span>{item.label}</span>
                    </button>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navigation;