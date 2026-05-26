import { Method } from 'axios';
import qs from 'qs';
import { Linking } from 'react-native';

import { resetOneTime } from '$api//axios.ts';

import { navigationRef } from '../../../App.tsx';
import { screenConstant } from '../../navigation/utils.ts';
import { clearAllExcept, onAlert } from '../app-helper';

export const AuthenticateToken = () => {
  onAlert('UNAUTHORIZED LOGIN', 'Please Login again to continue', [
    {
      text: 'OK',
      onPress: async () => {
        await clearAllExcept();
        navigationRef.reset({
          index: 0,
          routes: [{ name: screenConstant.Login }],
        });
        resetOneTime();
      },
    },
  ]);
};

export const handleError = (status: number, cURL: string) => {
  onAlert(
    'UNEXPECTED ERROR OCCURRED',
    `An error of ${status} occurred. Something went wrong. Please report the problem to our team or restart the app.`,
    [
      {
        text: 'Report',
        onPress: async () => {
          await exceptionHandler(cURL);
        },
      },
      { text: 'Close', onPress: () => {} },
    ],
  );
};

export const createCurlCommand = (
  method: Method = 'GET',
  url: string,
  headers: Record<string, string | number | boolean | undefined> = {},
  body?: unknown,
): string => {
  let curlCommand = `curl --location '${url}' \\\n`;

  Object.entries(headers).forEach(([key, value]) => {
    if (value !== undefined) {
      curlCommand += `--header '${key}: ${value}' \\\n`;
    }
  });

  curlCommand += `--request ${method.toUpperCase()} \\\n`;

  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method.toUpperCase()) && body !== undefined) {
    curlCommand += `--data '${JSON.stringify(body)}' \\\n`;
  }

  return curlCommand.trim();
};

interface ExceptionHandlerOptions {
  cc?: string | string[];
  bcc?: string | string[];
}

export const exceptionHandler = async (cURL: string, options: ExceptionHandlerOptions = {}) => {
  const { cc, bcc } = options;
  const to = 'apps.srkay@gmail.com';
  const subject = 'The Glance bug report';

  let url = `mailto:${to}`;

  const query = qs.stringify({
    subject,
    body: cURL,
    cc,
    bcc,
  });

  if (query.length) {
    url += `?${query}`;
  }

  const canOpen = await Linking.canOpenURL(url);

  if (!canOpen) {
    throw new Error('Provided URL cannot be handled');
  }

  await Linking.openURL(url);
};
