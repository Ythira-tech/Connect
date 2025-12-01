import React from 'react';

export const AuthInput = ({ label, type = 'text', placeholder, icon, ...props }) => {
  return (
    <div className="mb-6">
      <label className="block text-gray-700 text-sm font-semibold mb-2">
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <span className="text-gray-500 text-lg">{icon}</span>
        </div>
        <input
          type={type}
          placeholder={placeholder}
          className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 bg-white hover:border-green-300"
          {...props}
        />
      </div>
    </div>
  );
};

export const AuthButton = ({ children, loading = false, ...props }) => {
  return (
    <button
      className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-2xl hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
      {...props}
    >
      {loading ? (
        <div className="flex items-center justify-center">
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
          Processing...
        </div>
      ) : (
        children
      )}
    </button>
  );
};