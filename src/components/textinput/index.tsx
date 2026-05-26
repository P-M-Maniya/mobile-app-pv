import React, { useState, forwardRef, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import {
  TextInput as RNTextInput,
  TouchableOpacity,
  TextInputProps as RNTextInputProps,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';

import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';

import { useTheme } from '../../shared/provider';

import createStyles from './styles';

interface TextInputProps extends Omit<RNTextInputProps, 'style'> {
  label: string;
  error?: string;
  errorTranslationKey?: string;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  errorStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
  required?: boolean;
  isPassword?: boolean;
  multiline?: boolean;
  rightIcon?: ReactNode;
  subType?: string;
}

const TextInput = forwardRef<RNTextInput, TextInputProps>(
  (
    {
      label,
      error,
      errorTranslationKey,
      style,
      contentContainerStyle,
      labelStyle,
      errorStyle,
      subType,
      disabled = false,
      required = false,
      isPassword = false,
      multiline = false,
      rightIcon,
      ...props
    },
    ref,
  ) => {
    const { currentTheme } = useTheme();
    const { t } = useTranslation();

    const styles = createStyles({ currentTheme, multiline, disabled });

    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const togglePasswordVisibility = () => setIsPasswordVisible(prev => !prev);

    const renderRightIcon = () => {
      if (rightIcon) {
        return rightIcon;
      }

      if (isPassword) {
        const defaultShowIcon = (
          <Text color={currentTheme.colors.text} family={'icon'} size={'md'} text={'eye'} />
        );
        const defaultHideIcon = (
          <Text color={currentTheme.colors.text} family={'icon'} size={'md'} text={'eye-slash'} />
        );

        const iconToShow = isPasswordVisible ? defaultShowIcon : defaultHideIcon;

        return (
          <TouchableOpacity onPress={togglePasswordVisibility} disabled={disabled}>
            {iconToShow}
          </TouchableOpacity>
        );
      }

      return null;
    };

    return (
      <VStack style={contentContainerStyle}>
        <Text
          textVariant="subtitle"
          color={currentTheme.colors.text}
          style={[styles.label, labelStyle]}>
          {t(label)}
          {required && <Text style={styles.required}> *</Text>}
        </Text>

        <Spacer height={2} />

        <HStack style={[styles.inputContainer, style]}>
          <RNTextInput
            ref={ref}
            style={styles.textInput}
            editable={!disabled}
            secureTextEntry={isPassword && !isPasswordVisible}
            multiline={multiline}
            scrollEnabled={multiline}
            {...props}
          />
          {renderRightIcon()}
        </HStack>

        {isPassword && subType !== 'confirm_password' && (
          <Text size="xs" textVariant="caption">
            {t('password_example')}
          </Text>
        )}

        {(error || errorTranslationKey) && (
          <Text
            size="xxs"
            color={currentTheme.colors.error}
            style={[styles.errorText, errorStyle]}
            translationKey={errorTranslationKey}
            text={error}
          />
        )}
      </VStack>
    );
  },
);

export default TextInput;
