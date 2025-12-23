import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import authgear from "@authgear/web";
import { localStorageStore } from "../stores/useLocalStorage";
import { getAuthProvider } from "./AuthgearAuthProvider";

export const AuthCallback = () => {
  const usedToken = useRef(false);
  const navigate = useNavigate();
  const authProvider = getAuthProvider();
  useEffect(() => {
    if (usedToken.current) return;
    usedToken.current = true;

    async function updateToken() {
      try {
        
        await authgear.finishAuthentication();
        console.log("Auth callback 完成");

        const accessToken = await authProvider.getAccessToken()
        if (!accessToken) {
          throw new Error("刷新後仍無 access token");
        }

        console.log("access token:", accessToken);
        localStorageStore.getState().setToken(accessToken);

        // 4. 導航到管理頁
        navigate("/admin/get_push_users_table");
      } catch (err) {
        console.error("AuthCallback 錯誤:", err);
        navigate("/login");
      }
    }

    updateToken();
  }, [navigate]);

  return <div>正在處理身份驗證...</div>;
};