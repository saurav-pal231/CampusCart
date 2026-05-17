// frontend/src/contexts/AuthContext.tsx
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// This interface defines the shape of your User object
// It MUST match what your backend controller returns
interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  collegeName: string;
  campusLocation: string;
  academicYear: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (userData: User, token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// --- This is new ---
// We create a helper function to set the default headers for fetch
// This will automatically add the token to every API request
export const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : '',
  };
};
// --------------------

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => 
    localStorage.getItem('token')
  );
  const [isLoading, setIsLoading] = useState(true); // Start loading

  useEffect(() => {
    // This effect runs when the app loads
    // It checks if there's a token and tries to verify it
    const verifyToken = async () => {
      if (token) {
        try {
          // We will create this '/api/auth/me' route in Step 4
          const res = await fetch('http://localhost:5001/api/auth/me', {
            method: 'GET',
            headers: getAuthHeaders(), // Send the token
          });

          if (!res.ok) {
            // Token is invalid or expired
            throw new Error('Invalid token');
          }

          const userData: User = await res.json();
          setUser(userData); // Set the user
        } catch (error) {
          // If token is bad, log the user out
          console.error('Session verification failed:', error);
          localStorage.removeItem('token');
          setToken(null);
          setUser(null);
        }
      }
      setIsLoading(false); // Stop loading
    };

    verifyToken();
  }, [token]);

  const login = (userData: User, token: string) => {
    // This function is now called from your Auth.tsx page
    setUser(userData);
    setToken(token);
    localStorage.setItem('token', token);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  // Only render children when we are NOT loading
  if (isLoading) {
    // You can replace this with a beautiful loading spinner component
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};