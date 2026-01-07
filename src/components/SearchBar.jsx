import React from 'react'; 
import { Search } from 'lucide-react';
import { useLocale } from '../contexts/LocaleContext'; 
import { content } from '../utils/content';

function SearchBar({ keyword, keywordChange }) {
  const { locale } = useLocale();

  const handleChange = (event) => {
    keywordChange(event.target.value);
  };

  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="w-5 h-5 text-gray-400" />
      </div>
      <input
        type="text"
        placeholder={content[locale].searchPlaceholder}
        value={keyword}
        onChange={handleChange}
        className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 dark:text-gray-200 placeholder:text-gray-500 dark:placeholder:text-gray-400 transition-shadow"
      />
    </div>
  );
}

export default SearchBar;