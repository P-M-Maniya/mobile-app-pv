import { StyleSheet } from 'react-native';

import constant from '../../shared/app-constant';

const styles = StyleSheet.create({
  containerTop: {
    height: 250,
    marginTop: -100,
    width: constant.screenWidth,
    borderBottomLeftRadius: constant.screenWidth,
    borderBottomRightRadius: constant.screenWidth,
  },
  middleContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
  },
});

export default styles;
