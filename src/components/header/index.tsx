import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { TouchableOpacity } from 'react-native';

import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import Text from '$components/text';

import { useTheme } from '../../shared/provider';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  rightIcon?: string | React.ReactNode;
  onRightPress?: () => void;
  backgroundColor?: string;
  rightIconColor?: string;
}

const CommonHeader: React.FC<HeaderProps> = ({
  title,
  showBack = false,
  rightIcon,
  onRightPress,
  rightIconColor,
}) => {
  const navigation = useNavigation();
  const { currentTheme } = useTheme();

  const handleLeftPress = () => {
    navigation.goBack();
  };

  return (
    <HStack
      height={50}
      backgroundColor={currentTheme.colors.background}
      style={{
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: currentTheme.colors.border,
      }}>
      <TouchableOpacity onPress={handleLeftPress} activeOpacity={0.7}>
        {showBack && (
          <Text color={currentTheme.colors.text} family={'icon'} text={'arrow-left'} size="1xl" />
        )}
      </TouchableOpacity>

      <Spacer />

      <Text
        textVariant={'title'}
        color={currentTheme.colors.primary}
        text={title}
        style={{ position: 'absolute' }}
      />

      <Spacer />

      <TouchableOpacity onPress={onRightPress} activeOpacity={0.7} disabled={!rightIcon}>
        {rightIcon && typeof rightIcon === 'string' ? (
          <Text
            color={rightIconColor || currentTheme.colors.text}
            family={'icon'}
            text={rightIcon}
            size="2md"
          />
        ) : React.isValidElement(rightIcon) ? (
          rightIcon
        ) : null}
      </TouchableOpacity>
    </HStack>
  );
};

export default CommonHeader;
