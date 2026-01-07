import React, { useState, useEffect } from 'react'; // Tambah useContext
import { useSearchParams } from 'react-router-dom';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';
import Loading from '../components/Loading';
import { getArchivedNotes, deleteNote, unarchiveNote } from '../utils/network-data';

function ArchivePage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  async function fetchNotes() {
    setLoading(true);
    const { error, data } = await getArchivedNotes();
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

  async function onUnarchiveHandler(id) {
    await unarchiveNote(id);
    fetchNotes();
  }

  const onKeywordChangeHandler = (keyword) => {
    setSearchParams({ keyword });
  };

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
        onArchive={onUnarchiveHandler} // Perhatikan: di sini kita pakai onUnarchiveHandler
        emptyMessage="No archived notes found."
      />
    </section>
  );
}

export default ArchivePage;