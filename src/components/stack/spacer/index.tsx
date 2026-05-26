import React from 'react';
import { View, ViewProps } from 'react-native';
import { DimensionValue } from 'react-native/Libraries/StyleSheet/StyleSheetTypes';

import appStyle from '../../../shared/app-style';

/**
 * A view to provide space between components
 */
interface IProps extends ViewProps {
  height?: DimensionValue | undefined;
  width?: DimensionValue | undefined;
}

const Spacer = ({ height, width, ...rest }: IProps) => {
  const appStyles = appStyle();

  if (width) {
    return <View style={{ width }} {...rest} />;
  }

  if (height) {
    return <View style={{ height }} {...rest} />;
  }

  return <View style={appStyles.fullScreen} {...rest} />;
};

export default Spacer;
