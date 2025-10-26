import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Database, Zap, TrendingUp, Code, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { demoQueries } from "../data";

const Index = () => {
  const currentQuery = demoQueries[0];

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-8">
        {/* Student details with gradient background */}
        <div className="bg-gradient-hero rounded-lg shadow-lg p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground">
              BIRLA INSTITUTE OF TECHNOLOGY AND SCIENCE, PILANI
            </h2>
            <p className="text-muted-foreground mt-2 text-sm sm:text-base">
              First Semester 2025-26 | CSIW ZG628T DISSERTATION
            </p>
          </div>

          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              AI-Powered SQL Query Optimizer
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mt-8 sm:mt-12">
            <div className="bg-card/50 backdrop-blur-sm p-4 sm:p-6 rounded-lg border border-border">
              <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-4 pb-2 border-b border-border">
                Student
              </h3>
              <div className="space-y-2 sm:space-y-3">
                <p className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                  <span className="text-muted-foreground font-medium text-sm sm:text-base">
                    Name:
                  </span>
                  <span className="text-foreground text-sm sm:text-base">Kabita Paikaray</span>
                </p>
                <p className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                  <span className="text-muted-foreground font-medium text-sm sm:text-base">
                    BITS ID:
                  </span>
                  <span className="text-foreground text-sm sm:text-base">2021WC86535</span>
                </p>
                <p className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                  <span className="text-muted-foreground font-medium text-sm sm:text-base">
                    Email:
                  </span>
                  <span className="text-foreground text-sm sm:text-base break-all sm:break-normal">
                    Kabita.paikaray@wipro.com
                  </span>
                </p>
              </div>
            </div>

            <div className="bg-card/50 backdrop-blur-sm p-4 sm:p-6 rounded-lg border border-border">
              <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-4 pb-2 border-b border-border">
                Supervisor
              </h3>
              <div className="space-y-2 sm:space-y-3">
                <p className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                  <span className="text-muted-foreground font-medium text-sm sm:text-base">
                    Name:
                  </span>
                  <span className="text-foreground text-sm sm:text-base">Zafar Iqubal</span>
                </p>
                <p className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                  <span className="text-muted-foreground font-medium text-sm sm:text-base">
                    Designation:
                  </span>
                  <span className="text-foreground text-sm sm:text-base">Operation Lead</span>
                </p>
                <p className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                  <span className="text-muted-foreground font-medium text-sm sm:text-base">
                    Email:
                  </span>
                  <span className="text-foreground text-sm sm:text-base break-all sm:break-normal">
                    zafar.iqubal@wipro.com
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
            <Database className="w-8 h-8 sm:w-10 sm:h-10 text-background" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4">
            SQL Query Optimizer
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-4 sm:mb-6 max-w-2xl mx-auto px-4">
            Intelligent query analysis and optimization powered by advanced
            algorithms. Reduce execution time by up to 80% with automated
            performance enhancements.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 px-4">
            <Link to="/architecture">
              <Button className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
                <Database className="w-4 h-4 mr-2" />
                View Architecture
              </Button>
            </Link>
            <Link to="/progress">
              <Button variant="outline" className="w-full sm:w-auto">
                <TrendingUp className="w-4 h-4 mr-2" />
                Track Progress
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12 px-4 sm:px-0">
          <Card className="bg-card/50 backdrop-blur-sm border-border text-center">
            <CardContent className="pt-4 sm:pt-6 p-4 sm:p-6">
              <div className="text-2xl sm:text-3xl font-bold text-sql-primary mb-2">
                73%
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Average Performance Gain
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border text-center">
            <CardContent className="pt-4 sm:pt-6 p-4 sm:p-6">
              <div className="text-2xl sm:text-3xl font-bold text-sql-secondary mb-2">
                2.1s
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Average Time Saved
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border text-center">
            <CardContent className="pt-4 sm:pt-6 p-4 sm:p-6">
              <div className="text-2xl sm:text-3xl font-bold text-sql-accent mb-2">
                94.7%
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Optimization Success Rate
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border text-center">
            <CardContent className="pt-4 sm:pt-6 p-4 sm:p-6">
              <div className="text-2xl sm:text-3xl font-bold text-sql-warning mb-2">
                &lt; 2s
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">Analysis Time</p>
            </CardContent>
          </Card>
        </div>

        {/* Query Example */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Code className="w-5 h-5 text-sql-error" />
                <span>Original Query</span>
                <Badge variant="destructive" className="bg-sql-error">
                  Slow: {currentQuery.executionTime.before}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="bg-code-bg p-4 rounded-lg text-sm overflow-x-auto">
                <code className="text-code-text font-mono">
                  {currentQuery.original}
                </code>
              </pre>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="w-5 h-5 text-sql-secondary" />
                <span>Optimized Query</span>
                <Badge variant="default" className="bg-sql-secondary">
                  Fast: {currentQuery.executionTime.after}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="bg-code-bg p-4 rounded-lg text-sm overflow-x-auto">
                <code className="text-code-text font-mono">
                  {currentQuery.optimized}
                </code>
              </pre>
            </CardContent>
          </Card>
        </div>

        {/* Improvements */}
        <Card className="bg-card/50 backdrop-blur-sm border-border mb-12">
          <CardHeader>
            <CardTitle>Optimization Improvements</CardTitle>
            <CardDescription>
              Key enhancements applied to improve query performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuery.improvements.map((improvement, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-sql-secondary rounded-full" />
                  <span className="text-sm">{improvement}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/architecture">
            <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/70 transition-all duration-300 cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>System Architecture</span>
                  <ArrowRight className="w-5 h-5" />
                </CardTitle>
                <CardDescription>
                  Explore the technical architecture and data flow
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/progress">
            <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/70 transition-all duration-300 cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Progress Timeline</span>
                  <ArrowRight className="w-5 h-5" />
                </CardTitle>
                <CardDescription>
                  Track optimization progress in real-time
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/objectives">
            <Card className="bg-card/50 backdrop-blur-sm border-border hover:bg-card/70 transition-all duration-300 cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Project Objectives</span>
                  <ArrowRight className="w-5 h-5" />
                </CardTitle>
                <CardDescription>
                  Review goals and performance metrics
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>

        {/* Footer */}
        <div className="w-full">
          <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-10 mt-12 w-full">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-6">
                {/* Left Section */}
                <div className="text-center md:text-left space-y-2">
                  <h3 className="text-xl font-semibold">
                    AI-Powered SQL Query Optimizer
                  </h3>
                  <p className="text-gray-400 text-sm">
                    M.Tech Dissertation Project
                  </p>
                </div>

                {/* Right Section */}
                <div className="text-center md:text-right space-y-1">
                  <p className="text-sm">
                    Birla Institute of Technology and Science, Pilani
                  </p>
                  <p className="text-sm">First Semester 2025-26</p>
                  <p className="text-gray-400 text-xs mt-2">
                    © 2025 Kabita Paikaray
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400 text-xs">
                Built by Kabita Paikaray
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Index;
