import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Appearance, StatusBar, useColorScheme as rnUseColorScheme } from 'react-native';

import { getItem, setItem, storageKey } from '../app-helper';
import { Theme, themes, ThemeMode, ThemePreference } from '../theme';

interface ThemeContextProps {
  currentTheme: Theme;
  scheme: ThemeMode;
  preference: ThemePreference;
  setThemePreference: (pref: ThemePreference) => Promise<void>;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = rnUseColorScheme(); // 'dark' | 'light' | null
  const [preference, setPreference] = useState<ThemePreference>('system');
  const [scheme, setScheme] = useState<ThemeMode>(systemScheme || 'light');

  // Load saved preference
  useEffect(() => {
    getItem(storageKey.appTheme).then(response => {
      if (response === 'light' || response === 'dark' || response === 'system') {
        setPreference(response);
      }
    });
  }, []);

  // Listen to system changes when preference = 'system'
  useEffect(() => {
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      if (preference === 'system') {
        setScheme((colorScheme as ThemeMode) || 'light');
      }
    });
    return () => sub.remove();
  }, [preference]);

  // Update scheme when preference/system changes
  useEffect(() => {
    if (preference === 'system') {
      setScheme((systemScheme as ThemeMode) || 'light');
    } else {
      setScheme(preference);
    }
  }, [preference, systemScheme]);

  const currentTheme = scheme === 'dark' ? themes.dark : themes.light;

  const setThemePreference = async (pref: ThemePreference) => {
    try {
      await setItem(storageKey.appTheme, pref);
      setPreference(pref);
    } catch (e) {
      console.warn('Failed to save theme pref', e);
    }
  };

  return (
    <ThemeContext.Provider value={{ currentTheme, scheme, preference, setThemePreference }}>
      <StatusBar barStyle={currentTheme.statusBarStyle} />
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const currentTheme = useContext(ThemeContext);
  if (!currentTheme) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return currentTheme;
}
