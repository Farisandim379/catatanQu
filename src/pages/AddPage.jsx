import React from 'react';
import { useNavigate } from 'react-router-dom';
import NoteInput from '../components/NoteInput';
import { addNote } from '../utils/network-data';
import { useLocale } from '../contexts/LocaleContext';
import { content } from '../utils/content';

function AddPage() {
  const navigate = useNavigate();
  const { locale } = useLocale();

  async function onAddNoteHandler(note) {
    const { error } = await addNote(note);
    if (!error) {
      navigate('/');
    }
  }

  return (
    <section className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{content[locale].addPage.title}</h2>
      <NoteInput addNote={onAddNoteHandler} />
    </section>
  );
}

export default AddPage;