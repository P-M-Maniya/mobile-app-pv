export type ThemeMode = 'light' | 'dark';
export type ThemePreference = ThemeMode | 'system';

export interface Theme {
  mode: ThemeMode;
  statusBarStyle: 'light-content' | 'dark-content';
  colors: {
    white: string;
    black: string;
    transparent: string;
    primary: string;
    secondary: string;
    background: string;
    text: string;
    textWhite: string;
    border: string;
    error: string;
    success: string;
    green: string;
    imageGradiant: string[];
    likeUnlike: string;
  };
}
