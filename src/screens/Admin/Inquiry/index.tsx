import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, RefreshControl } from 'react-native';

import { Admin } from '$api//admin';
import { InquiryUserData } from '$api//admin/models.tsx';
import CommonHeader from '$components/header';
import InquiryItem from '$components/inquiryItem';
import Loader from '$components/loader';
import { renderEmpty } from '$components/noData';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';

import appStyle from '../../../shared/app-style';
import { useTheme } from '../../../shared/provider';

const Inquiry = () => {
  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const appStyles = appStyle(currentTheme);
  const [inquiryData, setInquiryData] = useState<InquiryUserData[]>([]);
  const [isRefresh, setIsRefresh] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    getInquiryUserData();
  }, []);

  const getInquiryUserData = ({ _isRefresh = false } = {}) => {
    setIsRefresh(_isRefresh);
    setIsLoading(true);

    Admin.getInquiryUserData()
      .then(response => {
        setInquiryData(response.data);
        setIsRefresh(false);
        setIsLoading(false);
      })
      .catch(error => {
        showToast('error', error.data.message);
        setIsRefresh(false);
        setIsLoading(false);
      });
  };

  const manageLoader = () => {
    if (isLoading && !isRefresh) {
      return <Loader />;
    }

    return null;
  };

  return (
    <Wrapper
      addBottom={false}
      justify={'flex-start'}
      backgroundColor={currentTheme.colors.background}>
      <CommonHeader title={t('inquiry')} />

      {manageLoader() ?? (
        <FlatList
          data={inquiryData}
          renderItem={({ item, index }) => (
            <InquiryItem item={item} index={index} setData={setInquiryData} />
          )}
          keyExtractor={(_, index) => index.toString()}
          refreshControl={
            <RefreshControl
              refreshing={isRefresh}
              onRefresh={() => getInquiryUserData({ _isRefresh: true })}
            />
          }
          style={appStyles.paddingHorizontal}
          contentContainerStyle={appStyles.flexGrow}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={renderEmpty}
        />
      )}
    </Wrapper>
  );
};

export default Inquiry;
