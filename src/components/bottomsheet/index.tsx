import React, { forwardRef, ReactNode } from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import Modal from 'react-native-modal';

import Toast from '$components/toast';

import { useTheme } from '../../shared/provider';

import createStyles from './styles';

interface IProps {
  isVisible: boolean;
  onClose: () => void;
  children: ReactNode;
  // height?: number;
  containerStyle?: StyleProp<ViewStyle> | undefined;
}

const BottomSheet = forwardRef<Modal, IProps>(
  ({ isVisible, onClose, children, containerStyle = {}, ...rest }, ref) => {
    const { currentTheme } = useTheme();

    const styles = createStyles({ currentTheme });

    return (
      <Modal
        avoidKeyboard={true}
        onSwipeComplete={onClose}
        swipeThreshold={10}
        ref={ref}
        isVisible={isVisible}
        onBackdropPress={onClose}
        onBackButtonPress={onClose}
        animationIn="slideInUp"
        animationOut="slideOutDown"
        backdropOpacity={0.5}
        style={styles.modal}
        {...rest}>
        <View style={[styles.container, containerStyle]}>
          <View style={styles.dragIndicatorContainer}>
            <View style={styles.dragIndicator} />
          </View>
          {children}
        </View>
        <Toast />
      </Modal>
    );
  },
);

export default BottomSheet;
