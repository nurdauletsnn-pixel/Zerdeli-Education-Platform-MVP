import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'admin' | 'director' | 'teacher' | 'curator' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  department?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for testing
const mockUsers: Record<string, { password: string; user: User }> = {
  'admin@zerdeli.kz': {
    password: 'admin123',
    user: {
      id: 'USR001',
      name: 'Айгүл Нұрланова',
      email: 'admin@zerdeli.kz',
      role: 'admin',
      phone: '+7 701 123 4567',
    },
  },
  'director@zerdeli.kz': {
    password: 'director123',
    user: {
      id: 'USR002',
      name: 'Ерлан Қасымов',
      email: 'director@zerdeli.kz',
      role: 'director',
      phone: '+7 702 234 5678',
    },
  },
  'teacher@zerdeli.kz': {
    password: 'teacher123',
    user: {
      id: 'PROF001',
      name: 'Қайрат Нұрланов',
      email: 'teacher@zerdeli.kz',
      role: 'teacher',
      department: 'Mathematics',
      phone: '+7 705 345 6789',
    },
  },
  'curator@zerdeli.kz': {
    password: 'curator123',
    user: {
      id: 'CUR001',
      name: 'Сауле Әміров',
      email: 'curator@zerdeli.kz',
      role: 'curator',
      phone: '+7 707 456 7890',
    },
  },
  'student@zerdeli.kz': {
    password: 'student123',
    user: {
      id: 'STU001',
      name: 'Айгерім Бекова',
      email: 'student@zerdeli.kz',
      role: 'student',
      phone: '+7 708 567 8901',
    },
  },
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('zerdeli_user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const userRecord = mockUsers[email.toLowerCase()];
    if (userRecord && userRecord.password === password) {
      setUser(userRecord.user);
      localStorage.setItem('zerdeli_user', JSON.stringify(userRecord.user));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('zerdeli_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
