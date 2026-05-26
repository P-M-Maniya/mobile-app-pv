import { Dimensions, Platform } from 'react-native';

const constant = {
  appName: 'ReactNativeStructure',
  isShowAPI: true,
  privacyPolicy: 'url-etc',
  termsOfUse: 'url-etc',
  appStoreReview: 'url-etc',
  supportEmail: 'email',
  playStoreReview: '',

  /** screen */
  screen: Dimensions.get('window'),
  screenHeight:
    (Platform.OS === 'ios' && Dimensions.get('window').height) ||
    Dimensions.get('window').height - 24,
  screenWidth: Dimensions.get('window').width,
  fullScreenHeight: Dimensions.get('window').height,
  buttonWidth: Dimensions.get('window').width - 36,

  /** iphone and android condition */
  isIphoneX: Platform.OS === 'ios' && Dimensions.get('window').height === 812,
  isIOS: Platform.OS === 'ios',
  isiPAD: Dimensions.get('window').height / Dimensions.get('window').width < 1.6,
  isIpad:
    Dimensions.get('window').width > 400 &&
    Dimensions.get('window').height / Dimensions.get('window').width < 1.6,

  isANDROID: Platform.OS === 'android',

  spacingHorizontalAllView: 25,
  twoBoxSpace: 15,

  passwordRegex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  contactRegex: /^[6-9]\d{9}$/,
  date: /^(0[1-9]|[12][0-9]|3[01])-(0[1-9]|1[0-2])-[0-9]{4}$/,
  time: /^(0[1-9]|1[0-2]):[0-5][0-9] (AM|PM)$/,

  isAdmin: (user_category_name?: string): boolean => user_category_name === 'admin',
  adminMobNumber: '+919879879871',
};

export default constant;
