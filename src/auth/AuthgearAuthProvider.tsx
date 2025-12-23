import { createContext, useEffect, ReactNode } from 'react';
import * as authgear from '@authgear/web';
import { AuthProvider } from 'react-admin';
import { localStorageStore } from '../stores/useLocalStorage';
const PUBLIC_AUTHGEAR_CLIENT_ID = import.meta.env.VITE_PUBLIC_AUTHGEAR_CLIENT_ID;
const PUBLIC_AUTHGEAR_END_POINT = import.meta.env.VITE_PUBLIC_AUTHGEAR_END_POINT;
const PUBLIC_AUTHGEAR_REDIRECT_URI = import.meta.env.VITE_PUBLIC_AUTHGEAR_REDIRECT_URI;
// Authgear config
// console.log(PUBLIC_AUTHGEAR_CLIENT_ID,PUBLIC_AUTHGEAR_END_POINT)

const authgearConfig: authgear.ConfigureOptions = {
  clientID: PUBLIC_AUTHGEAR_CLIENT_ID || '<您的 Authgear 客戶端 ID>',
  endpoint: PUBLIC_AUTHGEAR_END_POINT || 'https://<您的 Authgear 應用程式端點>.authgear.cloud',
  sessionType: 'refresh_token',
  isSSOEnabled: true,
};



export const container = new authgear.WebContainer({ name: 'default' });


export const AuthgearContext = createContext<AuthProvider | undefined>(undefined);




interface ExtendedAuthProvider extends AuthProvider {
  getAccessToken: () => Promise<string | undefined>;
  refreshTokenIfNeeded: () => Promise<void>;
}

export const getAuthProvider = (): ExtendedAuthProvider => {
  const authProvider: ExtendedAuthProvider = {
    login: async () => {
      console.log('【登录】redirectURI:', PUBLIC_AUTHGEAR_REDIRECT_URI);
      try {
        await ensureConfigured(); // 关键：等待配置
        console.log('【登录】调用 startAuthentication()');
        await container.startAuthentication({
          redirectURI: `${PUBLIC_AUTHGEAR_REDIRECT_URI}`,
          prompt: [authgear.PromptOption.Login],
          // page: 'login',
          uiLocales: ['zh-HK'],
        });
        console.log('【登录】SDK 跳转成功（理论上不应看到这行）');
        return Promise.resolve();
      } catch (error: unknown) {
        console.error('SDK 跳转失败，尝试手动:', error);
        if (error instanceof authgear.AuthgearError) {
          return Promise.reject(new Error(error.message));
        }
        return Promise.reject(new Error('未知錯誤'));
      }
    },
    logout: async () => {
      try {
        localStorageStore.getState().setToken('');
        await container.logout({ redirectURI: `${window.location.origin}/login` });
        return Promise.resolve();
      } catch (error: unknown) {
        if (error instanceof authgear.AuthgearError) {
          return Promise.reject(new Error(error.message));
        }
        return Promise.reject(new Error('登出失敗'));
      }
    },
    checkAuth: async () => {
      try {
        if (container.sessionState === authgear.SessionState.Authenticated) {
          await container.refreshAccessTokenIfNeeded();
          return Promise.resolve();
        }
        return Promise.reject(new Error('用戶未登入'));
      } catch (error: unknown) {
        if (error instanceof authgear.AuthgearError) {
          return Promise.reject(new Error(error.message));
        }
        return Promise.reject(new Error('檢查身份驗證失敗'));
      }
    },
    checkError: async () => Promise.resolve(),
    getPermissions: async () => {
      try {
        const userInfo = await container.fetchUserInfo();
        console.log('getPermissions', userInfo);
        return Promise.resolve(userInfo.roles || []);
      } catch (error: unknown) {
        if (error instanceof authgear.AuthgearError) {
          return Promise.reject(new Error(error.message));
        }
        return Promise.reject(new Error('獲取權限失敗'));
      }
    },
    getIdentity: async () => {
      try {
        const userInfo = await container.fetchUserInfo();
        return Promise.resolve({
          id: userInfo.sub,
          fullName: userInfo.name || userInfo.email || userInfo.sub,
          email: userInfo.email,
        });
      } catch (error: unknown) {
        if (error instanceof authgear.AuthgearError) {
          return Promise.reject(new Error(error.message));
        }
        return Promise.reject(new Error('獲取用戶信息失敗'));
      }
    },
    register: async () => {
      try {
        await container.startAuthentication({
          redirectURI: `${PUBLIC_AUTHGEAR_REDIRECT_URI}`,
          page: 'signup',
          uiLocales: ['zh-HK'],
        });
        return Promise.resolve();
      } catch (error: unknown) {
        if (error instanceof authgear.AuthgearError) {
          return Promise.reject(new Error(error.message));
        }
        return Promise.reject(new Error('註冊失敗'));
      }
    },
    getAccessToken: async () => {
      try {
        if (container.sessionState !== authgear.SessionState.Authenticated) {
          return Promise.resolve(undefined);
        }
        await container.refreshAccessTokenIfNeeded();
        const token = container.accessToken;
        return Promise.resolve(token);
      } catch (error: unknown) {
        if (error instanceof authgear.AuthgearError) {
          return Promise.reject(new Error(error.message));
        }
        return Promise.reject(new Error('獲取 access token 失敗'));
      }
    },
    refreshTokenIfNeeded: async () => {
      try {
        if (container.sessionState !== authgear.SessionState.Authenticated) {
          return Promise.reject(new Error('用戶未登入，無法刷新 token'));
        }
        await container.refreshAccessTokenIfNeeded();
        return Promise.resolve();
      } catch (error: unknown) {
        if (error instanceof authgear.AuthgearError) {
          return Promise.reject(new Error(error.message));
        }
        return Promise.reject(new Error('刷新 token 失敗'));
      }
    },
  };
  return authProvider;
};



export const AuthgearProvider = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    container.configure(authgearConfig)
  }, []);

  
  return (
    <AuthgearContext.Provider value={getAuthProvider()}>
      {children}
    </AuthgearContext.Provider>
  );
};




let isConfigured = false;
let configurePromise: Promise<void> | null = null;

export const ensureConfigured = (): Promise<void> => {
  if (isConfigured) return Promise.resolve();
  if (configurePromise) return configurePromise;

  configurePromise = container.configure(authgearConfig).then(() => {
    isConfigured = true;
    console.log('Authgear 配置成功！');
  }).catch(err => {
    configurePromise = null;
    throw err;
  });

  return configurePromise;
};