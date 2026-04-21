import React, { createContext, useContext, useState, ReactNode } from 'react';
import { mockUser, mockOperator, User } from '@/mock/data';

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => boolean;
  loginAsOperator: () => void;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthState>({
  isAuthenticated: false,
  user: null,
  login: () => false,
  loginAsOperator: () => {},
  signup: () => false,
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const login = (_email: string, _password: string): boolean => {
    setUser(mockUser);
    setIsAuthenticated(true);
    return true;
  };

  const loginAsOperator = () => {
    setUser(mockOperator);
    setIsAuthenticated(true);
  };

  const signup = (name: string, email: string, _password: string): boolean => {
    setUser({ ...mockUser, name, email });
    setIsAuthenticated(true);
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, loginAsOperator, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
