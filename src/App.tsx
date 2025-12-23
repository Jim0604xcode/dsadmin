import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Admin, CustomRoutes, Layout, Resource, useNotify } from 'react-admin';
import {AuthgearProvider, getAuthProvider} from './auth/AuthgearAuthProvider';
import { AuthCallback } from './auth/AuthCallback';
import LoginPage  from './pages/Login';
import PushUsersList from './pages/PushUsersList';
import dataProvider from './dataProvider';
import ApprovalUsersList from './pages/ApprovalUsersList';
import ApprovalUserDetails from './pages/ApprovalUserDetails';
import { useEffect, useState } from 'react';
import { localStorageStore } from './stores/useLocalStorage';
import LifeMomentPostList from './pages/LifeMomentPostList';
import LifeTrajPostList from './pages/LifeTrajPostList';
import MessageToYouPostList from './pages/MessageToYouPostList';
import AdminMenu from './components/AdminMenu';
import UserLifeMomentList from './pages/UserLifeMomentList';
import UserLifeTrajList from './pages/UserLifeTrajList';
import UserMessageToYouList from './pages/UserMessageToYouList';
import ByUserTotalSummaryList from './pages/ByUserTotalSummaryList';
import UserPreDeathPlanList from './pages/UserPreDeathPlanList';
import UserLifeSummaryList from './pages/UserLifeSummaryList';
// import UserStorageUsageList from './pages/UserStorageUsageList';
// import {getStorageUsage} from './api/oss/ossService'
interface ProtectedRouteProps {
  children: JSX.Element;
}
export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const authProvider = getAuthProvider();
  const location = useLocation();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const notify = useNotify();
  // const handleGetStorageUsage = useCallback(async(prefix:string)=>{
  //   const data = await getStorageUsage(prefix);
  //   console.log('GetStorage====>',data)
  // },[])
  useEffect(() => {
    // handleGetStorageUsage('24af87f7-8639-422c-9d94-51c30a393d9a/')
    const checkRole = async () => {
      try {
        if (!authProvider) {
        notify('認證服務不可用', { type: 'error' });
        return;
        }
        const token = localStorageStore.getState().getToken();
        // console.log('checkrole====>',token)
        if(token){
          setIsAdmin(true);  
        }else{
          setIsAdmin(false);  
        }
      } catch (error) {
        setIsAdmin(false);
      }
    };
    checkRole();
  }, [authProvider]);

  if (isAdmin === null) {
    return <div>Loading...</div>; // 顯示加載狀態
  }

  return isAdmin ? (
    children
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
  );
};
export const App = () => (
  <AuthgearProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/auth-callback" element={<AuthCallback />} />
        
        <Route
          path="/*"
          element={
            <ProtectedRoute>
            <Admin 
            layout={(props) => <Layout {...props} menu={AdminMenu} />}
            // authProvider={getAuthProvider()}
            dataProvider={dataProvider}
            requireAuth
            >
              <Resource name="admin/get_push_users_table" list={PushUsersList} 
              options={{ label: '推送用戶表' }}
              />
              <Resource name="admin/get_approval_user_table"
              list={ApprovalUsersList}
              options={{ label: '審批用戶表' }}
              />
              
              <Resource name="admin/life_moment_table" list={LifeMomentPostList} 
              options={{ label: '生活點滴表' }}
              />
              <Resource name="admin/life_traj_table" list={LifeTrajPostList} 
              options={{ label: '人生軌跡表' }}
              />
              <Resource name="admin/message_to_you_table" list={MessageToYouPostList} 
              options={{ label: '有話同佢講表' }}
              />
              <Resource name="admin/user_life_moment_table" list={UserLifeMomentList} 
              options={{ label: '用戶生活點滴表' }}
              />
              <Resource name="admin/user_life_traj_table" list={UserLifeTrajList} 
              options={{ label: '用戶人生軌跡表' }}
              />
              <Resource name="admin/user_message_to_you_table" list={UserMessageToYouList} 
              options={{ label: '用戶有話同佢講表' }}
              />

              <Resource name="admin/post_and_ai_total_summary_table" list={ByUserTotalSummaryList} 
              options={{ label: '匯總' }}
              />

              <Resource name="admin/user_pre_death_plan_table" list={UserPreDeathPlanList} 
              options={{ label: '用戶生前規劃表' }}
              />

              <Resource name="admin/user_life_overview_chart_table" list={UserLifeSummaryList} 
              options={{ label: '用戶人生總結表' }}
              />

              {/* <Resource name="admin/user_storage_usage_table" list={UserStorageUsageList} 
              options={{ label: '用戶儲存使用表' }}
              /> */}

              <CustomRoutes noLayout>
              <Route path="/admin/get_approval_user_details/:id"
              element={               
                <ApprovalUserDetails />
              }
              />
              </CustomRoutes>
            </Admin>
            </ProtectedRoute>
          }  
            
        />
      </Routes>
    </BrowserRouter>
  </AuthgearProvider>
);
