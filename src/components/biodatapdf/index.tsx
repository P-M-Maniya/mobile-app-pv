import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View, TouchableOpacity, Alert, Platform, PermissionsAndroid } from 'react-native';
import RNFS from 'react-native-fs';
import { generatePDF } from 'react-native-html-to-pdf';

import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import { userStore } from '$zustand/user';

import { useTheme } from '../../shared/provider';

import createStyles from './styles';

const BiodataPDFGenerator: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const { userData } = userStore();
  const { currentTheme } = useTheme();

  const styles = createStyles({ currentTheme });

  const { t } = useTranslation();

  const formatValue = (value: any): string => {
    if (value === null || value === undefined || value === '' || value === 0) {
      return '-';
    }
    return String(value);
  };

  const formatCurrency = (amount: number | null | undefined): string => {
    if (!amount || amount === 0) return '-';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const requestStoragePermission = async (): Promise<boolean> => {
    if (Platform.OS === 'android') {
      try {
        const apiLevel = Platform.Version;
        if (apiLevel >= 33 || apiLevel >= 30) return true;

        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: t('biodataPDF.storagePermissionTitle'),
            message: t('biodataPDF.storagePermissionMessage'),
            buttonPositive: t('biodataPDF.ok'),
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  const generateHTMLContent = (): string => {
    const additionalPhotosHTML = (() => {
      if (!userData.other_media || userData.other_media.length === 0) return '';

      let photos = '<div class="photo-section">';

      userData.other_media.forEach((media, idx) => {
        const breakBefore = idx === 0 ? '' : 'page-break-before: always;';
        photos += `
        <div class="photo-page" style="${breakBefore}">
          <div class="photo-wrapper">
            <img src="${media.file_url}" alt="Additional Photo ${idx + 1}" />
          </div>
        </div>`;
      });

      photos += '</div>';
      return photos;
    })();

    const mainHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        * { margin:0; padding:0; box-sizing:border-box; }
        body {
          font-family:'Arial',sans-serif;
          background:linear-gradient(135deg,#fff5f7 0%,#ffe8ec 100%);
          padding:20px;
        }
        .container{
          max-width:800px;margin:0 auto;background:white;
          border-radius:15px;overflow:hidden;
          box-shadow:0 10px 40px rgba(0,0,0,0.1);
          border:4px solid #f2f2f2;
        }

        /* ---------- PROFILE ---------- */
        .profile-section{padding:40px;text-align:center;page-break-inside:avoid;}
        .profile-image{width:180px;height:180px;border-radius:50%;border:8px solid white;
          margin:0 auto 20px;object-fit:cover;box-shadow:0 8px 20px rgba(0,0,0,0.15);}
        .profile-name{font-size:36px;font-weight:bold;color:#881337;margin-bottom:15px;}
        .profile-tags{display:flex;justify-content:center;gap:10px;margin-bottom:15px;flex-wrap:wrap;}
        .tag{background:white;padding:8px 20px;border-radius:25px;font-weight:bold;
          color:#ec5858;font-size:14px;box-shadow:0 2px 8px rgba(0,0,0,0.1);}
        .contact-info{color:#881337;font-size:16px;margin:8px 0;}

        /* ---------- SECTIONS ---------- */
        .content-section{padding:0 40px 40px 40px;}
        .section{margin-bottom:30px;page-break-inside:avoid;}
        .section-title{font-size:24px;font-weight:bold;color:#881337;margin-bottom:15px;
          padding-bottom:10px;border-bottom:2px solid #f2f2f2;display:flex;align-items:center;}
        .detail-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:15px;}
        .detail-item{padding:15px;border-radius:8px;border:1px solid #f2f2f2;page-break-inside:avoid;}
        .detail-label{font-size:11px;color:#ec5858;font-weight:bold;text-transform:uppercase;
          letter-spacing:0.5px;margin-bottom:5px;}
        .detail-value{font-size:15px;color:#1f2937;font-weight:600;}
        .hobby-tags{display:flex;gap:10px;flex-wrap:wrap;}
        .hobby-tag{color:#1f2937;padding:10px 20px;border-radius:25px;
          font-weight:600;font-size:14px;}

        /* ---------- PHOTO SECTION (FULL-PAGE) ---------- */
        .photo-section{page-break-before:always;}
        .photo-page{
          display:flex;flex-direction:column;
          justify-content:center;align-items:center;
          page-break-before:always;page-break-after:always;page-break-inside:avoid;
          padding:40px;box-sizing:border-box;
          min-height:800px;
        }
        .photo-wrapper{
          width:100%;max-width:700px;display:flex;
          justify-content:center;align-items:center;
        }
        .photo-wrapper img{
          max-width:100%;height:auto;object-fit:contain;
          border-radius:8px;
        }
        .photo-title{
          font-size:22px;font-weight:bold;color:#881337;
          margin-bottom:20px;
        }
     
        .footer{color:#881337;text-align:center;padding:20px;
          background:#fff1f2;margin-top:30px;page-break-inside:avoid;}
        .footer-text{font-weight:600;font-size:15px;margin:5px 0;}

        @media print{
          body{background:white;padding:0;}
          .container{box-shadow:none;border:none;}
        }
        @page{margin:30px 20px;}
      </style>
    </head>
    <body>
      <div class="container">

        <!-- ======== PROFILE ======== -->
        <div class="profile-section">
          ${
            userData.document_profile?.[0]?.file_url
              ? `<img src="${userData.document_profile[0].file_url}" class="profile-image" alt="Profile Photo" />`
              : `<div style="width:180px;height:180px;border-radius:50%;background:#f2f2f2;
                margin:0 auto 20px;display:flex;align-items:center;justify-content:center;
                color:#881337;font-size:18px;">No Photo</div>`
          }
          <h1 class="profile-name">${formatValue(userData.user_full_name)}</h1>
          <div class="profile-tags">
            <span class="tag">${formatValue(userData.age)} Years</span>
            <span class="tag">${formatValue(userData.height_ft)}</span>
          </div>
          <p class="contact-info">Phone: ${userData.phone_number ? `+91 ${userData.phone_number}` : '-'}</p>
          <p class="contact-info">Location: ${formatValue(userData.city)}, ${formatValue(userData.state)} - ${formatValue(userData.pin_code)}</p>
        </div>

        <!-- ======== CONTENT ======== -->
        <div class="content-section">
          <!-- Personal Details --> 
          <div class="section"><h2 class="section-title">Personal Details</h2><div class="detail-grid">
            <div class="detail-item"><div class="detail-label">Date of Birth</div><div class="detail-value">${formatValue(userData.birth_date)}</div></div>
            <div class="detail-item"><div class="detail-label">Birth Place</div><div class="detail-value">${formatValue(userData.birth_place)}</div></div>
            <div class="detail-item"><div class="detail-label">Age</div><div class="detail-value">${formatValue(userData.age)} Years</div></div>
            <div class="detail-item"><div class="detail-label">Height</div><div class="detail-value">${formatValue(userData.height_ft)}</div></div>
            <div class="detail-item"><div class="detail-label">Weight</div><div class="detail-value">${userData.weight_kg ? `${userData.weight_kg} kg` : '-'}</div></div>
            <div class="detail-item"><div class="detail-label">Gender</div><div class="detail-value">${formatValue(userData.gender_name)}</div></div>
            <div class="detail-item"><div class="detail-label">City</div><div class="detail-value">${formatValue(userData.city)}</div></div>
            <div class="detail-item"><div class="detail-label">State</div><div class="detail-value">${formatValue(userData.state)}</div></div>
          </div></div>

          <!-- Religious Background -->
          <div class="section"><h2 class="section-title">Religious Background</h2><div class="detail-grid">
            <div class="detail-item"><div class="detail-label">Religion</div><div class="detail-value">${formatValue(userData.religion_name)}</div></div>
            <div class="detail-item"><div class="detail-label">Cast</div><div class="detail-value">${formatValue(userData.cast_name)}</div></div>
            <div class="detail-item"><div class="detail-label">Mother Tongue</div><div class="detail-value">${formatValue(userData.mother_tongue_name)}</div></div>
            <div class="detail-item"><div class="detail-label">Native Place</div><div class="detail-value">${formatValue(userData.native_place)}</div></div>
            <div class="detail-item"><div class="detail-label">Gothram</div><div class="detail-value">${formatValue(userData.gothram)}</div></div>
            <div class="detail-item"><div class="detail-label">Dosh</div><div class="detail-value">${userData.dosh ? 'Yes' : 'No'}</div></div>
          </div></div>

          <!-- Education & Career -->
          <div class="section"><h2 class="section-title">Education & Career</h2><div class="detail-grid">
            <div class="detail-item"><div class="detail-label">Highest Education</div><div class="detail-value">${formatValue(userData.highest_education_name)}</div></div>
            <div class="detail-item"><div class="detail-label">Additional Degree</div><div class="detail-value">${formatValue(userData.additional_education_name)}</div></div>
            <div class="detail-item"><div class="detail-label">Employment Sector</div><div class="detail-value">${formatValue(userData.employment_sector_name)}</div></div>
            <div class="detail-item"><div class="detail-label">Occupation</div><div class="detail-value">${formatValue(userData.occupation)}</div></div>
            <div class="detail-item"><div class="detail-label">Work Location</div><div class="detail-value">${formatValue(userData.work_city)}, ${formatValue(userData.work_state)}</div></div>
          </div></div>

          <!-- Family Details -->
          <div class="section"><h2 class="section-title">Family Details</h2><div class="detail-grid">
            <div class="detail-item"><div class="detail-label">Father's Name</div><div class="detail-value">${formatValue(userData.father_name)}</div></div>
            <div class="detail-item"><div class="detail-label">Mother's Name</div><div class="detail-value">${formatValue(userData.mother_name)}</div></div>
            <div class="detail-item"><div class="detail-label">Maternal Name</div><div class="detail-value">${formatValue(userData.maternal_name)}</div></div>
            <div class="detail-item"><div class="detail-label">Maternal Place</div><div class="detail-value">${formatValue(userData.maternal_place)}</div></div>
            <div class="detail-item"><div class="detail-label">Family Type</div><div class="detail-value">${formatValue(userData.family_type_name)}</div></div>
            <div class="detail-item"><div class="detail-label">Brothers / Sisters</div><div class="detail-value">${formatValue(userData.brother_count)} / ${formatValue(userData.sister_count)}</div></div>
            <div class="detail-item"><div class="detail-label">Financial Class</div><div class="detail-value">${formatValue(userData.financial_class_name)}</div></div>
          </div></div>

          ${
            userData.user_hobby?.length
              ? `<div class="section"><h2 class="section-title">Hobbies & Interests</h2>
                <div class="hobby-tags">
                  ${userData.user_hobby.map(h => `<span class="hobby-tag">${formatValue(h.hobby_name)}</span>`).join('')}
                </div></div>`
              : ''
          }
        </div>

      </div>

      <!-- ======== ADDITIONAL PHOTOS (FULL-PAGE) ======== -->
      ${additionalPhotosHTML}
    </body>
    </html>
  `;

    return mainHTML;
  };

  const getUniqueFilePath = async (basePath: string, fileName: string): Promise<string> => {
    const finalPath = `${basePath}/${fileName}`;
    // let counter = 1;

    // while (await RNFS.exists(finalPath)) {
    //   const nameWithoutExt = fileName.replace('.pdf', '');
    //   finalPath = `${basePath}/${nameWithoutExt}_${counter}.pdf`;
    //   counter++;
    // }

    return finalPath;
  };

  const generateAndDownloadPDF = async (): Promise<void> => {
    try {
      setIsGenerating(true);

      if (Platform.OS === 'android') {
        const hasPermission = await requestStoragePermission();
        if (!hasPermission) {
          Alert.alert(t('biodataPDF.biodataPDF'), t('biodataPDF.permissionDeniedMessage'));
          setIsGenerating(false);
          return;
        }
      }

      const htmlContent = generateHTMLContent();
      const baseFileName = `${userData.user_full_name.replace(/\s+/g, '-')}-Biodata.pdf`;

      const options: any = {
        html: htmlContent,
        fileName: baseFileName.replace('.pdf', ''),
        directory: Platform.OS === 'ios' ? 'Documents' : 'temp',
        base64: false,
      };

      const file: { filePath: string } = await generatePDF(options);
      let finalFilePath: string = file.filePath;
      let locationMessage: string = '';

      if (Platform.OS === 'ios') {
        const documentsDir = RNFS.DocumentDirectoryPath;
        finalFilePath = await getUniqueFilePath(documentsDir, baseFileName);

        if (file.filePath !== finalFilePath) {
          await RNFS.moveFile(file.filePath, finalFilePath);
        }

        locationMessage = `${t('biodataPDF.pdfSavedToFiles')} ${baseFileName}`;
      } else {
        const downloadDir = RNFS.DownloadDirectoryPath;
        await RNFS.mkdir(downloadDir);
        finalFilePath = await getUniqueFilePath(downloadDir, baseFileName);
        await RNFS.moveFile(file.filePath, finalFilePath);
        locationMessage = `${t('biodataPDF.pdfSavedToDownloads')}/${baseFileName}`;
      }

      setIsGenerating(false);

      Alert.alert(t('biodataPDF.pdfGeneratedSuccess'), locationMessage, [
        {
          text: t('biodataPDF.ok'),
          style: 'cancel',
        },
      ]);
    } catch (error) {
      setIsGenerating(false);
      Alert.alert(t('biodataPDF.errorSharingPDF'), t('biodataPDF.errorGeneratingPDFMessage'));
    }
  };

  return (
    <VStack>
      <TouchableOpacity
        style={[styles.generateButton, isGenerating && styles.generateButtonDisabled]}
        onPress={generateAndDownloadPDF}
        disabled={isGenerating}>
        <Text
          disabled={isGenerating}
          family="icon"
          color={isGenerating ? currentTheme.colors.text : currentTheme.colors.textWhite}
          text={'download'}
        />
        <Spacer width={8} />
        <Text
          disabled={isGenerating}
          color={isGenerating ? currentTheme.colors.text : currentTheme.colors.textWhite}
          textVariant="subtitle"
          text={isGenerating ? t('biodataPDF.generatingPDF') : t('biodataPDF.generateAndSavePDF')}
        />
      </TouchableOpacity>
    </VStack>
  );
};

export default BiodataPDFGenerator;
