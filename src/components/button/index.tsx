import React from 'react';
import {
  TouchableOpacity as RNTouchableOpacity,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  TouchableOpacityProps,
  StyleProp,
  StyleSheet,
} from 'react-native';
import { ColorValue } from 'react-native/Libraries/StyleSheet/StyleSheet';
import { DimensionValue } from 'react-native/Libraries/StyleSheet/StyleSheetTypes';

import HStack from '$components/stack/h-stack';
import Text from '$components/text';

import { useTheme } from '../../shared/provider';

import createStyles from './styles';

interface IProps extends TouchableOpacityProps {
  title?: string;
  translationKey?: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  leftComponent?: React.ReactNode;
  rightComponent?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: TextStyle;
  activeOpacity?: number;
  height?: DimensionValue | undefined;
  width?: DimensionValue | undefined;
  backgroundColor?: ColorValue | undefined;
}

const Button: React.FC<IProps> = ({
  title,
  translationKey,
  onPress,
  disabled = false,
  loading = false,
  leftComponent,
  rightComponent,
  style,
  textStyle,
  activeOpacity = 0.7,
  height,
  width,
  backgroundColor,
  ...rest
}) => {
  const { currentTheme } = useTheme();

  const styles = createStyles({ currentTheme });

  const handlePress = () => {
    if ((!disabled || !loading) && onPress) {
      onPress();
    }
  };

  const getButtonStyle = (): ViewStyle => {
    return {
      ...styles.button,
      ...(disabled && styles.disabled),
      ...(height && { height }),
      ...(width && { width }),
      ...(backgroundColor && { backgroundColor }),
      ...(StyleSheet.flatten(style) || {}),
    };
  };

  const renderContent = () => {
    if (loading) {
      return (
        <HStack>
          <ActivityIndicator color={currentTheme.colors.textWhite} />
        </HStack>
      );
    }

    return (
      <HStack style={styles.contentContainer}>
        {leftComponent && leftComponent}
        <Text
          textVariant="button"
          color={disabled ? currentTheme.colors.textWhite : currentTheme.colors.textWhite}
          style={textStyle}
          translationKey={translationKey}
          text={title}
        />
        {rightComponent && rightComponent}
      </HStack>
    );
  };

  return (
    <RNTouchableOpacity
      style={getButtonStyle()}
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={activeOpacity}
      {...rest}>
      {renderContent()}
    </RNTouchableOpacity>
  );
};

export default Button;
