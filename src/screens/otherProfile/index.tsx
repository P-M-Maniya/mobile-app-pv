import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView } from 'react-native';

import { UserData } from '$api//auth/models.tsx';
import DashBoard from '$api//dashboard';
import CommonHeader from '$components/header';
import Loader from '$components/loader';
import OtherMediaView from '$components/otherMediaView';
import SectionView from '$components/sectionView';
import Spacer from '$components/stack/spacer';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';
import createStyles from '$screens/otherProfile/styles.ts';
import { sections } from '$screens/otherProfile/utils.ts';

import { useTheme } from '../../shared/provider';

interface OtherProfileProps {
  route: { params?: { user_code?: number } };
}

const OtherProfile = ({ route }: OtherProfileProps) => {
  const { user_code } = route.params || {};

  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const styles = createStyles({ currentTheme });

  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    getUserDetails();
  }, []);

  const getUserDetails = () => {
    if (user_code) {
      setIsLoading(true);

      DashBoard.getUserDetails(user_code)
        .then(response => {
          setUserData(response.data[0]);
          setIsLoading(false);
        })
        .catch(() => {
          setIsLoading(false);
          showToast('error', t('toastMsg.userDetailsNotFound'));
        });
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  if (!userData) {
    return;
  }

  return (
    <Wrapper
      addBottom={false}
      justify="flex-start"
      backgroundColor={currentTheme.colors.background}>
      <CommonHeader showBack={true} title={t('userDetails')} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}>
        <Spacer height={20} />

        <OtherMediaView item={userData} style={styles.otherMedia} />

        <Spacer height={20} />

        {sections.map(section => (
          <SectionView key={section.name} section={section} userData={userData} />
        ))}
      </ScrollView>
    </Wrapper>
  );
};

export default OtherProfile;
