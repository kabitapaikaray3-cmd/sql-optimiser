import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import {
  Loader2,
  Wand2,
  Database,
  Clock,
  Gauge,
  Lightbulb,
  Brain,
  TrendingUp,
} from "lucide-react";

// Mock ML Service (in real app, this would call your ML backend)
class MLQueryOptimizer {
  private trainedModel: any;

  constructor() {
    this.trainedModel = this.loadModel();
  }

  // Simulate loading a pre-trained ML model
  private loadModel() {
    return {
      predictPerformance: (query: string) => ({
        confidence: 0.87,
        predictedExecutionTime: Math.random() * 1000,
        complexityScore: Math.random() * 100,
      }),
      suggestOptimizations: (query: string) => this.generateMLSuggestions(query),
      classifyQueryPattern: (query: string) => this.classifyQueryType(query),
    };
  }

  // ML-based pattern classification
  private classifyQueryType(query: string): string {
    const features = this.extractFeatures(query);
    
    // Simulate ML classification (in reality, this would use a trained classifier)
    if (features.joinCount > 2) return "complex_join";
    if (features.subqueryCount > 0) return "nested_query";
    if (features.aggregationCount > 0) return "analytical_query";
    return "simple_select";
  }

  // Feature extraction for ML model
  private extractFeatures(query: string) {
    const lowerQuery = query.toLowerCase();
    return {
      length: query.length,
      joinCount: (lowerQuery.match(/\bjoin\b/g) || []).length,
      subqueryCount: (lowerQuery.match(/\bselect\b.*\bselect\b/gi) || []).length,
      whereClauseCount: (lowerQuery.match(/\bwhere\b/g) || []).length,
      aggregationCount: (lowerQuery.match(/\b(count|sum|avg|max|min)\b/g) || []).length,
      distinctCount: (lowerQuery.match(/\bdistinct\b/g) || []).length,
      groupByCount: (lowerQuery.match(/\bgroup by\b/g) || []).length,
      orderByCount: (lowerQuery.match(/\border by\b/g) || []).length,
    };
  }

  // ML-based optimization suggestions
  private generateMLSuggestions(query: string): Array<{
    type: string;
    suggestion: string;
    confidence: number;
    impact: "high" | "medium" | "low";
  }> {
    const features = this.extractFeatures(query);
    const suggestions = [];

    // ML-based pattern recognition for optimizations
    if (features.joinCount > 3) {
      suggestions.push({
        type: "join_optimization",
        suggestion: "Consider denormalizing tables or using materialized views for frequent multi-join queries",
        confidence: 0.92,
        impact: "high" as const,
      });
    }

    if (features.subqueryCount > 0) {
      suggestions.push({
        type: "subquery_optimization",
        suggestion: "Replace correlated subqueries with JOINs for better performance",
        confidence: 0.88,
        impact: "high" as const,
      });
    }

    if (features.distinctCount > 0 && features.groupByCount === 0) {
      suggestions.push({
        type: "distinct_optimization",
        suggestion: "DISTINCT might be unnecessary - analyze if duplicates are possible",
        confidence: 0.76,
        impact: "medium" as const,
      });
    }

    if (query.toLowerCase().includes("like '%") && features.whereClauseCount > 0) {
      suggestions.push({
        type: "index_optimization",
        suggestion: "Leading wildcards prevent index usage - consider full-text search",
        confidence: 0.94,
        impact: "high" as const,
      });
    }

    if (features.length > 1000) {
      suggestions.push({
        type: "query_structure",
        suggestion: "Very long query detected - consider breaking into multiple focused queries",
        confidence: 0.81,
        impact: "medium" as const,
      });
    }

    return suggestions;
  }

  // Main ML optimization method
  async optimizeWithML(originalQuery: string) {
    // Simulate API call to ML service
    await new Promise(resolve => setTimeout(resolve, 2000));

    const features = this.extractFeatures(originalQuery);
    const predictions = this.trainedModel.predictPerformance(originalQuery);
    const suggestions = this.trainedModel.suggestOptimizations(originalQuery);
    const queryType = this.trainedModel.classifyQueryPattern(originalQuery);

    return {
      optimizedQuery: this.applyMLOptimizations(originalQuery, suggestions),
      suggestions,
      predictions,
      queryType,
      features,
      confidence: predictions.confidence,
    };
  }

  // Apply ML-suggested optimizations
  private applyMLOptimizations(query: string, suggestions: any[]): string {
    let optimized = query;

    suggestions.forEach(suggestion => {
      switch (suggestion.type) {
        case "subquery_optimization":
          // Simple pattern-based transformation (in reality, this would be more sophisticated)
          optimized = optimized.replace(
            /WHERE\s+EXISTS\s*\(\s*SELECT\s+1\s+FROM\s+(\w+)\s+WHERE\s+(\w+\.\w+\s*=\s*\w+\.\w+)\s*\)/gi,
            "JOIN $1 ON $2"
          );
          break;
        case "distinct_optimization":
          optimized = optimized.replace(
            /SELECT\s+DISTINCT/gi,
            "SELECT /* Consider if DISTINCT is necessary */ DISTINCT"
          );
          break;
        // Add more ML-driven transformations
      }
    });

    return optimized;
  }
}

const SQLOptimizer = () => {
  const [inputQuery, setInputQuery] = useState("");
  const [optimizedQuery, setOptimizedQuery] = useState("");
  const [mlResults, setMlResults] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [useML, setUseML] = useState(true);

  const mlOptimizer = new MLQueryOptimizer();

  const basicOptimizationRules = [
    {
      pattern: /\bSELECT\s+\*\s+FROM/gi,
      replacement: "SELECT [specific_columns] FROM",
      explanation: "Avoid using SELECT *. Specify only required columns.",
    },
    // ... other basic rules from original code
  ];

  const optimizeQuery = async () => {
    if (!inputQuery.trim()) return;

    setIsLoading(true);

    try {
      if (useML) {
        // Use ML-powered optimization
        const mlResult = await mlOptimizer.optimizeWithML(inputQuery);
        setMlResults(mlResult);
        setOptimizedQuery(mlResult.optimizedQuery);
      } else {
        // Use basic rule-based optimization (fallback)
        await new Promise(resolve => setTimeout(resolve, 1000));
        let optimized = inputQuery;
        basicOptimizationRules.forEach(rule => {
          optimized = optimized.replace(rule.pattern, rule.replacement);
        });
        setOptimizedQuery(optimized);
        setMlResults(null);
      }
    } catch (error) {
      console.error("Optimization failed:", error);
      // Fallback to basic optimization
      let optimized = inputQuery;
      basicOptimizationRules.forEach(rule => {
        optimized = optimized.replace(rule.pattern, rule.replacement);
      });
      setOptimizedQuery(optimized);
      setMlResults(null);
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-4 sm:px-6 py-4 sm:py-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-6 sm:mb-8 text-foreground"
        >
          AI-Powered SQL Query Optimizer
        </motion.h1>

        {/* ML Toggle */}
        <Card className="mb-6 bg-card/50 backdrop-blur-sm border-border">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-500" />
              <span className="font-semibold">Machine Learning Mode</span>
            </div>
            <Button
              variant={useML ? "default" : "outline"}
              onClick={() => setUseML(!useML)}
              className={useML ? "bg-purple-600 hover:bg-purple-700" : ""}
            >
              {useML ? "Enabled" : "Disabled"}
            </Button>
          </CardContent>
        </Card>

        <Card className="mb-6 sm:mb-8 bg-card/50 backdrop-blur-sm border-border">
          <CardContent className="p-4 sm:p-6">
            <Textarea
              placeholder="Paste your SQL query here..."
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              className="min-h-[120px] sm:min-h-[150px] mb-4 bg-input border-border text-sm sm:text-base"
            />
            <Button
              onClick={optimizeQuery}
              disabled={isLoading || !inputQuery.trim()}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm sm:text-base"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {useML ? "AI Optimizing..." : "Optimizing..."}
                </>
              ) : (
                <>
                  {useML ? <Brain className="mr-2 h-4 w-4" /> : <Wand2 className="mr-2 h-4 w-4" />}
                  {useML ? "AI Optimize Query" : "Optimize Query"}
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {optimizedQuery && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6"
          >
            {/* Results */}
            <Card className="bg-card/50 backdrop-blur-sm border-border">
              <CardContent className="p-4 sm:p-6 space-y-4">
                <h2 className="text-lg sm:text-xl font-semibold flex items-center gap-2 text-foreground">
                  <Database className="h-4 w-4 sm:h-5 sm:w-5 text-sql-primary" />
                  {useML ? "AI-Optimized Query" : "Optimized Query"}
                </h2>
                <pre className="bg-code-bg text-code-text p-3 sm:p-4 rounded-lg overflow-x-auto text-xs sm:text-sm">
                  {optimizedQuery}
                </pre>
              </CardContent>
            </Card>

            {/* ML Insights */}
            {useML && mlResults && (
              <Card className="bg-card/50 backdrop-blur-sm border-border">
                <CardContent className="p-4 sm:p-6 space-y-4">
                  <h2 className="text-lg sm:text-xl font-semibold flex items-center gap-2 text-foreground">
                    <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-purple-500" />
                    AI Analysis
                  </h2>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span>Query Type:</span>
                      <span className="font-medium capitalize">{mlResults.queryType.replace('_', ' ')}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span>Confidence:</span>
                      <span className="font-medium text-green-500">
                        {(mlResults.confidence * 100).toFixed(1)}%
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span>Predicted Performance:</span>
                      <span className="font-medium">
                        {mlResults.predictions.predictedExecutionTime.toFixed(0)}ms
                      </span>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">AI Suggestions:</h3>
                      <div className="space-y-2">
                        {mlResults.suggestions.map((suggestion: any, index: number) => (
                          <div
                            key={index}
                            className={`p-2 rounded border-l-4 ${
                              suggestion.impact === "high"
                                ? "border-red-400 bg-red-50 dark:bg-red-900/20"
                                : suggestion.impact === "medium"
                                ? "border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20"
                                : "border-green-400 bg-green-50 dark:bg-green-900/20"
                            }`}
                          >
                            <div className="flex justify-between items-start">
                              <span className="font-medium text-sm">{suggestion.suggestion}</span>
                              <span className="text-xs px-2 py-1 rounded bg-gray-200 dark:bg-gray-700">
                                {(suggestion.confidence * 100).toFixed(0)}%
                              </span>
                            </div>
                            <div className="flex justify-between mt-1">
                              <span className="text-xs capitalize">{suggestion.type.replace('_', ' ')}</span>
                              <span className={`text-xs font-medium ${
                                suggestion.impact === "high" ? "text-red-600" :
                                suggestion.impact === "medium" ? "text-yellow-600" : "text-green-600"
                              }`}>
                                {suggestion.impact} impact
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SQLOptimizer;