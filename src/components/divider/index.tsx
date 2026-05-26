import React from 'react';
import { View, ViewStyle } from 'react-native';

interface DividerProps {
  color?: string;
  thickness?: number;
  orientation?: 'horizontal' | 'vertical';
  style?: ViewStyle;
  width?: number;
  height?: number;
  noNeedFlex?: boolean;
}

const Divider: React.FC<DividerProps> = ({
  color,
  thickness = 1,
  orientation = 'horizontal',
  style = {},
  width,
  height,
  noNeedFlex = false,
}) => {
  const dividerStyle: ViewStyle[] = [
    {
      backgroundColor: color,
      ...(orientation === 'horizontal'
        ? { height: thickness, width }
        : { width: thickness, height }),
      ...(!width && !height && !noNeedFlex && { flex: 1 }),
    },
    style,
  ];

  return <View style={dividerStyle} />;
};

export default Divider;
