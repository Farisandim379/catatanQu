import React from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2, FiArchive, FiInbox, FiCalendar } from 'react-icons/fi';
import { showFormattedDate } from '../utils';

function NoteItem({ note, onDelete, onArchive }) {
  return (
    <article className="bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md p-5 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-700">
      <Link to={`/notes/${note.id}`} className="flex flex-col h-full flex-grow">
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-1 break-words line-clamp-2">{note.title}</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 flex items-center gap-1.5">
          <FiCalendar className="w-3 h-3" />
          {showFormattedDate(note.createdAt)}
        </p>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed break-words text-sm line-clamp-4 flex-grow">{note.body}</p>
      </Link>
      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-end gap-2">
        <button onClick={() => onArchive(note.id)} className="p-2 text-gray-500 dark:text-gray-400 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" title={note.archived ? 'Unarchive' : 'Archive'}>
          {note.archived ? <FiInbox size={18} /> : <FiArchive size={18} />}
        </button>
        <button onClick={() => onDelete(note.id)} className="p-2 text-gray-500 dark:text-gray-400 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50 hover:text-red-500 transition-colors" title="Delete Note">
          <FiTrash2 size={18} />
        </button>
      </div>
    </article>
  );
}

export default NoteItem;