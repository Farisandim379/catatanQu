// src/pages/RegisterPage.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useInput from '../hooks/useInput';
import { register } from '../utils/network-data';
import { useLocale } from '../contexts/LocaleContext';
import { content } from '../utils/content';

function RegisterPage() {
  const navigate = useNavigate();
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const { locale } = useLocale();

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    const { error } = await register({ name, email, password });
    if (!error) {
      navigate('/');
    }
  };

  const text = content[locale].registerPage;

  return (
    <section className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 text-center mb-6">
        {text.title}
      </h2>
      <form onSubmit={onSubmitHandler} className="flex flex-col gap-4">
        <input 
          type="text" 
          value={name} 
          onChange={onNameChange} 
          placeholder={text.name} 
          required 
          className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-600 dark:bg-gray-700 dark:text-gray-200 placeholder:text-gray-500 dark:placeholder:text-gray-400" 
        />
        <input 
          type="email" 
          value={email} 
          onChange={onEmailChange} 
          placeholder={text.email} 
          required 
          className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-600 dark:bg-gray-700 dark:text-gray-200 placeholder:text-gray-500 dark:placeholder:text-gray-400" 
        />
        <input 
          type="password" 
          value={password} 
          onChange={onPasswordChange} 
          placeholder={text.password} 
          required 
          className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-600 dark:bg-gray-700 dark:text-gray-200 placeholder:text-gray-500 dark:placeholder:text-gray-400" 
        />
        <button className="bg-purple-600 text-white font-bold py-3 rounded-lg hover:bg-purple-700 transition-colors">
          {content[locale].register}
        </button>
      </form>
      <p className="text-center mt-4 text-gray-600 dark:text-gray-400">
        {text.loginPrompt}{' '}
        <Link to="/" className="text-purple-600 dark:text-purple-400 font-bold hover:underline">
          {text.loginLink}
        </Link>
      </p>
    </section>
  );
}

export default RegisterPage;