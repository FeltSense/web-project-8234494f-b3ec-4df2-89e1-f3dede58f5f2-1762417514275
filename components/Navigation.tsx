'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-gradient-to-b from-slate-950/80 via-slate-950/60 to-transparent border-b border-slate-800/40">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-16 sm:h-20">
      {/* Logo/Brand */}
      <div className="flex-shrink-0 group cursor-pointer">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative w-8 h-8 sm:w-10 sm:h-10">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            <div className="relative inset-0 bg-slate-950 rounded-lg flex items-center justify-center">
              <span className="text-cyan-400 font-bold text-xs sm:text-sm">IS</span>
            </div>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Imaginary Space
            </h1>
            <p className="text-xs text-slate-400 -mt-1">AI Intelligence</p>
          </div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-1 lg:gap-2">
        <Link href="/" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors duration-200 relative group">
          Home
          <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </Link>
        
        <a href="#about" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors duration-200 relative group">
          About
          <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </a>
        
        <a href="#services" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors duration-200 relative group">
          Services
          <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </a>
      </div>

      {/* CTA Button + Mobile Menu Toggle */}
      <div className="flex items-center gap-2 sm:gap-4">
        <button className="hidden sm:inline-flex px-5 py-2 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 rounded-lg transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 hover:shadow-xl">
          Get Started
        </button>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 rounded-lg hover:bg-slate-800/50 transition-colors duration-200" aria-label="Toggle menu">
          <div className="w-6 h-5 flex flex-col justify-between">
            <span className="w-full h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></span>
            <span className="w-full h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></span>
            <span className="w-full h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></span>
          </div>
        </button>
      </div>
    </div>
  </div>

  {/* Mobile Menu (shown when state is active) */}
  <div className="md:hidden border-t border-slate-800/40 bg-slate-950/95 backdrop-blur-md">
    <div className="px-4 py-4 space-y-2">
      <Link href="/" className="block px-4 py-3 text-sm font-medium text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50 rounded-lg transition-all duration-200">
        Home
      </Link>
      
      <a href="#about" className="block px-4 py-3 text-sm font-medium text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50 rounded-lg transition-all duration-200">
        About
      </a>
      
      <a href="#services" className="block px-4 py-3 text-sm font-medium text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50 rounded-lg transition-all duration-200">
        Services
      </a>

      <button className="w-full mt-4 px-4 py-3 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 rounded-lg transition-all duration-300">
        Get Started
      </button>
    </div>
  </div>
</nav>
  );
}