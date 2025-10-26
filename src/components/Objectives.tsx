import React from 'react';
import { projectData } from '../data';

const Objectives = () => {
  // Icons for each objective (replacing Lucide icons with similar emojis)
  const objectiveIcons = ["🎯", "⚡", "📊", "🚀"];
  
  // Sample achievement data
  const achievementData = [
    { metric: "Query Performance", current: 73, target: 80, unit: "% improvement" },
    { metric: "Index Optimization", current: 91, target: 95, unit: "% accuracy" },
    { metric: "Response Time", current: 0.8, target: 0.5, unit: "seconds" },
    { metric: "Resource Efficiency", current: 65, target: 75, unit: "% reduction" }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero text-foreground">
      <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">Project Objectives</h1>
          <p className="text-lg sm:text-xl text-muted-foreground">
            Strategic goals and key performance indicators for the SQL Query Optimizer
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {projectData.objectives.map((objective, index) => (
            <div key={index} className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 sm:p-6 hover:bg-card/70 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="text-xl sm:text-2xl">{objectiveIcons[index] || "📝"}</div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold">Objective {index + 1}</h3>
                  <span className="inline-block mt-1 bg-sql-accent/20 text-sql-accent text-xs px-2 py-1 rounded-md">
                    Priority {index + 1}
                  </span>
                </div>
              </div>
              <p className="text-muted-foreground mb-4 text-sm sm:text-base">
                {objective}
              </p>
              
              <div className="space-y-2">
                <p className="text-sm font-medium">Key Metrics:</p>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-sql-primary rounded-full" />
                    <span className="text-xs sm:text-sm text-muted-foreground">Performance improvement</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-sql-primary rounded-full" />
                    <span className="text-xs sm:text-sm text-muted-foreground">Query optimization</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-semibold flex items-center space-x-2">
              <span className="text-lg">🎯</span>
              <span>Achievement Tracking</span>
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Current progress towards project milestones and performance targets
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {achievementData.map((item, index) => (
              <div key={index} className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-sm sm:text-base">{item.metric}</span>
                  <span className="text-xs bg-muted text-foreground px-2 py-1 rounded-md">
                    {item.current}{item.unit}
                  </span>
                </div>
                
                <div className="w-full bg-muted rounded-full h-2.5">
                  <div 
                    className="bg-sql-primary h-2.5 rounded-full" 
                    style={{ width: `${item.metric === "Response Time" ? 
                      ((item.target / item.current) * 100) : 
                      (item.current / item.target) * 100}%` }}
                  ></div>
                </div>
                
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Current: {item.current}{item.unit}</span>
                  <span>Target: {item.target}{item.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 sm:p-6">
            <div className="mb-4">
              <h3 className="text-base sm:text-lg font-semibold flex items-center space-x-2">
                <span className="text-sql-primary">📈</span>
                <span>Performance Goals</span>
              </h3>
            </div>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-sql-primary">80%</div>
                <p className="text-xs sm:text-sm text-muted-foreground">Target improvement</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs sm:text-sm">
                  <span>Execution time</span>
                  <span className="text-sql-primary">-73%</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span>Memory usage</span>
                  <span className="text-sql-primary">-42%</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span>CPU utilization</span>
                  <span className="text-sql-primary">-35%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 sm:p-6">
            <div className="mb-4">
              <h3 className="text-base sm:text-lg font-semibold flex items-center space-x-2">
                <span className="text-sql-secondary">🏆</span>
                <span>Quality Metrics</span>
              </h3>
            </div>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-sql-secondary">94.7%</div>
                <p className="text-xs sm:text-sm text-muted-foreground">Success rate</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs sm:text-sm">
                  <span>Index accuracy</span>
                  <span className="text-sql-primary">91.2%</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span>Query validation</span>
                  <span className="text-sql-primary">98.5%</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span>Optimization rate</span>
                  <span className="text-sql-primary">87.3%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 sm:p-6">
            <div className="mb-4">
              <h3 className="text-base sm:text-lg font-semibold flex items-center space-x-2">
                <span className="text-sql-warning">⚡</span>
                <span>Innovation Goals</span>
              </h3>
            </div>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-xl sm:text-3xl font-bold text-sql-warning">Next-Gen</div>
                <p className="text-xs sm:text-sm text-muted-foreground">AI-powered optimization</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs sm:text-sm">
                  <span>ML integration</span>
                  <span className="text-xs bg-muted text-foreground px-2 py-1 rounded-md">Planned</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span>Real-time learning</span>
                  <span className="text-xs bg-sql-primary/20 text-sql-primary px-2 py-1 rounded-md">In Progress</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span>Predictive analysis</span>
                  <span className="text-xs bg-muted text-foreground px-2 py-1 rounded-md">Research</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 sm:p-6 mt-6 sm:mt-8">
          <div className="mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-semibold">Project Timeline & Milestones</h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Key development phases and delivery milestones
            </p>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              <div className="text-center space-y-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-sql-secondary rounded-full flex items-center justify-center mx-auto">
                  <span className="text-xs sm:text-sm font-bold text-background">Q1</span>
                </div>
                <h4 className="font-medium text-sm sm:text-base">Foundation</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">Core architecture & parsing</p>
                <span className="inline-block text-xs bg-sql-secondary/20 text-sql-secondary px-2 py-1 rounded-md">Completed</span>
              </div>
              
              <div className="text-center space-y-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-sql-primary rounded-full flex items-center justify-center mx-auto">
                  <span className="text-xs sm:text-sm font-bold text-background">Q2</span>
                </div>
                <h4 className="font-medium text-sm sm:text-base">Optimization</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">Index & join optimization</p>
                <span className="inline-block text-xs bg-sql-primary/20 text-sql-primary px-2 py-1 rounded-md">Current</span>
              </div>
              
              <div className="text-center space-y-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-muted rounded-full flex items-center justify-center mx-auto">
                  <span className="text-xs sm:text-sm font-bold text-muted-foreground">Q3</span>
                </div>
                <h4 className="font-medium text-sm sm:text-base">Intelligence</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">ML & predictive analysis</p>
                <span className="inline-block text-xs bg-muted text-foreground px-2 py-1 rounded-md">Planned</span>
              </div>
              
              <div className="text-center space-y-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-muted rounded-full flex items-center justify-center mx-auto">
                  <span className="text-xs sm:text-sm font-bold text-muted-foreground">Q4</span>
                </div>
                <h4 className="font-medium text-sm sm:text-base">Scale</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">Enterprise & deployment</p>
                <span className="inline-block text-xs bg-muted text-foreground px-2 py-1 rounded-md">Future</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Objectives;