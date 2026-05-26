import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleProp, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';
import DatePicker from 'react-native-date-picker';

import VStack from '$components/stack/v-stack';
import Text from '$components/text';

import { useTheme } from '../../shared/provider';

import createStyles from './styles';

interface DateTimePickerProps {
  date: Date;
  label: string;
  value: string;
  required?: boolean;
  maximumDate?: Date;
  errorTranslationKey?: string;
  style?: StyleProp<ViewStyle>;
  onConfirm: (date: Date) => void;
  labelStyle?: StyleProp<TextStyle>;
  errorStyle?: StyleProp<TextStyle>;
  mode?: 'date' | 'time' | 'datetime';
  contentContainerStyle?: StyleProp<ViewStyle>;
}

const DateTimePicker = ({
  date,
  label,
  value,
  onConfirm,
  labelStyle,
  errorStyle,
  maximumDate,
  mode = 'date',
  required = false,
  errorTranslationKey,
}: DateTimePickerProps) => {
  const { currentTheme } = useTheme();
  const { t } = useTranslation();

  const styles = createStyles({ currentTheme });

  const [showDatePicker, setShowDatePicker] = useState(false);

  const handlePress = () => {
    setShowDatePicker(true);
  };

  const handleConfirm = (selectedDate: Date) => {
    setShowDatePicker(false);
    onConfirm(selectedDate);
  };

  return (
    <>
      <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
        <Text
          textVariant="subtitle"
          color={currentTheme.colors.text}
          style={[styles.label, labelStyle]}>
          {t(label)}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
        <VStack style={styles.valueContainer}>
          <Text textVariant="subtitle" style={styles.valueText}>
            {value}
          </Text>
        </VStack>
        {errorTranslationKey && (
          <Text
            size="xxs"
            color={currentTheme.colors.error}
            style={[styles.errorText, errorStyle]}
            translationKey={errorTranslationKey}
          />
        )}
      </TouchableOpacity>

      {showDatePicker && (
        <DatePicker
          modal
          open={showDatePicker}
          date={date}
          mode={mode}
          maximumDate={maximumDate}
          onConfirm={handleConfirm}
          onCancel={() => setShowDatePicker(false)}
        />
      )}
    </>
  );
};

export default DateTimePicker;
