import { ReqParam } from "./approvalUserType";
import {makePost} from '../apiBase';
export const handleApprovalUser = async (id:number,reqBody: ReqParam) => {
    try {
        const res = await makePost(`/admin/edit_pass_away_meta_by_admin/${id}`, reqBody);
        if (res.statusCode === 200) {
            alert('Approval completed！');
        } else {
            alert('Approval fail 請檢查後端！');
        }
    } catch (error) {
        console.error('錯誤：', error);
        alert('發送推送通知時出錯！');
    }
}