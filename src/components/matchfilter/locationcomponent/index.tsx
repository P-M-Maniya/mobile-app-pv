import React from 'react';
import { useTranslation } from 'react-i18next';

import CustomDropdown from '$components/dropdown';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import TextInput from '$components/textinput';
import { masterStore } from '$zustand/master';

import { FilterComponentProps } from '..';
import constant from '../../../shared/app-constant';
import { dropDownValues } from '../../../shared/app-helper';
import { useTheme } from '../../../shared/provider';

const LocationComponent: React.FC<FilterComponentProps> = ({
  matchesFilterData,
  setMatchesFilterData,
}) => {
  const { currentTheme } = useTheme();
  const { t } = useTranslation();
  const { hobbyMasterData } = masterStore();

  return (
    <VStack style={{ minHeight: constant.screenHeight - 300 }} justify="flex-start">
      <VStack>
        <Text textVariant="subtitle" color={currentTheme.colors.text}>
          {t('otherDetails.fields.user_hobby')}
        </Text>
        <CustomDropdown
          placeholder={''}
          data={dropDownValues(hobbyMasterData, 'hobby_name', 'hobby_code')}
          onSelectionChange={selected => {
            setMatchesFilterData({
              ...matchesFilterData,
              user_hobby: selected,
            });
          }}
          selectedValues={matchesFilterData.user_hobby ? matchesFilterData.user_hobby : []}
        />
      </VStack>
      <Spacer height={16} />

      <TextInput
        label={'personalDetails.fields.city'}
        value={matchesFilterData.city}
        onChangeText={text => {
          setMatchesFilterData({ ...matchesFilterData, city: text });
        }}
      />
      <Spacer height={16} />

      <TextInput
        label={'personalDetails.fields.state'}
        value={matchesFilterData.state}
        onChangeText={text => {
          setMatchesFilterData({ ...matchesFilterData, state: text });
        }}
      />
      <Spacer height={16} />
    </VStack>
  );
};
export default LocationComponent;
