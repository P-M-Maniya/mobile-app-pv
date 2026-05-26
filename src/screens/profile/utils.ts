import { ProfileSection } from '$components/sectionView';

export const sections: ProfileSection[] = [
  {
    name: 'mediaDetails',
    title: 'mediaDetails.title',
    type: 'other_media',
    editable: true,
  },
  {
    name: 'generalInformation',
    title: 'generalInformation.title',
    editable: true,
    fields: [
      {
        label: 'generalInformation.fields.first_name',
        key: 'first_name',
      },
      { label: 'generalInformation.fields.last_name', key: 'last_name' },
      { label: 'basicDetails.fields.gender_code', key: 'gender_name' },
      {
        label: 'generalInformation.fields.phone_number',
        key: 'phone_number',
      },
    ],
  },
  {
    name: 'IDInformation',
    title: 'idVerification.title',
    editable: false,
    fields: [
      { label: 'idVerification.fields.govDocumentType', key: 'gov_document_type_name' },
      { label: 'idVerification.fields.documentNumber', key: 'gov_document_number' },
      {
        label: 'idVerification.fields.documentUpload',
        key: 'gov_document',
        type: 'image',
        style: { height: 40, width: 65 },
      },
    ],
  },
  {
    name: 'basicDetails',
    title: 'basicDetails.title',
    editable: true,
    fields: [
      { label: 'basicDetails.fields.birth_date', key: 'birth_date' },
      { label: 'basicDetails.fields.birth_time', key: 'birth_time' },
      { label: 'basicDetails.fields.birth_place', key: 'birth_place' },
      { label: 'basicDetails.fields.age', key: 'age' },
      { label: 'basicDetails.fields.marital_status_code', key: 'marital_status_name' },
    ],
  },
  {
    name: 'religionDetails',
    title: 'religionDetails.title',
    editable: true,
    fields: [
      { label: 'religionDetails.fields.religion_code', key: 'religion_name' },
      { label: 'religionDetails.fields.cast_code', key: 'cast_name' },
      { label: 'religionDetails.fields.gothram', key: 'gothram' },
      { label: 'religionDetails.fields.mother_tongue_code', key: 'mother_tongue_name' },
      { label: 'religionDetails.fields.dosh', key: 'dosh' },
    ],
  },
  {
    name: 'personalDetails',
    title: 'personalDetails.title',
    editable: true,
    fields: [
      { label: 'personalDetails.fields.height_code', key: 'height_ft' },
      { label: 'personalDetails.fields.weight_code', key: 'weight_kg' },
      { label: 'personalDetails.fields.disability', key: 'disability' },
      { label: 'personalDetails.fields.financial_class_code', key: 'financial_class_name' },
      { label: 'personalDetails.fields.family_type_code', key: 'family_type_name' },
      { label: 'personalDetails.fields.address', key: 'address', numberOfLinesValue: 2 },
      { label: 'personalDetails.fields.pin_code', key: 'pin_code', numberOfLinesValue: 2 },
      { label: 'personalDetails.fields.state', key: 'state', numberOfLinesValue: 2 },
      { label: 'personalDetails.fields.city', key: 'city', numberOfLinesValue: 2 },
    ],
  },
  {
    name: 'familyBackground',
    title: 'familyBackground.title',
    editable: true,
    fields: [
      { label: 'familyBackground.fields.father_name', key: 'father_name' },
      { label: 'familyBackground.fields.mother_name', key: 'mother_name' },
      { label: 'familyBackground.fields.brother_count', key: 'brother_count' },
      { label: 'familyBackground.fields.sister_count', key: 'sister_count' },
      { label: 'familyBackground.fields.native_place', key: 'native_place' },
      {
        label: 'familyBackground.fields.sub_district',
        key: 'sub_district',
        numberOfLinesValue: 2,
      },
    ],
  },
  {
    name: 'maternalDetails',
    title: 'maternalDetails.title',
    editable: true,
    fields: [
      { label: 'maternalDetails.fields.maternal_name', key: 'maternal_name' },
      { label: 'maternalDetails.fields.maternal_place', key: 'maternal_place' },
    ],
  },
  {
    name: 'professionalDetails',
    title: 'professionalDetails.title',
    editable: true,
    fields: [
      // { label: 'professionalDetails.fields.occupation', key: 'occupation' },
      { label: 'professionalDetails.fields.annual_income', key: 'annual_income' },
      {
        label: 'professionalDetails.fields.employment_sector_code',
        key: 'employment_sector_name',
      },
      {
        label: 'professionalDetails.fields.highest_education_code',
        key: 'highest_education_name',
        numberOfLinesValue: 2,
      },
      {
        label: 'professionalDetails.fields.additional_degree_code',
        key: 'additional_education_name',
        numberOfLinesValue: 2,
      },
      {
        label: 'professionalDetails.fields.hcis_code',
        key: 'hcis_code',
        numberOfLinesValue: 2,
        conditionKey: 'in_srk',
      },
      {
        label: 'professionalDetails.fields.work_location',
        key: 'work_location',
        numberOfLinesValue: 2,
      },
      {
        label: 'professionalDetails.fields.work_state',
        key: 'work_state',
        numberOfLinesValue: 2,
      },
      { label: 'professionalDetails.fields.work_city', key: 'work_city', numberOfLinesValue: 2 },
    ],
  },
  {
    name: 'otherDetails',
    title: 'otherDetails.title',
    editable: true,
    fields: [
      {
        label: 'otherDetails.fields.reference_name',
        key: 'reference_name',
      },
      {
        label: 'otherDetails.fields.reference_phone_number',
        key: 'reference_phone_number',
      },
      {
        label: 'otherDetails.fields.user_hobby',
        key: 'user_hobby',
        type: 'hobby',
        numberOfLinesValue: 2,
      },
      {
        label: 'otherDetails.fields.about_self',
        key: 'about_self',
        numberOfLinesValue: 2,
      },
    ],
  },
];
