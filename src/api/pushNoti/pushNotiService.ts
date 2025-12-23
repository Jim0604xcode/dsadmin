import { ReqParam } from "./pushNotiType";
import {makePost} from '../apiBase';

export const handleSendALLPushNotification = async(reqBody:ReqParam) => {
    try {
          
          const res = await makePost(`/admin/send_push_notification_all_device`, reqBody);
          if (res.statusCode === 200) {
            alert('推送通知已成功發送！');
          } else {
            alert('推送通知發送失敗，請檢查後端！');
          }
        } catch (error) {
          alert('發送推送通知時出錯！');
        }
}

export const handleSendSpecificPushNotification = async(reqBody:ReqParam,row_id_list:number[]) => {
    try {
          
          const res = await makePost(`/admin/send_push_notification_specific_device`,Object.assign(reqBody,{row_id_list:row_id_list}));
          if (res.statusCode === 200) {
            alert('推送通知已成功發送！');
          } else {
            alert('推送通知發送失敗，請檢查後端！');
          }
        } catch (error) {
          alert('發送推送通知時出錯！');
        }
}