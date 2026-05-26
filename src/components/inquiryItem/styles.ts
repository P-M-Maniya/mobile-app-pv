import { StyleSheet } from 'react-native';

import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: IProps) => {
  return StyleSheet.create({
    container: {
      borderRadius: 8,
      padding: 12,
      marginBottom: 16,
    },
    image: {
      height: 50,
      width: 50,
      borderRadius: 50,
    },
    arrowContainer: {
      alignSelf: 'center',
    },
    acceptButton: {
      paddingVertical: 8,
    },
  });
};

export default createStyles;
