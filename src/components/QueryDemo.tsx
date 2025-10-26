import React, { useState } from 'react';
import { demoQueries } from '../data';

const QueryDemo = () => {
  const [selectedQuery, setSelectedQuery] = useState(0);

  return (
    <section className="p-6 md:p-12 bg-gray-50 rounded-lg max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Query Optimization Demo
      </h2>

      <div className="flex items-center mb-8 justify-center gap-3">
        <label className="text-gray-700 font-medium">Select Sample Query:</label>
        <select
          className="border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={selectedQuery}
          onChange={(e) => setSelectedQuery(parseInt(e.target.value))}
        >
          {demoQueries.map((query, index) => (
            <option key={query.id} value={index}>
              Query {query.id}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col md:flex-row gap-6 md:gap-8 mb-8 items-start">
        {/* Original Query */}
        <div className="flex-1 bg-white p-4 rounded-lg shadow-md">
          <h4 className="font-semibold text-gray-700 mb-2">Original Query</h4>
          <pre className="bg-gray-100 p-3 rounded-md overflow-auto text-sm">
            {demoQueries[selectedQuery].original}
          </pre>
        </div>

        {/* Arrow */}
        <div className="hidden md:flex items-center text-3xl text-gray-400 font-bold">
          →
        </div>

        {/* Optimized Query */}
        <div className="flex-1 bg-white p-4 rounded-lg shadow-md border-l-4 border-green-400 relative">
          <h4 className="font-semibold text-gray-700 mb-2">Optimized Query</h4>
          <pre className="bg-gray-100 p-3 rounded-md overflow-auto text-sm">
            {demoQueries[selectedQuery].optimized}
          </pre>
          <div className="absolute top-2 right-2 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
            {demoQueries[selectedQuery].improvements.join(', ')}
          </div>
        </div>
      </div>

      {/* Optimization Steps / Explanation */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h4 className="font-semibold text-gray-700 mb-3">How AI Optimization Works:</h4>
        <ul className="list-disc list-inside space-y-1 text-gray-600 text-sm">
          <li>Analyzes query patterns and historical performance data</li>
          <li>Uses machine learning to predict optimal execution plans</li>
          <li>Considers database schema and current workload</li>
          <li>Continuously learns and improves from feedback</li>
        </ul>
      </div>
    </section>
  );
};

export default QueryDemo;
