// src/pages/HomePage.jsx
import React, { useState, useEffect} from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';
import Loading from '../components/Loading';
import { getActiveNotes, deleteNote, archiveNote } from '../utils/network-data';
import { useLocale } from '../contexts/LocaleContext';
import { content } from '../utils/content';
import { Plus } from 'lucide-react';

function HomePage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { locale } = useLocale();

  const [searchParams, setSearchParams] = useSearchParams();


  const keyword = searchParams.get('title') || '';

  function onKeywordChangeHandler(newKeyword) {
    setSearchParams({ title: newKeyword });
  }

  async function fetchNotes() {
    setLoading(true);
    const { error, data } = await getActiveNotes();
    if (!error) {
      setNotes(data);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchNotes();
  }, []);
  
  async function onDeleteHandler(id) {
    await deleteNote(id);
    fetchNotes();
  }

  async function onArchiveHandler(id) {
    await archiveNote(id);
    fetchNotes();
  }

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  if (loading) {
    return <Loading />;
  }

  return (
    <section>
      <div className="flex justify-center mb-10">
        <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
      </div>
      <NoteList 
        notes={filteredNotes} 
        onDelete={onDeleteHandler}
        onArchive={onArchiveHandler}
        emptyMessage={content[locale].homePage.empty}
      />
      <div className="fixed bottom-8 right-8">
        <Link to="/notes/new">
          <button className="bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-full shadow-lg transition-transform transform hover:scale-110" title="Add Note">
            <Plus className="h-6 w-6" />
          </button>
        </Link>
      </div>
    </section>
  );
}

export default HomePage;