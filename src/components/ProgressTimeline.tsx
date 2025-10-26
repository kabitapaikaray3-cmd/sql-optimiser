// ProgressTimeline.jsx
import React from "react";
import { projectData } from "../data";

const ProgressTimeline = () => {
  // Status icons mapping
  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 sm:w-5 sm:h-5 text-green-400"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
        );
      case "in-progress":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 animate-pulse"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
              clipRule="evenodd"
            />
          </svg>
        );
      case "not-started":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
              clipRule="evenodd"
            />
          </svg>
        );
      default:
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
              clipRule="evenodd"
            />
          </svg>
        );
    }
  };

  // Status color mapping
  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-400";
      case "in-progress":
        return "bg-blue-400";
      case "not-started":
        return "bg-gray-600";
      default:
        return "bg-gray-600";
    }
  };

  // Status text mapping
  const getStatusText = (status) => {
    switch (status) {
      case "completed":
        return "Completed";
      case "in-progress":
        return "In Progress";
      case "not-started":
        return "Not Started";
      default:
        return "Not Started";
    }
  };

  // Calculate progress statistics
  const completedTasks = projectData.timeline.filter(item => item.status === "completed").length;
  const inProgressTasks = projectData.timeline.filter(item => item.status === "in-progress").length;
  const totalTasks = projectData.timeline.length;
  const progressPercentage = Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="min-h-screen bg-gradient-hero text-foreground">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
        {/* Header Section */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <h1 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold mb-2 sm:mb-3 lg:mb-4">
            Project Timeline (16 Weeks)
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground">
            Real-time tracking of project progress and milestones
          </p>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6 lg:mb-8">
          {/* Overall Progress Card */}
          <div className="bg-card/50 backdrop-blur-sm rounded-lg border border-border p-3 sm:p-4 lg:p-6">
            <div className="flex items-center space-x-2 mb-3 sm:mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 sm:w-5 sm:h-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>
              <h3 className="text-sm sm:text-base lg:text-lg font-semibold">
                Overall Progress
              </h3>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <div className="w-full bg-muted rounded-full h-2 sm:h-2.5">
                <div
                  className="bg-sql-primary h-2 sm:h-2.5 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
              <div className="flex flex-col xs:flex-row xs:justify-between text-xs sm:text-sm gap-1">
                <span className="text-muted-foreground">
                  {completedTasks} of {totalTasks} phases completed
                </span>
                <span className="font-medium">{progressPercentage}%</span>
              </div>
            </div>
          </div>

          {/* Current Status Card */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700 p-3 sm:p-4 lg:p-6">
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold mb-3 sm:mb-4">Current Status</h3>
            <div className="space-y-2">
              <span className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium bg-blue-500 text-white">
                Implementation Phase
              </span>
              <p className="text-xs sm:text-sm text-gray-400">
                {completedTasks} phases completed, {inProgressTasks} in progress
              </p>
              <div className="flex items-center space-x-1 sm:space-x-2 text-xs text-gray-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3 h-3"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Next milestone: Testing Phase</span>
              </div>
            </div>
          </div>

          {/* Performance Card */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700 p-3 sm:p-4 lg:p-6 md:col-span-2 xl:col-span-1">
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold mb-3 sm:mb-4">Project Health</h3>
            <div className="text-center space-y-2">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-green-400">On Track</div>
              <p className="text-xs sm:text-sm text-gray-400">
                {inProgressTasks > 0 ? `${inProgressTasks} phase(s) in progress` : 'All phases completed'}
              </p>
              <span className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium border border-gray-600 text-gray-300">
                {completedTasks}/{totalTasks} Phases
              </span>
            </div>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700 p-3 sm:p-4 lg:p-6 mb-4 sm:mb-6 lg:mb-8">
          <div className="mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold">Project Timeline</h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              Detailed breakdown of each project phase and its current status
            </p>
          </div>

          <div className="space-y-4 sm:space-y-6 lg:space-y-8">
            {projectData.timeline.map((item, index) => (
              <div
                key={index}
                className="flex items-start space-x-3 sm:space-x-4 relative"
              >
                {/* Timeline connector line */}
                {index < projectData.timeline.length - 1 && (
                  <div className="absolute left-4 sm:left-5 top-8 w-0.5 h-6 sm:h-8 bg-gray-700 -z-10" />
                )}

                {/* Status icon */}
                <div className="flex-shrink-0">
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${getStatusColor(
                      item.status
                    )}`}
                  >
                    {getStatusIcon(item.status)}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-grow min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1 sm:mb-2 gap-1 sm:gap-2">
                    <h3 className="text-sm sm:text-base font-semibold truncate">{item.task}</h3>
                    <div className="flex items-center space-x-2">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          item.status === "completed"
                            ? "bg-green-400/20 text-green-400"
                            : item.status === "in-progress"
                            ? "bg-blue-400/20 text-blue-400"
                            : "bg-gray-600/20 text-gray-400"
                        }`}
                      >
                        {getStatusText(item.status)}
                      </span>
                      <span className="text-xs sm:text-sm text-gray-400 whitespace-nowrap">
                        Week {item.week}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-400 line-clamp-2">{item.deliverable}</p>

                  {item.status === "in-progress" && (
                    <div className="mt-2 sm:mt-3">
                      <div className="w-full bg-gray-700 rounded-full h-1.5">
                        <div
                          className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
                          style={{ width: "65%" }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        In progress...
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
          {/* Status Overview Card */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700 p-3 sm:p-4 lg:p-6">
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold mb-3 sm:mb-4">Status Overview</h3>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm text-gray-400">Completed</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-400/20 text-green-400">
                  {completedTasks} phases
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm text-gray-400">In Progress</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-400/20 text-blue-400">
                  {inProgressTasks} phases
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm text-gray-400">Not Started</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-600/20 text-gray-400">
                  {totalTasks - completedTasks - inProgressTasks} phases
                </span>
              </div>
            </div>
          </div>

          {/* Resource Usage Card */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700 p-3 sm:p-4 lg:p-6">
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold mb-3 sm:mb-4">Resource Usage</h3>
            <div className="space-y-2 sm:space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-gray-400">Budget</span>
                  <span>42%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-1.5">
                  <div
                    className="bg-green-400 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: "42%" }}
                  ></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-gray-400">Time</span>
                  <span>{progressPercentage}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-1.5">
                  <div
                    className="bg-blue-400 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-gray-400">Personnel</span>
                  <span>75%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-1.5">
                  <div
                    className="bg-yellow-400 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: "75%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Card */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700 p-3 sm:p-4 lg:p-6 md:col-span-2 lg:col-span-1">
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold mb-3 sm:mb-4">Project Metrics</h3>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm text-gray-400">Phases Completed</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-400/20 text-green-400">
                  {completedTasks}/{totalTasks}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm text-gray-400">On Schedule</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-400/20 text-green-400">
                  {progressPercentage >= 50 ? 'Yes' : 'Slightly behind'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm text-gray-400">Quality Score</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-400/20 text-green-400">
                  94%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTimeline;