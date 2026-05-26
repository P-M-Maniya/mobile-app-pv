import React, { ReactNode } from 'react';
import { FlexAlignType, StyleProp, View, ViewProps, ViewStyle } from 'react-native';
import { ColorValue } from 'react-native/Libraries/StyleSheet/StyleSheet';
import { DimensionValue } from 'react-native/Libraries/StyleSheet/StyleSheetTypes';

interface IHStack extends ViewProps {
  children: ReactNode;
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
 * A horizontal stack of views
 */
const HStack = ({
  children,
  align = 'center',
  justify = 'center',
  height,
  width,
  backgroundColor,
  style,
  ...rest
}: IHStack) => {
  return (
    <View
      style={[
        {
          alignItems: align,
          justifyContent: justify,
          height,
          width,
          backgroundColor,
          flexDirection: 'row',
        },
        style,
      ]}
      {...rest}>
      {children}
    </View>
  );
};

export default HStack;
