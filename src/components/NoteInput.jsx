import React from 'react';
import useInput from '../hooks/useInput';
import { content } from '../utils/content';
import { useLocale } from '../contexts/LocaleContext';

const TITLE_CHAR_LIMIT = 50;

function NoteInput({ addNote }) {
  const [title, onTitleChange, setTitle] = useInput('');
  const [body, onBodyChange, setBody] = useInput('');
  const { locale } = useLocale();

  const onSubmitHandler = (event) => {
    event.preventDefault();
    if (title.trim() && body.trim()) {
      addNote({ title: title.trim(), body: body.trim() });
      setTitle('');
      setBody('');
    }
  };
  
  const titleLength = title.length;
  const isButtonDisabled = !title.trim() || !body.trim();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
      <form onSubmit={onSubmitHandler} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder={content[locale].addPage.titlePlaceholder}
            value={title}
            onChange={(event) => {
              if (event.target.value.length <= TITLE_CHAR_LIMIT) {
                onTitleChange(event);
              }
            }}
            className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl py-3 px-4 text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
          />
          <div className="text-right mt-2 text-xs text-gray-400">
            {titleLength}/{TITLE_CHAR_LIMIT}
          </div>
        </div>
        
        <textarea
          placeholder={content[locale].addPage.bodyPlaceholder}
          value={body}
          onChange={onBodyChange}
          rows="6"
          className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl py-3 px-4 text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none"
        />
        
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isButtonDisabled}
            className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-xl transition-all shadow-sm hover:shadow-md"
          >
            {content[locale].addPage.createButton}
          </button>
        </div>
      </form>
    </div>
  );
}

export default NoteInput;