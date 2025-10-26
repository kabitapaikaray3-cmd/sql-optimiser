import React from 'react';

const Header = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100">
      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl shadow-2xl p-8 mb-8 border border-gray-600">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white">BIRLA INSTITUTE OF TECHNOLOGY AND SCIENCE, PILANI</h2>
            <p className="text-gray-400 mt-2">First Semester 2025-26 | CSIW ZG628T DISSERTATION</p>
          </div>
          
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              AI-Powered SQL Query Optimizer
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="bg-gradient-to-b from-gray-700 to-gray-800 p-6 rounded-xl border border-gray-600 shadow-md">
              <h3 className="text-xl font-semibold text-white mb-4 pb-2 border-b border-gray-600">Student</h3>
              <div className="space-y-3">
                <p className="flex justify-between">
                  <span className="text-gray-400 font-medium">Name:</span>
                  <span className="text-white">Kabita Paikaray</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-gray-400 font-medium">BITS ID:</span>
                  <span className="text-white">2021WC86535</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-gray-400 font-medium">Email:</span>
                  <span className="text-blue-400">Kabita.paikaray@wipro.com</span>
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-b from-gray-700 to-gray-800 p-6 rounded-xl border border-gray-600 shadow-md">
              <h3 className="text-xl font-semibold text-white mb-4 pb-2 border-b border-gray-600">Supervisor</h3>
              <div className="space-y-3">
                <p className="flex justify-between">
                  <span className="text-gray-400 font-medium">Name:</span>
                  <span className="text-white">Zafar Iqubal</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-gray-400 font-medium">Designation:</span>
                  <span className="text-white">Operation Lead</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-gray-400 font-medium">Email:</span>
                  <span className="text-blue-400">zafar.iqubal@wipro.com</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;