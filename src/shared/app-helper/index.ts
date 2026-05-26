import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert, PermissionsAndroid, Platform } from 'react-native';
import { AlertButton, AlertOptions } from 'react-native/Libraries/Alert/Alert';
import { Image } from 'react-native-image-crop-picker';

import {
  UserData,
  DocumentProfile,
  GOVDocument,
  OtherMedia,
  UserHobby,
  RegisterBody,
} from '$api//auth/models';

import constant from '../app-constant';

export const storageKey = {
  appTheme: 'APP_THEME',
  hasCompletedOnboarding: 'HAS_COMPLETED_ONBOARDING',
  deviceDetails: 'DEVICE_DETAILS',
  loginToken: 'LOGIN_TOKEN',
  userData: 'USER_DATA',
};

export async function setItem<T>(key: string, value: T): Promise<void> {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (e) {
    console.error('AsyncStorage setItem error:', e);
  }
}

export async function getItem<T>(key: string): Promise<T | undefined> {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? (JSON.parse(jsonValue) as T) : undefined;
  } catch (e) {
    console.error('AsyncStorage getItem error:', e);
    return undefined;
  }
}

export async function removeItem(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    console.error('AsyncStorage removeItem error:', e);
  }
}

export async function clearAll(): Promise<void> {
  try {
    await AsyncStorage.clear();
  } catch (e) {
    console.error('AsyncStorage clearAll error:', e);
  }
}

export const clearAllExcept = async () => {
  try {
    const keysToKeep = [
      storageKey.appTheme,
      storageKey.deviceDetails,
      storageKey.hasCompletedOnboarding,
      'data',
    ];
    const allKeys = await AsyncStorage.getAllKeys();

    const keysToRemove = allKeys.filter((key: string) => !keysToKeep.includes(key));

    if (keysToRemove.length > 0) {
      await AsyncStorage.multiRemove(keysToRemove);
    }
  } catch (e) {
    console.error('Error clearing data except keys', e);
  }
};

export const onAlert = (
  title: string = '',
  message?: string,
  buttons?: AlertButton[],
  options?: AlertOptions,
) => {
  Alert.alert(title, message, buttons, options);
};

let timeoutId: number;
export const debounce = (cb: () => void, delay: number) => {
  clearTimeout(timeoutId);
  timeoutId = setTimeout(() => {
    cb();
  }, delay);
};

export const calculateAge = (birthDateString: string): string => {
  if (!birthDateString || birthDateString.length !== 10) return '';

  const [day, month, year] = birthDateString.split('-').map(Number);
  const birthDate = new Date(year, month - 1, day);
  const today = new Date();

  if (isNaN(birthDate.getTime())) return '';

  let age = today.getFullYear() - birthDate.getFullYear();
  const hasHadBirthdayThisYear =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());

  if (!hasHadBirthdayThisYear) {
    age -= 1;
  }

  return age.toString();
};

export const formatDate = (text: string, dateFormat = false) => {
  const digits = text.replace(/\D/g, '');
  const currentYear = new Date().getFullYear();
  const maxYear = currentYear - 18;

  let day = '';
  let month = '';
  let year = '';

  if (digits.length >= 1) {
    day = digits.slice(0, 2);
    if (parseInt(day, 10) > 31) {
      day = '';
    } else if (day === '00') {
      day = '0';
    }
  }

  if (digits.length >= 3) {
    month = digits.slice(2, 4);
    if (parseInt(month, 10) > 12) {
      month = '';
    } else if (month === '00') {
      month = '0';
    }
  }

  if (digits.length >= 5) {
    year = digits.slice(4, 8);
    if (!dateFormat && parseInt(year, 10) > maxYear) {
      year = '';
    } else if (year === '0') {
      year = '';
    }
  }

  let formatted = day;
  if (month) formatted += `-${month}`;
  if (year) formatted += `-${year}`;

  // Check Age >= 18 (only when dateFormat is false)
  if (!dateFormat && digits.length === 8 && Number(calculateAge(formatted)) < 18) {
    year = '';
  }

  // Check if date is not lower than today (only when dateFormat is true)
  if (dateFormat && digits.length === 8 && day && month && year) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const inputDate = new Date(parseInt(year, 10), parseInt(month, 10) - 1, parseInt(day, 10));

    if (inputDate < today) {
      year = '';
    }
  }

  let formatted2 = day;
  if (month) formatted2 += `-${month}`;
  if (year) formatted2 += `-${year}`;

  return formatted2;
};

export const convertToCodes = (array: UserHobby[] | any[], key = 'hobby_code', asObject = true) => {
  return array.map(item => {
    const value = typeof item === 'object' && item !== null && key in item ? item[key] : item;

    return asObject ? { [key]: value } : value;
  });
};

export const transformMedia = (
  media: GOVDocument[] | DocumentProfile[] | OtherMedia[],
): Image[] => {
  return media.map(item => {
    return {
      ...item,
      path: item.file_url,
      mime: item.file_type,
      size: 0,
      width: 0,
      height: 0,
    };
  });
};

export const findChanges = (oldData: any[], newData?: any[] | string, key = 'media_code') => {
  const newDataArray = Array.isArray(newData) ? newData : [];
  const oldDataArray = Array.isArray(oldData) ? oldData : [];

  const oldMediaCodes = oldDataArray.map(item => item[key]).filter(Boolean);
  const newMediaCodes = newDataArray.map(item => item[key]).filter(Boolean);

  let removed = oldDataArray.filter(item => item[key] && !newMediaCodes.includes(item[key]));

  const added = newDataArray.filter(item => !item[key] || !oldMediaCodes.includes(item[key]));

  if (key === 'media_code') {
    removed = convertToCodes(removed, key, false);
  }

  return { added, removed };
};

export const requestGalleryPermission = async (): Promise<boolean> => {
  if (Platform.OS === 'android') {
    try {
      const permission =
        Platform.Version >= 33
          ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
          : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;

      const granted = await PermissionsAndroid.request(permission);

      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn('Permission error:', err);
      return false;
    }
  }

  return true;
};

export const dropDownValues = (data: any[], labelKey: string, valueKey: string) => {
  return data.map(item => {
    return {
      label: item[labelKey].toString(),
      value: item[valueKey],
    };
  });
};

export const masterCodeToName = (data: any[], matchKey: string, code: number | string) => {
  const _tempData = data.find(_item => _item[matchKey] === code);

  if (_tempData) {
    return _tempData;
  }

  return '';
};

export type RNFile = {
  uri: string;
  type: string;
  name: string;
};

export const makeRNFile = (file: Image): RNFile => ({
  uri: constant.isANDROID ? file.path : file.path.replace('file://', ''),
  type: file.mime || 'image/jpeg',
  name: file.filename || `upload-${Date.now()}-${Math.random().toString(36).substring(7)}.jpg`,
});

export const checkProfileCompletion = (userData: UserData) => {
  if (!userData) return false;

  const isEmpty = (value: any) => value === null || value === undefined || value === '';

  if (
    isEmpty(userData.first_name) ||
    isEmpty(userData.middle_name) ||
    isEmpty(userData.last_name) ||
    isEmpty(userData.user_full_name) ||
    isEmpty(userData.phone_number) ||
    isEmpty(userData.birth_date) ||
    isEmpty(userData.birth_place) ||
    isEmpty(userData.birth_time) ||
    isEmpty(userData.age) ||
    isEmpty(userData.gender_code)
  ) {
    return false;
  }

  if (
    isEmpty(userData.gov_document_number) ||
    isEmpty(userData.gov_document_type_code) ||
    isEmpty(userData.gov_document_type_name) ||
    !userData.gov_document ||
    userData.gov_document.length === 0
  ) {
    return false;
  }

  if (isEmpty(userData.religion_code) || isEmpty(userData.cast_code)) {
    return false;
  }

  if (
    isEmpty(userData.mother_tongue_code) ||
    isEmpty(userData.marital_status_code) ||
    isEmpty(userData.father_name) ||
    isEmpty(userData.mother_name) ||
    isEmpty(userData.native_place) ||
    isEmpty(userData.brother_count) ||
    isEmpty(userData.sister_count) ||
    isEmpty(userData.gothram)
  ) {
    return false;
  }

  if (isEmpty(userData.height_code) || isEmpty(userData.weight_code)) {
    return false;
  }

  if (isEmpty(userData.financial_class_code) || isEmpty(userData.family_type_code)) {
    return false;
  }

  if (
    isEmpty(userData.address) ||
    isEmpty(userData.pin_code) ||
    isEmpty(userData.state) ||
    isEmpty(userData.city)
  ) {
    return false;
  }

  if (isEmpty(userData.highest_education_code)) {
    return false;
  }

  if (isEmpty(userData.employment_sector_code) || isEmpty(userData.occupation)) {
    return false;
  }

  if (
    isEmpty(userData.work_location) ||
    isEmpty(userData.work_state) ||
    isEmpty(userData.work_city)
  ) {
    return false;
  }

  if (isEmpty(userData.about_self)) {
    return false;
  }

  if (isEmpty(userData.maternal_name) || isEmpty(userData.maternal_place)) {
    return false;
  }

  if (isEmpty(userData.sub_district)) {
    return false;
  }

  if (!userData.document_profile || userData.document_profile.length === 0) {
    return false;
  }

  if (!userData.other_media || userData.other_media.length === 0) {
    return false;
  }

  return true;
};

export function removeEmptyFields(obj: RegisterBody) {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) => {
      if (value === '' || value === null || value === undefined) {
        return false;
      }
      if (Array.isArray(value) && value.length === 0) {
        return false;
      }
      return true;
    }),
  );
}

export function convertDDMMYYYYtoISO(dateStr: string) {
  const [day, month, year] = dateStr.split('-');
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}
