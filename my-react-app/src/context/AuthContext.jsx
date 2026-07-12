import React, { createContext, useState, useEffect } from 'react';
import { authService } from '@/services/authService';

/*
why context?

context provides shared state here the authentication state 
*/




/*
why different export names?

-The confusion comes from the idea that the filename determines the export name. In JavaScript/React, it does not.

 so you include more than one export in the file and you can get more than one export using curl braces :

 import { AuthContext, AuthProvider } from '@/context/AuthContext';
*/


export const AuthContext = createContext(null);

/*

1-Provider is a property of the object returned by createContext()

2-Provider is a component property that React automatically adds to the context object, and you use it to inject
 
 values into the component tree.

React creates a context object:

AuthContext = {
  Provider: ..., 
  Consumer: ...
}

3-then , we name AuthProvider which uses:

return(
 <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
)

so ,"React, store this object:{ user, login, logout } as the current value of AuthContext, and make it available to all children."

*/


export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function initAuth() {
      try {
        const currentUser = await authService.getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        console.error("Auth initialization failed:", error);
      } finally {
        setLoading(false);
      }
    }
    initAuth();
  }, []); //on mount

  const login = async (username, password) => {
    const sessionUser = await authService.login(username, password);
    setUser(sessionUser);
    return sessionUser;
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}