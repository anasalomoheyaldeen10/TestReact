import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200">
      <h1 className="text-5xl font-extrabold text-red-600 mb-6">
        Tailwind CSS Works!
      </h1>
      <p className="text-xl text-green-700 mb-4">
        استمتع بتنسيق الألوان مع Tailwind
      </p>
      <div className="flex gap-4">
        <div className="w-16 h-16 bg-yellow-400 rounded-full animate-bounce"></div>
        <div className="w-16 h-16 bg-blue-500 rounded-full animate-ping"></div>
        <div className="w-16 h-16 bg-purple-600 rounded-full animate-spin"></div>
      </div>
    </div>
  );
}

export default App;
