import React from 'react';
import { Link } from 'react-router-dom';
import { Edit3 } from 'lucide-react';
import useInput from '../hooks/useInput';
import { login } from '../utils/network-data';
import { useLocale } from '../contexts/LocaleContext';
import { useAuth } from '../contexts/AuthContext'; 
import { content } from '../utils/content';


function LoginPage() { 
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const { locale } = useLocale();
  const { onLoginSuccess } = useAuth(); 

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    const { error, data } = await login({ email, password });
    if (!error) {
      
      onLoginSuccess(data);
    }
  };

  const text = content[locale].loginPage;

  return (
    <section className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md">
      {/* Logo Section */}
      <div className="flex items-center justify-center gap-3 mb-8">
        <div className="bg-purple-600 p-3 rounded-xl shadow-lg">
          <Edit3 className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">CatatanQu</h1>
      </div>
      
      <h2 className="text-lg font-medium text-gray-600 dark:text-gray-400 text-center mb-6">
        {text.title}
      </h2>
      
      <form onSubmit={onSubmitHandler} className="flex flex-col gap-4">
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
        <button className="bg-purple-600 text-white font-bold py-3 rounded-lg hover:bg-purple-700 transition-colors shadow-md hover:shadow-lg">
          {content[locale].login}
        </button>
      </form>
      
      <p className="text-center mt-6 text-gray-600 dark:text-gray-400">
        {text.registerPrompt}{' '}
        <Link to="/register" className="text-purple-600 dark:text-purple-400 font-bold hover:underline">
          {text.registerLink}
        </Link>
      </p>
    </section>
  );
}

export default LoginPage;