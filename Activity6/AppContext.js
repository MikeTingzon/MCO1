import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [name, setName] = useState('Guest');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const updateName = (newName) => {
    const trimmed = newName.trim();

    if (!trimmed) {
      setError('Name cannot be empty.');
      return;
    }

    setError('');
    setSaving(true);

    // Simulate saving for 1 second before showing the new data
    setTimeout(() => {
      setName(trimmed);
      setSaving(false);
    }, 1000);
  };

  return (
    <AppContext.Provider value={{ name, saving, error, updateName }}>
      {children}
    </AppContext.Provider>
  );
}
