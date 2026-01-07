import React from 'react';
import NoteItem from './NoteItem';
import { FiEdit3 } from 'react-icons/fi';

function NoteList({ notes, emptyMessage, onDelete, onArchive }) {
  if (!notes || notes.length === 0) {
    return (
      <section className="text-center py-16">
        <div className="mx-auto w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
          <FiEdit3 className="h-6 w-6 text-gray-400 dark:text-gray-500" />
        </div>
        <p className="text-gray-600 dark:text-gray-400 italic">{emptyMessage}</p>
      </section>
    );
  }

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {notes.map((note) => (
        <NoteItem 
          key={note.id} 
          note={note}
          onDelete={onDelete}
          onArchive={onArchive}
        />
      ))}
    </section>
  );
}

export default NoteList;