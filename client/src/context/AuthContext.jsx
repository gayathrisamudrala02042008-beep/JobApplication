import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null); /*It creates a global box 📦 where we store authentication data.

Any component can access this box using useAuth().
/*use of this code-
This file is handling Login, Signup, Logout, and User Role (Admin/User).
Instead of passing user data to every component manually,
we create a global authentication system using React Context.*/

//localstorage keys
const USERS_KEY = 'jp_users';
const CURRENT_USER_KEY = 'jp_current_user';
const APPLICATIONS_KEY = 'jp_applications';

function getStoredUsers() {
  const raw = localStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

function setStoredUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getStoredApplications() {
  const raw = localStorage.getItem(APPLICATIONS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function setStoredApplications(applications) {
  localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications));
}
/*use of passing children-AuthProvider wraps the entire app and gives authentication access to all components inside App.

Without children, App would not render.*/

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    if (raw) {
      setCurrentUser(JSON.parse(raw));
    }
  }, []);
//signup
  const signup = ({ name, email, password, role }) => {
    const users = getStoredUsers();

    if (users.find((u) => u.email === email)) {
      throw new Error('User already exists with this email');
    }

    const id = Date.now();
    const newUser = { id, name, email, password, role };
    const updated = [...users, newUser];
    setStoredUsers(updated);
    return newUser;
  };

  const login = ({ email, password }) => {
    const users = getStoredUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) {
      throw new Error('Invalid credentials');
    }
    setCurrentUser(found);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(found));
    return found;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(CURRENT_USER_KEY);
  };
//Combines state info + auth functions to share with children via AuthContext.Provider.
  const value = {
    currentUser,
    isAuthenticated: !!currentUser,         //!! indicates boolean values true or false if user exists true or else false
    isAdmin: currentUser?.role === 'Admin',
    signup,
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
//useAuth() to access auth info

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
