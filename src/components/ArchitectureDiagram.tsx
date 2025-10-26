import React from 'react';
import { projectData } from '../data';
import { Database, Cpu, Zap, CheckCircle, GitBranch, ArrowRight } from 'lucide-react';

const ArchitectureDiagram = () => {
  // Function to get appropriate icon for each component
  const getIcon = (componentName) => {
    const iconMap = {
      "SQL Query": Database,
      "Query Parser": Cpu,
      "Feature Extractor": Zap,
      "ML Model": CheckCircle,
      "Optimizer Interface": GitBranch,
      "Execution Engine": Database,
      "Feedback Loop": GitBranch
    };
    return iconMap[componentName] || Database;
  };

  // Component data matching the structure in the main code
  const components = [
    {
      name: "SQL Query",
      description: "Input Query",
      connections: ["Query Parser"]
    },
    {
      name: "Query Parser",
      description: "Parses SQL syntax",
      connections: ["Feature Extractor"]
    },
    {
      name: "Feature Extractor",
      description: "Extracts query features",
      connections: ["ML Model"]
    },
    {
      name: "ML Model",
      description: "Predicts optimal plan",
      connections: ["Optimizer Interface"],
      primary: true
    },
    {
      name: "Optimizer Interface",
      description: "Generates execution plan",
      connections: ["Execution Engine"]
    },
    {
      name: "Execution Engine",
      description: "Executes the query",
      connections: ["Feedback Loop"]
    },
    {
      name: "Feedback Loop",
      description: "Learns from results",
      connections: ["ML Model"],
      secondary: true
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero text-foreground">
      <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">System Architecture</h1>
          <p className="text-lg sm:text-xl text-muted-foreground">
            Comprehensive overview of the SQL Query Optimizer architecture and data flow
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {components.map((component, index) => {
            const Icon = getIcon(component.name);
            
            return (
              <div 
                key={index} 
                className={`bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 sm:p-6 hover:bg-card/70 transition-all duration-300 ${
                  component.primary ? "ring-2 ring-sql-primary" : component.secondary ? "ring-2 ring-sql-accent" : ""
                }`}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center ${
                    component.primary 
                      ? "bg-gradient-primary" 
                      : component.secondary
                      ? "bg-gradient-secondary"
                      : "bg-muted"
                  }`}>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-background" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold">{component.name}</h3>
                    <span className="inline-block mt-1 px-2 py-1 bg-muted text-xs rounded-md">
                      Step {index + 1}
                    </span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 text-sm sm:text-base">
                  {component.description}
                </p>
                
                {component.connections.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Connects to:</p>
                    <div className="flex flex-wrap gap-2">
                      {component.connections.map((connection, connIndex) => (
                        <span key={connIndex} className="px-2 py-1 text-xs border border-border rounded-md">
                          {connection}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <GitBranch className="w-4 h-4 sm:w-5 sm:h-5" />
            <h2 className="text-lg sm:text-xl font-semibold">Data Flow Process</h2>
          </div>
          <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">
            Step-by-step processing pipeline from query input to optimized output
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 py-4 sm:py-6">
            {components.map((component, index) => (
              <div key={index} className="flex items-center">
                <div className="flex flex-col items-center space-y-2">
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ${
                    component.primary 
                      ? "bg-gradient-primary" 
                      : component.secondary
                      ? "bg-gradient-secondary"
                      : "bg-muted"
                  }`}>
                    <span className="text-xs sm:text-sm font-bold text-background">{index + 1}</span>
                  </div>
                  <span className="text-xs text-center text-muted-foreground max-w-16 sm:max-w-20">
                    {component.name.split(' ')[0]}
                  </span>
                </div>
                {index < components.length - 1 && (
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground mx-2 sm:mx-3" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 sm:p-6">
            <h3 className="text-lg sm:text-xl font-semibold mb-4">Key Features</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-sql-primary" />
                <span className="text-sm sm:text-base">Real-time query analysis</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-sql-primary" />
                <span className="text-sm sm:text-base">Intelligent index recommendations</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-sql-primary" />
                <span className="text-sm sm:text-base">Join operation optimization</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-sql-primary" />
                <span className="text-sm sm:text-base">Performance validation</span>
              </li>
            </ul>
          </div>

          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 sm:p-6">
            <h3 className="text-lg sm:text-xl font-semibold mb-4">Performance Metrics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm sm:text-base">Average Optimization</span>
                <span className="px-2 py-1 bg-sql-primary/20 text-sql-primary text-xs rounded-md">68% faster</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm sm:text-base">Success Rate</span>
                <span className="px-2 py-1 bg-sql-primary/20 text-sql-primary text-xs rounded-md">94.7%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm sm:text-base">Processing Time</span>
                <span className="px-2 py-1 bg-sql-primary/20 text-sql-primary text-xs rounded-md">&lt; 2s</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm sm:text-base">Index Accuracy</span>
                <span className="px-2 py-1 bg-sql-primary/20 text-sql-primary text-xs rounded-md">91.2%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 text-muted-foreground">
          <p className="text-sm sm:text-base">{projectData.architecture.description}</p>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureDiagram;