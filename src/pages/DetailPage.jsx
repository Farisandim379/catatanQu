import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/network-data';
import { showFormattedDate } from '../utils';
import Loading from '../components/Loading';
import { useLocale } from '../contexts/LocaleContext';
import { content } from '../utils/content';
import { Archive, Trash2, Inbox, Calendar } from 'lucide-react';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const { locale } = useLocale();

  useEffect(() => {
    async function fetchNote() {
      const { data } = await getNote(id);
      setNote(data);
      setLoading(false);
    }
    fetchNote();
  }, [id]);

  async function onDeleteHandler() {
    await deleteNote(id);
    navigate(note.archived ? '/archives' : '/');
  }

  async function onArchiveHandler() {
    if (note.archived) {
      await unarchiveNote(id);
      navigate('/');
    } else {
      await archiveNote(id);
      navigate('/archives');
    }
  }

  if (loading) { return <Loading />; }
   if (!note) { 
    return (
      <p className="text-center text-gray-500 dark:text-gray-400 py-12">
        {content[locale].detailPage.notFound}
      </p>
    ); 
  }

  return (
    <section className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg max-w-4xl mx-auto border border-gray-100 dark:border-gray-700">
      <h3 className="text-4xl font-bold text-gray-900 dark:text-gray-100 break-words">{note.title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 my-4 flex items-center gap-1.5">
        <Calendar className="w-4 h-4" /> {/* NAMA IKON DIPERBAIKI */}
        {showFormattedDate(note.createdAt)}
      </p>
      <div className="prose dark:prose-invert prose-lg max-w-none text-gray-700 dark:text-gray-300 leading-relaxed break-words">{note.body}</div>
      <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-4">
        <button onClick={onArchiveHandler} className="p-3 text-gray-500 dark:text-gray-400 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" title={note.archived ? content[locale].unarchive : content[locale].archive}>
          {note.archived ? <Inbox size={24} /> : <Archive size={24} />} {/* NAMA IKON DIPERBAIKI */}
        </button>
        <button onClick={onDeleteHandler} className="p-3 text-red-500 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors" title={content[locale].delete}>
          <Trash2 size={24} /> {/* NAMA IKON DIPERBAIKI */}
        </button>
      </div>
    </section>
  );
}

export default DetailPage;