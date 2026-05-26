import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import BroadcastListForUser from '$screens/Admin/broadcastlistforuser';
import CreateBroadcast from '$screens/Admin/createbroadcast';
import Favourites from '$screens/favourite';
import ForgotPasswordScreen from '$screens/forgotpassword';
import LoginScreen from '$screens/login';
import NumberVerifyScreen from '$screens/numberVerify';
import OnboardingScreen from '$screens/onboarding';
import OtherProfile from '$screens/otherProfile';
import Profile from '$screens/profile';
import BasicDetails from '$screens/register/basicDetails';
import FamilyBackground from '$screens/register/familyBackground';
import GeneralInformation from '$screens/register/generalInformation';
import IdVerification from '$screens/register/idVerification';
import MaternalDetails from '$screens/register/maternalDetails';
import MediaDetails from '$screens/register/MediaDetails';
import OtherDetails from '$screens/register/othersDetails';
import PersonalDetails from '$screens/register/personalDetails';
import ProfessionalDetails from '$screens/register/professionalDetails';
import ReligionDetails from '$screens/register/religionDetails';
import ResetPasswordScreen from '$screens/resetpassword';
import Splash from '$screens/splash';

import constant from '../shared/app-constant';

import AdminBottomNavigation from './AdminBottomNavigation';
import BottomTabNavigator from './BottomNavigation';
import { screenConstant } from './utils';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={screenConstant.Splash}
      screenOptions={constant.isIOS ? { animation: 'fade', animationDuration: 600 } : {}}>
      <Stack.Screen
        name={screenConstant.Splash}
        component={Splash}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.Onboarding}
        component={OnboardingScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={screenConstant.Register}
        component={GeneralInformation}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.IdVerification}
        component={IdVerification}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.BasicDetails}
        component={BasicDetails}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.ReligiousDetails}
        component={ReligionDetails}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.PersonalDetails}
        component={PersonalDetails}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.FamilyBackground}
        component={FamilyBackground}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.MaternalDetails}
        component={MaternalDetails}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.ProfessionalDetails}
        component={ProfessionalDetails}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.OtherDetails}
        component={OtherDetails}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.MediaDetails}
        component={MediaDetails}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={screenConstant.Login}
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.ForgotPassword}
        component={ForgotPasswordScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.NumberVerify}
        component={NumberVerifyScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.ResetPassword}
        component={ResetPasswordScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.Favourites}
        component={Favourites}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.BottomTabNavigator}
        component={BottomTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.AdminBottomNavigation}
        component={AdminBottomNavigation}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.Profile}
        component={Profile}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.OtherProfile}
        component={OtherProfile}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.CreateBroadcast}
        component={CreateBroadcast}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenConstant.BroadcastListForUser}
        component={BroadcastListForUser}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
