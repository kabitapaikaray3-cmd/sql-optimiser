// data.js
export const projectData = {
  title: "AI-Powered SQL Query Optimizer",
  student: {
    name: "Kabita Paikaray",
    id: "2021WC86535",
    email: "Kabita.paikaray@wipro.com"
  },
  supervisor: {
    name: "Zafar Iqubal",
    designation: "Operation Lead",
    email: "zafar.iqubal@wipro.com"
  },
  objectives: [
    "Analyze Query Patterns and Predict Optimal Execution Plans",
    "Adapt to Changing Database Schema and Workloads",
    "Improve Query Execution Time and Resource Utilization"
  ],
  timeline: [
    { week: "1-2", task: "Literature Review", deliverable: "Understanding of current SQL optimization techniques", status: "completed" },
    { week: "2-4", task: "Problem Definition", deliverable: "Clear problem statement and objectives", status: "completed" },
    { week: "5-6", task: "System Design", deliverable: "Detailed design document", status: "completed" },
    { week: "7-10", task: "Implementation", deliverable: "Functional prototype", status: "in-progress" },
    { week: "10-12", task: "Testing", deliverable: "Performance results", status: "not-started" },
    { week: "13-14", task: "Analysis", deliverable: "Insights and limitations", status: "not-started" },
    { week: "15", task: "Draft Compilation", deliverable: "First dissertation draft", status: "not-started" },
    { week: "16", task: "Finalization", deliverable: "Final dissertation", status: "not-started" }
  ],
  architecture: {
    components: [
      "Query Parser",
      "Feature Extractor",
      "Machine Learning Model",
      "Optimizer Interface",
      "Execution Engine",
      "Feedback Loop",
      "Data Repository"
    ],
    description: "The AI-powered optimizer analyzes SQL queries, extracts features, uses ML models to predict optimal execution plans, and continuously learns from feedback."
  }
};

export const demoQueries = [
  {
    id: 1,
    original: "SELECT * FROM users WHERE age > 30",
    optimized: "SELECT id, name, email FROM users WHERE age > 30 AND active = true",
    executionTime: {
      before: "4.2s",
      after: "1.5s"
    },
    improvements: [
      "Eliminated SELECT * wildcard",
      "Added index optimization",
      "Reduced data transfer by 65%",
      "Improved WHERE clause efficiency"
    ]
  },
  {
    id: 2,
    original: "SELECT * FROM orders JOIN customers ON orders.customer_id = customers.id",
    optimized: "SELECT orders.id, orders.amount, customers.name FROM orders USE INDEX (customer_idx) JOIN customers ON orders.customer_id = customers.id",
    executionTime: {
      before: "3.8s",
      after: "2.3s"
    },
    improvements: [
      "Added explicit index hint",
      "Specified required columns only",
      "Optimized JOIN performance",
      "Reduced memory usage by 40%"
    ]
  }
];