import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Linking, RefreshControl, TouchableOpacity } from 'react-native';

import { Admin } from '$api//admin';
import Auth from '$api//auth';
import DashBoard from '$api//dashboard';
import Button from '$components/button';
import Divider from '$components/divider';
import CommonHeader from '$components/header';
import ProfileCard from '$components/profilecard';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import Text from '$components/text';
import TextInput from '$components/textinput';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';
import createStyles from '$screens/settings/styles.ts';
import { userStore } from '$zustand/user';

import { screenConstant } from '../../navigation/utils.ts';
import constant from '../../shared/app-constant';
import { clearAllExcept, onAlert } from '../../shared/app-helper';
import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

interface ListItem {
  name: string;
  title: string;
  leftIcon?: string;
  rightIcon?: string;
  type?: 'textInput' | 'textInputWithButton';
  multiline?: boolean;
  value?: string;
}

const Settings = () => {
  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const appStyles = appStyle(currentTheme);
  const styles = createStyles({ currentTheme });

  const navigation = useNavigation<any>();
  const { userData, updateUserData } = userStore();
  const isAdmin = constant.isAdmin(userData.user_category_name);

  const settingsData: ListItem[] = [
    { name: 'myProfile', title: 'settings.myProfile', leftIcon: 'user', rightIcon: 'arrow-right' },
    {
      name: 'resetPassword',
      title: 'settings.resetPassword',
      leftIcon: 'reset-password',
      rightIcon: 'arrow-right',
    },
    { name: 'favorite', title: 'settings.favorite', leftIcon: 'heart', rightIcon: 'arrow-right' },
    {
      name: 'privacyPolicy',
      title: 'settings.privacyPolicy',
      leftIcon: 'privacy-policy',
      rightIcon: 'arrow-right',
    },
    {
      name: 'termsOfServices',
      title: 'settings.termsOfServices',
      leftIcon: 'terms-of-services',
      rightIcon: 'arrow-right',
    },
    {
      name: 'contactUs',
      title: 'settings.contactUs',
      leftIcon: 'contact-us',
      rightIcon: 'arrow-right',
    },
    {
      name: 'deleteAccount',
      title: 'settings.deleteAccount',
      leftIcon: 'trash-bin-empty',
      rightIcon: 'arrow-right',
    },
  ];

  const adminSettingsData: ListItem[] = [
    {
      name: 'app_key',
      title: 'settings.apiKey',
      type: 'textInputWithButton',
      multiline: true,
    },
    {
      name: 'resetPassword',
      title: 'settings.resetPassword',
      leftIcon: 'reset-password',
      rightIcon: 'arrow-right',
    },
    {
      name: 'privacyPolicy',
      title: 'settings.privacyPolicy',
      leftIcon: 'privacy-policy',
      rightIcon: 'arrow-right',
    },
    {
      name: 'termsOfServices',
      title: 'settings.termsOfServices',
      leftIcon: 'terms-of-services',
      rightIcon: 'arrow-right',
    },
  ];

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRefresh, setIsRefresh] = useState<boolean>(false);
  const [settings, setSettings] = useState<Record<string, string>>({
    app_key: '',
  });

  const signOut = () => {
    const params = {
      user_code: userData.user_code,
      user_device_code: userData.user_device_code,
    };

    Auth.userLogOut(params)
      .then(() => {
        showToast('success', t('toastMsg.logoutSuccessfully'));
        navigation.replace(screenConstant.Login);
        clearAllExcept();
      })
      .catch(error => {
        showToast('error', error.data.message);
      });
  };

  const deleteUserAccount = () => {
    Auth.deleteUserAccount()
      .then(() => {
        showToast('success', t('toastMsg.deleteAccountSuccessfully'));
        navigation.replace(screenConstant.Login);
        clearAllExcept();
      })
      .catch(error => {
        showToast('error', error.data.message);
      });
  };

  const makeCall = () => {
    const phoneNumber = 'tel:' + constant.adminMobNumber;
    Linking.openURL(phoneNumber);
  };

  const onPressManage = (item: ListItem) => {
    switch (item.name) {
      case 'myProfile':
        navigation.navigate(screenConstant.Profile);
        break;

      case 'resetPassword':
        navigation.navigate(screenConstant.ResetPassword);
        break;

      case 'favorite':
        navigation.navigate(screenConstant.Favourites);
        break;

      case 'contactUs':
        makeCall();
        break;

      case 'deleteAccount': {
        onAlert(t('deleteAccount'), t('deleteAccountMsg'), [
          { text: t('cancel'), style: 'cancel' },
          { text: t('delete'), style: 'destructive', onPress: () => deleteUserAccount() },
        ]);
        break;
      }

      case 'app_key': {
        setIsLoading(true);

        Admin.generateTokenHCIS({ app_key: settings[item.name].trim() })
          .then(() => {
            showToast('success', t('toastMsg.apiKeySetSuccessfully'));
            setIsLoading(false);
            updateSettings(item.name, '');
          })
          .catch(error => {
            setIsLoading(false);
            showToast('error', error.data.message);
          });
        break;
      }
    }
  };

  const updateSettings = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const renderItem = (item: ListItem) => {
    const colors =
      item.name === 'deleteAccount' ? currentTheme.colors.primary : currentTheme.colors.text;

    if (item.type?.includes('textInput')) {
      return (
        <HStack>
          <TextInput
            contentContainerStyle={appStyles.fullScreen}
            label={item.title}
            value={(settings[item.name] as string) || ''}
            onChangeText={text => updateSettings(item.name, text)}
            multiline={item.multiline}
          />

          {item.type === 'textInputWithButton' && (
            <>
              <Spacer width={16} />
              <Button
                disabled={!settings[item.name].trim()}
                onPress={() => onPressManage(item)}
                translationKey={'submit'}
                loading={isLoading}
                style={styles.textInputBtn}
              />
            </>
          )}
        </HStack>
      );
    }

    return (
      <TouchableOpacity activeOpacity={0.7} onPress={() => onPressManage(item)}>
        <HStack style={styles.itemContainer}>
          {item.leftIcon && (
            <>
              <Text family={'icon'} size={'md'} text={item.leftIcon} color={colors} />
              <Spacer width={8} />
            </>
          )}

          {!item.type?.includes('textInput') && (
            <Text textVariant={'subtitle'} translationKey={item.title} color={colors} />
          )}

          {item.rightIcon && (
            <>
              <Spacer />
              <Text
                family={'icon'}
                size={'md'}
                text={item.rightIcon}
                color={currentTheme.colors.text}
              />
            </>
          )}
        </HStack>

        <Divider thickness={0.5} color={currentTheme.colors.border} />
      </TouchableOpacity>
    );
  };

  const renderHeader = () => {
    return <ProfileCard disabled={true} />;
  };

  const getUserDetails = () => {
    if (userData.user_code) {
      setIsRefresh(true);

      DashBoard.getUserDetails(userData.user_code)
        .then(response => {
          updateUserData(response.data[0]);
          setIsRefresh(false);
        })
        .catch(() => {
          setIsRefresh(false);
          showToast('error', t('toastMsg.userDetailsNotFound'));
        });
    }
  };

  return (
    <Wrapper
      justify={'flex-start'}
      addBottom={false}
      backgroundColor={currentTheme.colors.background}>
      <CommonHeader title={t('settings.title')} />

      <FlatList
        data={isAdmin ? adminSettingsData : settingsData}
        renderItem={({ item }) => renderItem(item)}
        refreshControl={
          <RefreshControl refreshing={isRefresh} onRefresh={() => getUserDetails()} />
        }
        ListHeaderComponent={renderHeader}
        style={styles.list}
      />

      <Button
        style={styles.button}
        translationKey={'logOut'}
        onPress={() => {
          onAlert(t('logOut'), t('logOutMsg'), [
            { text: t('cancel'), style: 'cancel' },
            { text: t('logOut'), style: 'destructive', onPress: () => signOut() },
          ]);
        }}
      />
    </Wrapper>
  );
};
export default Settings;
