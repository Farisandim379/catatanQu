// src/pages/NotFoundPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Home, FileQuestion } from 'lucide-react';
import { useLocale } from '../contexts/LocaleContext';
import { content } from '../utils/content';

function NotFoundPage() {
  const { locale } = useLocale();
  const text = content[locale].notFoundPage;

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            {/* Background circle with gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"></div>
            
            {/* Icon container */}
            <div className="relative bg-gray-100 dark:bg-gray-800 p-8 rounded-full border-4 border-gray-200 dark:border-gray-700">
              <FileQuestion className="w-24 h-24 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>

        {/* 404 Text */}
        <h1 className="text-8xl font-black text-gray-800 dark:text-gray-200 mb-4 tracking-tight">
          404
        </h1>

        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
          {text.title}
        </h2>

        {/* Message */}
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
          {text.message}
        </p>

        {/* Button */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
        >
          <Home className="w-5 h-5" />
          {text.homeLink}
        </Link>

        {/* Decorative elements */}
        <div className="mt-12 flex justify-center gap-2">
          <div className="w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;