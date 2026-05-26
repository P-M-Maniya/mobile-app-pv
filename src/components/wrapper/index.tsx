import { ReactNode } from 'react';
import { FlexAlignType, StyleProp, ViewProps, ViewStyle } from 'react-native';
import { ColorValue } from 'react-native/Libraries/StyleSheet/StyleSheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import VStack from '$components/stack/v-stack';

import appStyle from '../../shared/app-style';

interface IWrapper extends ViewProps {
  children: ReactNode;
  align?: FlexAlignType;
  justify?:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  margin?: boolean;
  addTop?: boolean;
  addBottom?: boolean;
  backgroundColor?: ColorValue | undefined;
  style?: StyleProp<ViewStyle>;
}

/**
 * A Wrapper stack of views
 */
const Wrapper = ({
  children,
  align,
  justify = 'center',
  margin = false,
  addTop = true,
  addBottom = true,
  backgroundColor,
  style,
}: IWrapper) => {
  const appStyles = appStyle();
  const { bottom, top, left, right } = useSafeAreaInsets();

  const getSpacingStyle = () => {
    return margin
      ? {
          marginLeft: left,
          marginRight: right,
          ...(addTop && { marginTop: top }),
          ...(addBottom && { marginBottom: bottom }),
        }
      : {
          paddingLeft: left,
          paddingRight: right,
          ...(addTop && { paddingTop: top }),
          ...(addBottom && { paddingBottom: bottom }),
        };
  };

  return (
    <VStack
      align={align}
      justify={justify}
      backgroundColor={backgroundColor}
      style={[getSpacingStyle(), appStyles.fullScreen, style]}>
      {children}
    </VStack>
  );
};

export default Wrapper;
