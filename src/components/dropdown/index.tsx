import React, { useState, useCallback, useRef } from 'react';
import { View, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { MultiSelect } from 'react-native-element-dropdown';
import { MultiSelectProps } from 'react-native-element-dropdown/src/components/MultiSelect/model.ts';

import VStack from '$components/stack/v-stack';
import Text from '$components/text';

import { useTheme } from '../../shared/provider';

import createStyles from './styles';

interface DropdownItem {
  label: string;
  value: string | number;
}

interface CustomDropdownProps {
  data: DropdownItem[];
  placeholder?: string;
  selectedValues?: string[];
  onSelectionChange?: (values: string[]) => void;
  isSingleChoice?: boolean;
  maxHeight?: number;
  containerStyle?: ViewStyle;
  dropdownStyle?: ViewStyle;
  itemTextStyle?: TextStyle;
  selectedTextStyle?: TextStyle;
  placeholderStyle?: TextStyle;
  searchPlaceholder?: string;
  disable?: boolean;
  renderItem?: (item: DropdownItem, selected?: boolean) => React.ReactElement | null;
}

type CombinedDropdownProps = CustomDropdownProps &
  Omit<MultiSelectProps<any>, 'labelField' | 'valueField' | 'onChange'>;

const CustomDropdown = ({
  data,
  placeholder = 'Select items...',
  selectedValues = [],
  onSelectionChange,
  isSingleChoice = false,
  maxHeight = 200,
  containerStyle,
  dropdownStyle,
  itemTextStyle,
  selectedTextStyle,
  placeholderStyle,
  searchPlaceholder = 'Search...',
  disable = false,
  renderItem,
  ...rest
}: CombinedDropdownProps) => {
  const { currentTheme } = useTheme();

  const styles = createStyles({ currentTheme });

  const [selected, setSelected] = useState<string[]>(selectedValues);
  const [isFocus, setIsFocus] = useState(false);
  const dropdownRef = useRef<any>(null);

  const handleSelectionChange = useCallback(
    (items: string[]) => {
      let newSelection: string[];

      if (isSingleChoice) {
        // For single choice, keep only the last selected item
        newSelection = items.length > 0 ? [items[items.length - 1]] : [];

        // Auto-close dropdown in single choice mode
        if (newSelection.length > 0) {
          setTimeout(() => {
            setIsFocus(false);
            dropdownRef.current?.close?.();
          }, 100);
        }
      } else {
        // For multi choice, keep all selected items
        newSelection = items;
      }

      setSelected(newSelection);
      onSelectionChange?.(newSelection);
    },
    [isSingleChoice, onSelectionChange],
  );

  const defaultRenderItem = (item: DropdownItem, isSelected?: boolean) => (
    <View style={[styles.item, isSelected && styles.selectedItem]}>
      <Text
        textVariant="subtitle"
        style={[styles.itemText, itemTextStyle, isSelected && styles.selectedItemText]}>
        {item.label}
      </Text>
      {isSelected && (
        <Text
          color={currentTheme.colors.primary}
          family={'icon'}
          text={'check-circle'}
          size="2xs"
        />
      )}
    </View>
  );

  const getDisplayText = () => {
    if (selected.length === 0) return placeholder;

    if (isSingleChoice) {
      const selectedItem = data.find(item => item.value === selected[0]);
      return selectedItem?.label || placeholder;
    }

    if (selected.length === 1) {
      const selectedItem = data.find(item => item.value === selected[0]);
      return selectedItem?.label || placeholder;
    }

    return `${selected.length} items selected`;
  };

  return (
    <VStack style={[styles.container, containerStyle]}>
      <MultiSelect
        ref={dropdownRef}
        dropdownPosition={'top'}
        style={[styles.dropdown, isFocus && styles.focusedDropdown, dropdownStyle]}
        placeholderStyle={[styles.placeholderStyle, placeholderStyle]}
        selectedTextStyle={[styles.selectedTextStyle, selectedTextStyle]}
        inputSearchStyle={styles.inputSearchStyle}
        data={data}
        maxHeight={maxHeight}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? getDisplayText() : ''}
        searchPlaceholder={searchPlaceholder}
        value={selected}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={handleSelectionChange}
        disable={disable}
        renderItem={
          renderItem ||
          ((item: any) => {
            const isSelected = selected.includes(item.value);
            return defaultRenderItem(item, isSelected);
          })
        }
        alwaysRenderSelectedItem={false}
        renderSelectedItem={(item, unSelect) => {
          if (isSingleChoice) {
            return <View />;
          }

          return (
            <TouchableOpacity
              onPress={() => unSelect && unSelect(item)}
              style={styles.selectedStyle}>
              <Text textVariant="subtitle" style={styles.textSelectedStyle}>
                {item.label}
              </Text>
              <Text color={currentTheme.colors.primary} family={'icon'} text={'close'} size="1xs" />
            </TouchableOpacity>
          );
        }}
        flatListProps={{
          keyExtractor: (item: DropdownItem) => item.value.toString(),
        }}
        {...rest}
      />
    </VStack>
  );
};

export default CustomDropdown;
