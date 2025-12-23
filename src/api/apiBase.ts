import { localStorageStore } from '../stores/useLocalStorage';
const apiUrl = import.meta.env.VITE_API_URL;
const authAppCode = import.meta.env.VITE_API_AUTHORIZATION_APP_CODE || "";
export interface ApiSuccessResponseModel<T = unknown> {
  status: string;
  statusCode: number;
  data: T;
  requestId: string;
}

export const createRequestHeaders = (body: FormData | object | null = null, isAdminAuthAPI = false): Headers => {
  const headers = new Headers();

  if (!isAdminAuthAPI) {
    const token = localStorageStore.getState().getToken();
    // console.log('apiHeaderToken=====>:',token)
    if (!token) {
      throw new Error('無效的 token');
    }
    headers.set('X-JWT-Token', `Bearer ${token}`);
  }



  // 根据请求体类型设置 Content-Type
  if (body instanceof FormData) {
    headers.set('Content-Type', 'multipart/form-data');
  } else {
    headers.set('Content-Type', 'application/json');
  }
  headers.set('Authorization', `APPCODE ${authAppCode}`);

  

  return headers;
};

export const makeGet = async <T>(
  path: string,
): Promise<ApiSuccessResponseModel<T>> => {
  try {

    const headers = createRequestHeaders();

    const options: RequestInit = {
      method: 'GET',
      headers,
    };
    console.log('makeGet===>',apiUrl,path)
    const response = await fetch(apiUrl + path, options);
    const res = await response.json();
    return res;
  } catch (error) {
    console.error('API 请求失败:', error);
    throw error;
  }
};

export const makeDel = async <T>(

  path: string,

): Promise<ApiSuccessResponseModel<T>> => {
  try {

    const headers = createRequestHeaders();

    const options: RequestInit = {
      method: 'DELETE',
      headers,

    };

    const response = await fetch(apiUrl + path, options);
    const res = await response.json();
    return res;
  } catch (error) {
    console.error('API 请求失败:', error);
    throw error;
  }
};

export const makePost = async <T>(
  path: string,
  body: FormData | object | null = null
): Promise<ApiSuccessResponseModel<T>> => {
  try {

    const headers = createRequestHeaders(body);

    const options: RequestInit = {
      method: 'POST',
      headers,
      body: body instanceof FormData ? body : body ? JSON.stringify(body) : null
    };

    const response = await fetch(apiUrl + path, options);
    const res = await response.json();
    return res;
  } catch (error) {
    console.error('API 请求失败:', error);
    throw error;
  }
};


export const makePut = async <T>(
  path: string,
  body: FormData | object | null = null
): Promise<ApiSuccessResponseModel<T>> => {
  try {

    const headers = createRequestHeaders(body);

    const options: RequestInit = {
      method: 'POST',
      headers,
      body: body instanceof FormData ? body : body ? JSON.stringify(body) : null
    };

    const response = await fetch(apiUrl + path, options);
    const res = await response.json();
    return res;
  } catch (error) {
    console.error('API 请求失败:', error);
    throw error;
  }
};






