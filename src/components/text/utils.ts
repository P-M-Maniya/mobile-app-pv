import { StyleProp, TextStyle } from 'react-native';

export type TSize =
  | 'xxs'
  | 'xs'
  | '1xs'
  | '2xs'
  | 'sm'
  | 'md'
  | '1md'
  | '2md'
  | 'lg'
  | 'xl'
  | '1xl'
  | '2xl'
  | '3xl'
  | '4xl'
  | 'max'
  | undefined;

export const getFontSize = (size: TSize) => {
  switch (size) {
    case 'xxs':
      return 12;
    case 'xs':
      return 14;
    case '1xs':
      return 16;
    case '2xs':
      return 17;
    case 'sm':
      return 18;
    case 'md':
      return 20;
    case '1md':
      return 24;
    case '2md':
      return 26;
    case 'lg':
      return 28;
    case 'xl':
      return 30;
    case '1xl':
      return 32;
    case '2xl':
      return 36;
    case '3xl':
      return 40;
    case '4xl':
      return 44;
    case 'max':
      return 60;

    default:
      return 20;
  }
};

export type TFamily =
  | 'bold'
  | 'semibold'
  | 'regular'
  | 'SegoeScript'
  | 'SegoeScriptBold'
  | 'icon'
  | undefined;

export const getFontFamily = (type: TFamily) => {
  switch (type) {
    case 'bold':
      return 'Nexa-Heavy';
    case 'semibold':
      return 'Nexa-Regular';
    case 'regular':
      return 'Nexa-ExtraLight';
    case 'SegoeScript':
      return 'SegoeScript';
    case 'SegoeScriptBold':
      return 'SegoeScript-Bold';
    case 'icon':
      return 'PureVivah';
    default:
      return 'Nexa-ExtraLight';
  }
};

export type TText =
  | 'highlight'
  | 'title'
  | 'subtitle'
  | 'caption'
  | 'caption-bold'
  | 'body'
  | 'body-bold'
  | 'button'
  | 'button-small'
  | undefined;

export const getTextStyle = (style?: TText): StyleProp<TextStyle> => {
  switch (style) {
    case 'highlight':
      return {
        fontFamily: getFontFamily('bold'),
        fontSize: getFontSize('1md'),
        textTransform: 'capitalize',
      };
    case 'title':
      return {
        fontFamily: getFontFamily('bold'),
        fontSize: getFontSize('2md'),
        textTransform: 'capitalize',
      };
    case 'subtitle':
      return {
        fontFamily: getFontFamily('semibold'),
        fontSize: getFontSize('sm'),
        textTransform: 'capitalize',
      };
    case 'caption':
      return {
        fontFamily: getFontFamily('regular'),
        fontSize: getFontSize('xs'),
        textTransform: 'capitalize',
      };
    case 'caption-bold':
      return {
        fontFamily: getFontFamily('semibold'),
        fontSize: getFontSize('xs'),
        textTransform: 'capitalize',
      };
    case 'body':
      return {
        fontFamily: getFontFamily('regular'),
        fontSize: getFontSize('1xs'),
      };
    case 'body-bold':
      return {
        fontFamily: getFontFamily('bold'),
        fontSize: getFontSize('1xs'),
      };
    case 'button':
      return {
        fontFamily: getFontFamily('bold'),
        fontSize: getFontSize('sm'),
        textTransform: 'capitalize',
      };
    case 'button-small':
      return {
        fontFamily: getFontFamily('bold'),
        fontSize: getFontSize('1xs'),
      };
    default:
      return {};
  }
};
