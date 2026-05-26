import { Theme } from './types.ts';

const palette = {
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
  primary: '#ec5858',
  secondary: '#ee6969',
  lightGray: '#f2f2f2',
  darkGray: '#333333',
  red: '#D71313',
  likeUnlike: '#FF474D',
  green: '#62d24c',
  imageGradiant: ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.8)'],
};

export const light: Theme = {
  mode: 'light',
  statusBarStyle: 'dark-content',
  colors: {
    white: palette.white,
    black: palette.black,
    transparent: palette.transparent,
    primary: palette.primary,
    secondary: palette.secondary,
    background: palette.white,
    text: palette.darkGray,
    textWhite: palette.white,
    border: palette.lightGray,
    error: palette.red,
    success: palette.green,
    green: palette.green,
    imageGradiant: palette.imageGradiant,
    likeUnlike: palette.likeUnlike,
  },
};

export const dark: Theme = {
  ...light,
  mode: 'dark',
  statusBarStyle: 'light-content',
  colors: {
    ...light.colors,
    white: palette.white,
    black: palette.black,
    transparent: palette.transparent,
    primary: palette.primary,
  },
};
