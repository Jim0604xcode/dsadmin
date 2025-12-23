import { useEffect } from 'react';
import { useNotify } from 'react-admin';
import { getAuthProvider } from '../auth/AuthgearAuthProvider';
// import authgear, { PromptOption } from '@authgear/web';
const LoginPage = () => {
  const authProvider = getAuthProvider();
  const notify = useNotify();
  const handleLogin = async () => {
    try {
      // const res = await authgear.startAuthentication({
      //   redirectURI: import.meta.env.VITE_PUBLIC_AUTHGEAR_REDIRECT_URI,
      //   prompt: PromptOption.Login,
      // });
      const res = await authProvider.login({})
      console.log('Login started:', res);
    } catch (error: any) {
      notify(error.message || '登入失敗', { type: 'error' });
    }
  };
  useEffect(()=>{
    handleLogin()
  },)
  return (
    <>
    
    </>
  );
};

export default LoginPage;