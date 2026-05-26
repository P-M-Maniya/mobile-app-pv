import React, { ReactNode } from 'react';
import { FlexAlignType, StyleProp, View, ViewProps, ViewStyle } from 'react-native';
import { ColorValue } from 'react-native/Libraries/StyleSheet/StyleSheet';
import { DimensionValue } from 'react-native/Libraries/StyleSheet/StyleSheetTypes';

interface IVStack extends ViewProps {
  children?: ReactNode;
  align?: FlexAlignType;
  justify?:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  height?: DimensionValue | undefined;
  width?: DimensionValue | undefined;
  backgroundColor?: ColorValue | undefined;
  style?: StyleProp<ViewStyle>;
}

/**
 * A vertical stack of views
 */
const VStack = ({
  children,
  align,
  justify = 'center',
  height,
  width,
  backgroundColor,
  style,
  ...rest
}: IVStack) => {
  return (
    <View
      style={[
        {
          alignItems: align,
          justifyContent: justify,
          height,
          width,
          backgroundColor,
        },
        style,
      ]}
      {...rest}>
      {children}
    </View>
  );
};

export default VStack;
