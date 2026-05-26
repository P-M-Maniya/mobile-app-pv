import React, { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { TextProps, TextStyle, StyleProp, Text as RNText } from 'react-native';
import { LayoutChangeEvent } from 'react-native/Libraries/Types/CoreEventTypes';

import { getFontFamily, getFontSize, getTextStyle, TFamily, TSize, TText } from './utils';

interface ITypography extends TextProps {
  text?: string | ReactElement | null | never;
  translationKey?: string;
  family?: TFamily;
  textVariant?: TText;
  size?: TSize;
  style?: StyleProp<TextStyle>;
  lineHeight?: number;
  textAlign?: 'center' | 'auto' | 'justify' | 'left' | 'right';
  color?: string;
  onLayout?: ((event: LayoutChangeEvent) => void) | undefined;
}

const Text = ({
  size = 'md',
  text,
  translationKey,
  style = {},
  lineHeight,
  textAlign,
  color = '#000000',
  family = 'regular',
  textVariant,
  children,
  onLayout,
  ...rest
}: ITypography) => {
  const { t } = useTranslation();

  return (
    <RNText
      onLayout={value => {
        if (onLayout) {
          onLayout(value);
        }
      }}
      style={[
        {
          color,
          fontSize: getFontSize(size),
          fontFamily: getFontFamily(family),
          lineHeight,
          textAlign,
        },
        getTextStyle(textVariant),
        style,
      ]}
      {...rest}>
      {translationKey ? t(translationKey, { name: 'prins' }) : text || children}
    </RNText>
  );
};

export default Text;
