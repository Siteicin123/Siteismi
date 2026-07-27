'use client';

import Link from 'next/link';
import { useState } from 'react';

type MenuItem = {
  id: string;
  title: string;
  url: string;
};

export default function Header({ 
  siteName = "The Lumaria", 
  announcementText = "", 
  menu = [] 
}: { 
  siteName?: string;
  announcementText?: string;
  menu?: MenuItem[];
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-gray-200 bg-white sticky top-0 z-50">
      {/* Announcement Bar */}
      {announcementText && (
        <div className="bg-primary text-white text-center text-xs py-2 uppercase tracking-widest font-sans">
          {announcementText}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Mobile menu button & Search (Left) */}
          <div className="flex items-center space-x-4 flex-1">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
            <div className="hidden lg:flex space-x-8 text-sm font-sans tracking-wide">
              {menu.map((item) => (
                <Link key={item.id} href={item.url} className="text-gray-900 hover:text-gray-600 transition">
                  {item.title}
                </Link>
              ))}
            </div>
            <button className="hidden lg:block p-2 text-gray-600 hover:text-gray-900">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </button>
          </div>

          {/* Logo (Center) */}
          <div className="flex-1 flex justify-center">
            <Link href="/" className="font-serif text-3xl tracking-wide text-gray-900">
              {siteName}
            </Link>
          </div>

          {/* Icons (Right) */}
          <div className="flex items-center justify-end space-x-4 flex-1">
            <Link href="/admin/login" className="hidden lg:flex p-2 text-gray-600 hover:text-gray-900 items-center space-x-1 text-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </Link>
            <Link href="/sepet" className="p-2 text-gray-600 hover:text-gray-900 relative">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
              <span className="absolute top-0 right-0 -mt-1 -mr-1 flex justify-center items-center bg-primary text-white w-4 h-4 rounded-full text-[10px]">0</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-4 shadow-lg absolute w-full left-0 font-sans">
          {menu.map((item) => (
            <Link key={item.id} href={item.url} className="block text-gray-900" onClick={() => setIsMobileMenuOpen(false)}>
              {item.title}
            </Link>
          ))}
          <Link href="/admin/login" className="block text-gray-900" onClick={() => setIsMobileMenuOpen(false)}>Oturum aç</Link>
        </div>
      )}
    </header>
  );
}
