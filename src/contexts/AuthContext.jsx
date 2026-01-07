import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { getUserLogged, putAccessToken } from '../utils/network-data';
import Loading from '../components/Loading';

const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [authedUser, setAuthedUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      const { data } = await getUserLogged();
      setAuthedUser(data);
      setInitializing(false);
    }
    fetchUser();
  }, []);

  async function onLoginSuccess({ accessToken }) {
    putAccessToken(accessToken);
    const { data } = await getUserLogged();
    setAuthedUser(data);
  }

  function onLogout() {
    setAuthedUser(null);
    putAccessToken('');
  }

  const authContextValue = useMemo(() => {
    return {
      authedUser,
      initializing,
      onLoginSuccess,
      onLogout,
    };
  }, [authedUser, initializing]);

  if (initializing) {
    return <Loading />;
  }

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
}


// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}