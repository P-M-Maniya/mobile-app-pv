import { Formik, FormikProps } from 'formik';
import React, { RefObject, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import {
  KeyboardAvoidingView,
  ScrollView,
  TextInput as RNTextInput,
  TouchableOpacity,
} from 'react-native';

import Auth from '$api//auth';
import Button from '$components/button';
import DateTimePicker from '$components/date-time-picker';
import CustomDropdown from '$components/dropdown';
import ImagePickerComponent from '$components/imagepicker';
import {
  FormField,
  FormStep,
  FormValues,
  SubFieldValue,
} from '$components/multiStepAuthForm/utils.ts';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import TextInput from '$components/textinput';

import constant from '../../shared/app-constant';
import { calculateAge, convertDDMMYYYYtoISO, debounce } from '../../shared/app-helper';
import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

interface MultiStepFormProps {
  data: FormStep;
  initialValues: Partial<FormValues>;
  onSubmit: (values: Partial<FormValues>) => void;
  validate: (values: Partial<FormValues>) => Partial<FormValues>;
  onPrevious?: () => void;
  leftButtonTranslationKey?: string;
  rightButtonTranslationKey?: string;
  rightButton?: string;
  isLoading?: boolean;
}

const MultiStepForm: React.FC<MultiStepFormProps> = ({
  data,
  initialValues,
  onSubmit,
  onPrevious,
  validate,
  leftButtonTranslationKey,
  rightButtonTranslationKey,
  rightButton,
  isLoading,
}) => {
  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const appStyles = appStyle();

  const inputRefs = useRef<Record<keyof FormValues, RefObject<RNTextInput | null>>>({});

  const manageOnchange = (fieldText: string | Date, field: FormField) => {
    let text = String(fieldText);
    switch (field.name) {
      case 'phone_number':
      case 'pin_code':
      case 'annual_income':
      case 'reference_phone_number':
        return String(text).replace(/[^0-9]/g, '');

      case 'birth_date': {
        const date = new Date(text);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = String(date.getFullYear());

        const finalDate = `${day}-${month}-${year}`;
        return finalDate;
      }

      case 'father_name':
        if (initialValues.middle_name && !text.startsWith(initialValues.middle_name)) {
          text = initialValues.middle_name;
        }
        return text;

      default:
        return text;
    }
  };

  const manageHandleChange = (
    handleChange: {
      (e: React.ChangeEvent<any>): void;
      <T = string | React.ChangeEvent<any>>(
        field: T,
      ): T extends React.ChangeEvent<any> ? void : (e: string | React.ChangeEvent<any>) => void;
    },
    formattedText: string,
    field: FormField,
  ) => {
    handleChange(field.name)(formattedText);

    if (field.name === 'birth_date') {
      debounce(() => {
        handleChange('age')(calculateAge(formattedText));
      }, 10);
    }

    if (field.name === 'pin_code') {
      debounce(() => {
        Auth.getCountryStateCity(Number(formattedText)).then(countryStateCity => {
          handleChange('state')(countryStateCity.data.state);
          handleChange('city')(countryStateCity.data.city);
        });
      }, 1000);
    }
  };

  const maxDate = useMemo(() => {
    const today = new Date();
    return new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
  }, []);

  const defaultPickerDate = useMemo(() => {
    const today = new Date();
    return new Date(today.getFullYear() - 18, new Date().getMonth(), new Date().getDate());
  }, []);

  return (
    <Formik<Partial<FormValues>>
      initialValues={initialValues}
      validate={validate}
      onSubmit={values => {
        onSubmit(values);
      }}>
      {(formikProps: FormikProps<Partial<FormValues>>) => {
        const { handleChange, setFieldValue, handleBlur, handleSubmit, values, errors, touched } =
          formikProps;

        return (
          <>
            <KeyboardAvoidingView
              behavior={constant.isIOS ? 'padding' : 'height'}
              keyboardVerticalOffset={constant.isANDROID ? 40 : 0}
              style={appStyles.fullScreen}>
              <ScrollView
                style={appStyles.paddingHorizontal}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled">
                <Spacer height={20} />

                <VStack
                  align={'center'}
                  style={{
                    alignSelf: 'center',
                    height: 100,
                    width: 100,
                    borderRadius: 100,
                    backgroundColor: currentTheme.colors.border,
                  }}>
                  {data?.screenIcon && (
                    <Text
                      size={'max'}
                      family={'icon'}
                      color={currentTheme.colors.primary}
                      text={data.screenIcon}
                    />
                  )}
                </VStack>

                <Spacer height={20} />

                <Text
                  textAlign="center"
                  textVariant="title"
                  color={currentTheme.colors.primary}
                  translationKey={data.title}
                />

                <Spacer height={40} />

                {data.fields.map((field, index) => {
                  const isConditional =
                    field.conditional && !(values[field.conditional] as boolean);

                  if (isConditional) return null;

                  const fieldRef =
                    inputRefs.current[field.name] ||
                    (inputRefs.current[field.name] = React.createRef<RNTextInput>());

                  const defaultSubFieldData = field.subFields?.reduce(
                    (acc, subField) => ({ ...acc, [subField.name]: '' }),
                    {},
                  ) || { name: '', age: '' };
                  const subFieldData = (values[field.name] as SubFieldValue[]) || [
                    defaultSubFieldData,
                  ];

                  return (
                    <VStack key={field.name} align="stretch" width="100%">
                      <Spacer height={8} />

                      {field.type === 'subFields' && (
                        <>
                          {(() => {
                            const subFields = field.subFields;
                            if (!subFields || subFields.length === 0) return null;

                            return (
                              <>
                                {subFieldData.map((subFieldsItem, subFieldsIndex) => (
                                  <VStack align="center" key={subFieldsIndex}>
                                    <HStack justify={'space-between'} width={'100%'}>
                                      {subFields.map(subField => (
                                        <VStack
                                          key={subField.name}
                                          width={subField.width || `${100 / subFields.length}%`}>
                                          <TextInput
                                            label={subField.label}
                                            value={subFieldsItem[subField.name] || ''}
                                            onChangeText={text => {
                                              const subFieldsData = [...subFieldData];
                                              subFieldsData[subFieldsIndex] = {
                                                ...subFieldsData[subFieldsIndex],
                                                [subField.name]: text,
                                              };
                                              setFieldValue(`${field.name}`, subFieldsData);
                                            }}
                                            onBlur={handleBlur(`${field.name}`)}
                                            keyboardType={subField.keyboardType}
                                            maxLength={subField.maxLength}
                                          />
                                        </VStack>
                                      ))}
                                    </HStack>

                                    <Spacer height={8} />

                                    {subFieldData.length - 1 === subFieldsIndex && (
                                      <>
                                        <Spacer width={8} />
                                        <TouchableOpacity
                                          onPress={() => {
                                            const newSubFieldData = subFields.reduce(
                                              (acc, subField) => ({
                                                ...acc,
                                                [subField.name]: '',
                                              }),
                                              {},
                                            );
                                            setFieldValue(`${field.name}`, [
                                              ...subFieldData,
                                              newSubFieldData,
                                            ]);
                                          }}
                                          disabled={subFieldData.some(_subFieldsItem =>
                                            subFields.some(
                                              subField => !_subFieldsItem[subField.name]?.trim(),
                                            ),
                                          )}>
                                          <Text
                                            color={currentTheme.colors.primary}
                                            family={'icon'}
                                            text={'add-circle'}
                                            size="1md"
                                          />
                                        </TouchableOpacity>
                                      </>
                                    )}
                                  </VStack>
                                ))}
                              </>
                            );
                          })()}
                        </>
                      )}

                      {field.type === 'textInput' && (
                        <TextInput
                          ref={fieldRef}
                          label={field.label}
                          editable={!field.disable}
                          required={field?.required}
                          subType={field?.subType}
                          value={values[field.name]?.toString() || ''}
                          onChangeText={text => {
                            const formattedText = manageOnchange(text, field);

                            manageHandleChange(handleChange, formattedText, field);
                          }}
                          onBlur={handleBlur(`${field.name}`)}
                          errorTranslationKey={touched[field.name] ? errors[field.name] : undefined}
                          returnKeyType={index === data.fields.length - 1 ? 'done' : 'next'}
                          submitBehavior={
                            field.multiLine
                              ? 'newline'
                              : index === data.fields.length - 1
                                ? 'blurAndSubmit'
                                : 'submit'
                          }
                          keyboardType={field.keyboardType}
                          multiline={field.multiLine}
                          maxLength={field.maxLength}
                          isPassword={field.isPassword}
                          onSubmitEditing={() => {
                            if (field.name === 'birthPlace') {
                              const birthPlaceField = data.fields.find(
                                f =>
                                  f.name === 'gender_code' &&
                                  f.type === 'textInput' &&
                                  !f.conditional,
                              );

                              if (birthPlaceField) {
                                const birthPlaceRef = inputRefs.current[birthPlaceField.name];
                                birthPlaceRef?.current?.focus();
                              }
                            } else {
                              // const nextIndex = data.fields.findIndex((f, i) => {
                              //   if (i > index && f.type === 'textInput' && isConditional === false) {
                              //     return true;
                              //   }
                              //
                              //   return i > index && f.type === 'textInput' && !f.conditional;
                              // });
                              const nextIndex = data.fields.findIndex((f, i) => {
                                if (i <= index || f.type !== 'textInput') return false;

                                if (f.conditional) {
                                  return values[f.conditional] as boolean;
                                }

                                return true;
                              });

                              if (nextIndex !== -1) {
                                const nextField = data.fields[nextIndex];

                                const nextRef = inputRefs.current[nextField.name];
                                nextRef?.current?.focus();
                              }
                            }
                          }}
                        />
                      )}

                      {field.type === 'dropDown' && field.data && (
                        <VStack>
                          <Text textVariant="subtitle" color={currentTheme.colors.text}>
                            {t(field.label)}{' '}
                            {field?.required && (
                              <Text style={{ color: currentTheme.colors.error }}> *</Text>
                            )}
                          </Text>
                          <CustomDropdown
                            search={field.searchable}
                            isSingleChoice={field.selectionLimit === 1}
                            placeholder={''}
                            data={field.data}
                            onSelectionChange={selected => {
                              const valueToStore =
                                field.selectionLimit === 1 ? (selected[0] ?? null) : selected;

                              setFieldValue(field.name as string, valueToStore);
                            }}
                            selectedValues={
                              field.selectionLimit === 1
                                ? [values[field.name] as string]
                                : (values[field.name] as [string, string])
                            }
                          />
                          {touched[field.name] && (
                            <Text
                              size="xxs"
                              color={currentTheme.colors.error}
                              translationKey={errors[field.name]}
                            />
                          )}
                        </VStack>
                      )}

                      {field.type === 'attachment' && (
                        <VStack>
                          <ImagePickerComponent
                            initialData={values[field.name] as []}
                            selectionLimit={field.selectionLimit}
                            isProfilePhoto={field.isProfile}
                            sectionTitle={field.label}
                            title={field.description}
                            aspectRatio={field.imageAspectRatio}
                            onImagesSelected={_values => {
                              setFieldValue(field.name as string, _values);
                            }}
                          />

                          {touched[field.name] && (
                            <Text
                              size="xxs"
                              color={currentTheme.colors.error}
                              translationKey={errors[field.name]}
                            />
                          )}
                        </VStack>
                      )}

                      {field.type === 'checkbox' && (
                        <TouchableOpacity
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}
                          onPress={() => setFieldValue(field.name as string, !values[field.name])}>
                          <Text textVariant="subtitle" color={currentTheme.colors.text}>
                            {t(field.label)}
                          </Text>
                          <Text
                            color={currentTheme.colors.primary}
                            family={'icon'}
                            text={values[field.name] ? 'checkbox-checked' : 'checkbox'}
                            size="1xs"
                          />
                        </TouchableOpacity>
                      )}

                      {field.type === 'date' && (
                        <DateTimePicker
                          mode="date"
                          date={
                            values[field.name]?.toString()
                              ? new Date(convertDDMMYYYYtoISO(values[field.name]?.toString() || ''))
                              : defaultPickerDate
                          }
                          label={field.label}
                          maximumDate={maxDate}
                          onConfirm={(selectedDate: Date) => {
                            const formattedText = manageOnchange(selectedDate, field);
                            manageHandleChange(handleChange, formattedText, field);
                          }}
                          required={field?.required || false}
                          value={values[field.name]?.toString() || ''}
                          errorTranslationKey={touched[field.name] ? errors[field.name] : undefined}
                        />
                      )}

                      <Spacer height={8} />
                    </VStack>
                  );
                })}
              </ScrollView>
            </KeyboardAvoidingView>

            <HStack style={appStyles.paddingHorizontal}>
              {onPrevious && (
                <Button
                  translationKey={leftButtonTranslationKey || 'previous'}
                  textStyle={{ color: currentTheme.colors.primary }}
                  onPress={onPrevious}
                  backgroundColor={currentTheme.colors.background}
                  style={{
                    borderWidth: 1,
                    borderColor: currentTheme.colors.border,
                  }}
                  leftComponent={
                    <Text
                      color={currentTheme.colors.primary}
                      family={'icon'}
                      size={'md'}
                      text={'arrow-left'}
                      textAlign={'right'}
                    />
                  }
                />
              )}

              <Spacer />

              <Button
                loading={isLoading}
                onPress={handleSubmit}
                translationKey={rightButtonTranslationKey || 'next'}
                rightComponent={
                  <Text
                    color={currentTheme.colors.textWhite}
                    family={'icon'}
                    size={'md'}
                    text={rightButton || 'arrow-right'}
                    textAlign={'right'}
                  />
                }
              />
            </HStack>
          </>
        );
      }}
    </Formik>
  );
};

export default MultiStepForm;
