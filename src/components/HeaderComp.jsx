import React from 'react';

function HeaderComp() {
  return (
    <header className="flex justify-between items-center px-6 md:px-12 py-4 bg-white/70 backdrop-blur-md border-b border-white/30 shadow-sm sticky top-0 z-50">
      {/* Branding */}
      <div className="flex items-center space-x-2 text-2xl font-bold text-indigo-600 tracking-wide">
        <span className="font-mono">Air for Share</span>
      </div>

      {/* Navigation */}
      <nav className="hidden md:flex space-x-6 text-gray-600 text-sm">
        <a href="#" className="hover:text-indigo-600 transition">How it works</a>
        <a href="#" className="hover:text-indigo-600 transition">Download</a>
        <a href="#" className="hover:text-indigo-600 transition">Upgrade</a>
        <a href="#" className="hover:text-indigo-600 transition">Feedback</a>
        <a href="#" className="text-indigo-600 font-semibold hover:underline">Login / Register</a>
      </nav>
    </header>
  );
}

export default HeaderComp;
