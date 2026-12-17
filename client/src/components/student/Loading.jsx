import React from "react";

const Loading = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-white">
      {/* Loading Spinner */}
      <div className="relative flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-green-100 border-t-green-600 rounded-full animate-spin"></div>

        <div className="absolute w-8 h-8 bg-green-50 rounded-full"></div>
      </div>

      {/* Loading Text */}
      <h2 className="mt-6 text-lg font-semibold text-gray-800">Loading...</h2>

      <p className="mt-2 text-sm text-gray-500">
        Please wait while we prepare your learning experience.
      </p>

      {/* Animated Dots */}
      <div className="flex items-center gap-2 mt-4">
        <span className="w-2 h-2 bg-green-600 rounded-full animate-bounce"></span>
        <span className="w-2 h-2 bg-green-600 rounded-full animate-bounce [animation-delay:150ms]"></span>
        <span className="w-2 h-2 bg-green-600 rounded-full animate-bounce [animation-delay:300ms]"></span>
      </div>
    </div>
  );
};

export default Loading;
