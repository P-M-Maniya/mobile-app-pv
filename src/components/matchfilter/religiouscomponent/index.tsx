import React from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity } from 'react-native';

import CustomDropdown from '$components/dropdown';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import { masterStore } from '$zustand/master';

import { FilterComponentProps } from '..';
import constant from '../../../shared/app-constant';
import { dropDownValues } from '../../../shared/app-helper';
import { useTheme } from '../../../shared/provider';

const ReligiousComponent: React.FC<FilterComponentProps> = ({
  matchesFilterData,
  setMatchesFilterData,
}) => {
  const { currentTheme } = useTheme();
  const { t } = useTranslation();
  const { religionMasterData, castMasterData, motherTongueMasterData } = masterStore();

  return (
    <VStack style={{ minHeight: constant.screenHeight - 350 }} justify="flex-start">
      <VStack>
        <Text textVariant="subtitle" color={currentTheme.colors.text}>
          {t('religionDetails.fields.religion_code')}
        </Text>
        <CustomDropdown
          isSingleChoice={true}
          placeholder={''}
          data={dropDownValues(religionMasterData, 'religion_name', 'religion_code')}
          onSelectionChange={selected => {
            setMatchesFilterData({
              ...matchesFilterData,
              religion_code: selected.length > 0 ? selected[0] : '',
            });
          }}
          selectedValues={matchesFilterData.religion_code ? [matchesFilterData.religion_code] : []}
        />
      </VStack>

      <Spacer height={16} />
      <VStack>
        <Text textVariant="subtitle" color={currentTheme.colors.text}>
          {t('religionDetails.fields.cast_code')}
        </Text>
        <CustomDropdown
          isSingleChoice={true}
          placeholder={''}
          data={dropDownValues(castMasterData, 'cast_name', 'cast_code')}
          onSelectionChange={selected => {
            setMatchesFilterData({
              ...matchesFilterData,
              cast_code: selected.length > 0 ? selected[0] : '',
            });
          }}
          selectedValues={matchesFilterData.cast_code ? [matchesFilterData.cast_code] : []}
        />
      </VStack>
      <Spacer height={16} />
      <VStack>
        <Text textVariant="subtitle" color={currentTheme.colors.text}>
          {t('religionDetails.fields.mother_tongue_code')}
        </Text>
        <CustomDropdown
          isSingleChoice={true}
          placeholder={''}
          data={dropDownValues(motherTongueMasterData, 'mother_tongue_name', 'mother_tongue_code')}
          onSelectionChange={selected => {
            setMatchesFilterData({
              ...matchesFilterData,
              mother_tongue_code: selected.length > 0 ? selected[0] : '',
            });
          }}
          selectedValues={
            matchesFilterData.mother_tongue_code ? [matchesFilterData.mother_tongue_code] : []
          }
        />
      </VStack>

      <Spacer height={16} />

      <TouchableOpacity
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
        onPress={() =>
          setMatchesFilterData({ ...matchesFilterData, dosh: !matchesFilterData.dosh })
        }>
        <Text textVariant="subtitle" color={currentTheme.colors.text}>
          {t('religionDetails.fields.dosh')}
        </Text>
        <Text
          color={currentTheme.colors.primary}
          family={'icon'}
          text={matchesFilterData.dosh ? 'checkbox-checked' : 'checkbox'}
          size="md"
        />
      </TouchableOpacity>
    </VStack>
  );
};
export default ReligiousComponent;
