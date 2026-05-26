import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestHeaders,
  InternalAxiosRequestConfig,
  Method,
} from 'axios';
import Config from 'react-native-config';

import { AuthenticateToken, createCurlCommand, handleError } from '$api//utils.ts';

import { getItem, setItem, storageKey } from '../app-helper';

import { deviceDetailProp } from './auth/models';

let openOneTime = true;

const instance: AxiosInstance = axios.create({
  baseURL: Config.API_URL,
  timeout: 10000,
});

/**
 * Retrieves dynamic headers.
 */
export const getHeaders = async ({ multipart = false }: { multipart?: boolean }) => {
  const token: string | undefined = await getItem(storageKey.loginToken);
  const deviceDetails: deviceDetailProp | undefined = await getItem(storageKey.deviceDetails);

  const headers: Record<string, string> = {
    'Content-Type': multipart ? 'multipart/form-data' : 'application/json',
    device_unique_id: (deviceDetails && deviceDetails.device_unique_id) || '',
  };

  if (token) {
    headers.token = token;
  }

  return headers;
};

/**
 * Request interceptor for dynamic headers and cURL logging.
 */
instance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const isMultipart = config.data instanceof FormData;
    const headers = await getHeaders({ multipart: isMultipart });

    config.headers = {
      ...(config.headers || {}),
      ...headers,
    } as AxiosRequestHeaders;

    const method = (config.method?.toUpperCase() as Method) || 'GET';
    const url = `${config.baseURL}${config.url}`;

    const curlCommand = createCurlCommand(method, url, config.headers, config.data);

    console.log(`Generated cURL Command ${method}:\n`, curlCommand);
    return config;
  },

  (error: AxiosError) => Promise.reject(error),
);

instance.interceptors.response.use(
  response => {
    if (response.headers.token !== undefined) {
      setItem(storageKey.loginToken, response.headers.token);
    }

    return response.data;
  },

  error => {
    const status = error.response?.status;
    const code = error.response?.data?.code;
    const url = `${error.config.baseURL}${error.config.url}`;
    const headers = error.config.headers || {};
    const method = error.config.method?.toUpperCase() || 'UNKNOWN';

    if (status === 500 || status === 502) {
      const requestData =
        typeof error.config.data === 'string' && error.config.data.trim().startsWith('{')
          ? JSON.parse(error.config.data)
          : error.config.data;

      // Generate cURL command for handle error
      handleError(status, createCurlCommand(method, url, headers, requestData));
    } else if (status === 401 && code === 'PV_DASHBORD_MS_UNAUTHORIZED_401') {
      console.warn('Unauthorized access. Redirecting...');

      if (openOneTime) {
        AuthenticateToken();
        openOneTime = false;
      }

      return new Promise(() => {}); // This will keep the promise in a "pending" state forever.
    }

    return Promise.reject(error.response);
  },
);

const resetOneTime = () => {
  openOneTime = true;
};
export { instance, resetOneTime };
