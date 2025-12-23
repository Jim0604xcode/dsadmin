
import simpleRestProvider from 'ra-data-simple-rest';
import type { DataProvider, GetListParams, GetListResult, GetOneParams, GetOneResult, RaRecord } from 'react-admin';
import { makeGet, makePost } from './api/apiBase';
import {parseToISO,parseToISOWithoutTime} from './utils/moment'
import { processByUserRecords,processByPostRecords, mergeDuplicateAuthgearID, mergeDuplicateLifePlanningType } from './utils/enhanceRecords';
export interface PushNotiRecord {
  id:number
  user_id:string
  authgear_id:string
  token:string
  rowIndex?:number
}
export interface ApprovalUserRecord {
  id:number
  approval_status:string
  user_id:string
  authgear_id:string
  phone_number:string
  rowIndex?:number
}

export interface LifeMomentRecord {
  id:number;
  authgearID:string;
  postMasterID:number;
  postID:number;
  postUserPermissionID:number;
    
  createdAt:string
  eventStartDate:string
  postSubType:string; // post_type_code
  numberOfRecipients:number;

  numberOfRecipientsUser:number; // calc by FN
} 
export interface LifeTrajRecord{
    id:number  
    authgearID:string;
    postMasterID:number;
    postID:number;
    postUserPermissionID:number;

    createdAt:string
    eventStartDate:string
    postSubType:string; // post_type_code
    numberOfRecipients:number;

    numberOfRecipientsUser:number; // calc by FN
}
export interface MessageToYouRecord{
    id:number
    authgearID:string;
    postMasterID:number;
    postID:number;
    postUserPermissionID:number;

    createdAt:string
    postSubType:string; // post_type_code
    numberOfRecipients:number;

    numberOfRecipientsUser:number; // calc by FN
}

export interface userLifeMomentRecord {
  id:number;
  authgearID:string;
  postSubType:string; // post_type_code
  numberOfPostSubType:number;
  numberOfAIFeedBackSubType:number;
  
  numberOfPostUser:number; // calc by FN
  numberOfAIFeedBackUser:number; // calc by FN
  
}

export interface userLifeTrajRecord {
  id:number;
  authgearID:string;
  postSubType:string; // post_type_code
  numberOfPostSubType:number;
  
  numberOfPostUser:number; // calc by FN
  
}

export interface userMessageToYouRecord {
  id:number;
  authgearID:string;
  postSubType:string; // post_type_code
  numberOfPostSubType:number;
  
  numberOfPostUser:number; // calc by FN
  
}

export interface byUserTotalSummaryRecord {
  id:number;
  lifeMomentPostCount:number;
  lifeTrajectoryPostCount:number;
  messageToYouPostCount:number;
  totalPosts:number;
  totalAIFeedback:number;
  rowIndex?:number
}

export interface PreDeathPlanRecord {
  id:number;
  authgearID:string;
  lifePlanningType:string;
  lifePlanningSubType:string;
  didArrange:boolean;
  latestUpdateAt:string;
}

export interface LifeSummaryRecord {
  id:number;
  authgearID:string;
  lifeSummaryType:string;
  NumberOfDid:number;
  latestUpdateAt:string;
}
export interface StorageUsageRecord {
  id:number;
  authgearID:string;
  textGigaBytes:number;
  imageGigaBytes:number;
  totalGigaBytes:number
}

interface Results{
  results:PushNotiRecord[]|ApprovalUserRecord[]|LifeMomentRecord[]|LifeTrajRecord[]|MessageToYouRecord[];
}
interface Response {
        statusCode: number;
        data: Results;
        [key: string]: any;
        
      }
const dataProvider: DataProvider = {
  ...simpleRestProvider(''),
  
  getList: async (resource: string, params: GetListParams): Promise<GetListResult> => {
    // console.log('getList resource ===>',resource)
    // console.log('getList params ===>',params)
    let enhancedData = []
    if(resource === 'admin/get_push_users_table' || resource === 'admin/get_approval_user_table' || resource === 'admin/post_and_ai_total_summary_table'){
      const res = await makeGet<Response>(`/${resource}`);
      
      enhancedData = res.data.results.map((item: PushNotiRecord|ApprovalUserRecord|byUserTotalSummaryRecord, index: number) => ({
      ...item,
      rowIndex: index + 1,
      }));
      return {
        data: enhancedData,
        total: res.data.total,
      };
    }else{
      
      // if (JSON.stringify(params.filter)==='{}' || params.filter.lifemoment === "" || params.filter.lifetraj === "" || params.filter.messagetoyou === "" || params.filter.userlifemoment === "" || params.filter.userlifetraj === "" || params.filter.usermessagetoyou === "") {  
      //   return { data: [], total: 1 };
      // }
      const res = await makePost<Response>(`/${resource}`,params);
      enhancedData = res.data.results
      
      
      if(resource === 'admin/life_moment_table' || resource === 'admin/life_traj_table'){
        enhancedData = enhancedData.map((item:LifeMomentRecord|LifeTrajRecord)=>Object.assign(item,{"createdAt":parseToISO(item.createdAt),"eventStartDate":parseToISOWithoutTime(item.eventStartDate)}))
        enhancedData = enhancedData.map((item:LifeMomentRecord|LifeTrajRecord)=>item.postSubType === null ? Object.assign(item,{"postSubType":"Custom"}) : item)
        enhancedData = res.data.results.map((item: LifeMomentRecord|LifeTrajRecord, index: number) => ({
        ...item,
        id:index + 1,
        }));
        enhancedData = processByPostRecords(enhancedData)
        return {
        data: enhancedData,
        total: res.data.total,
        meta:res.data.meta
      };
      }else if(resource === 'admin/message_to_you_table'){
        enhancedData = enhancedData.map((item:MessageToYouRecord)=>Object.assign(item,{"createdAt":parseToISO(item.createdAt)}))
        enhancedData = res.data.results.map((item: MessageToYouRecord, index: number) => ({
        ...item,
        id:index + 1,
        }));
        enhancedData = processByPostRecords(enhancedData)
        return {
        data: enhancedData,
        total: res.data.total,
        meta:res.data.meta
        };
      }else if(resource === 'admin/user_life_moment_table' || resource === 'admin/user_life_traj_table' || resource === 'admin/user_message_to_you_table'){
        enhancedData = enhancedData.map((item:userLifeMomentRecord|userLifeTrajRecord|userMessageToYouRecord)=>item.postSubType === null ? Object.assign(item,{"postSubType":"Custom"}) : item)
        enhancedData = res.data.results.map((item: userLifeMomentRecord|userLifeTrajRecord|userMessageToYouRecord, index: number) => ({
        ...item,
        id:index + 1,
        }));
        enhancedData = processByUserRecords(enhancedData) 
        
        enhancedData = mergeDuplicateAuthgearID(enhancedData);
        
        return {
        data: enhancedData,
        total: res.data.total,
        meta:res.data.meta
        };
      }else if(resource === 'admin/user_pre_death_plan_table'){
        enhancedData = enhancedData.map((item:PreDeathPlanRecord)=>item.didArrange ? Object.assign(item,{"didArrange":"Y"}) : Object.assign(item,{"didArrange":"N"}))
        enhancedData = res.data.results.map((item: PreDeathPlanRecord, index: number) => ({
        ...item,
        id:index + 1,
        }));
        enhancedData = enhancedData.map((item:PreDeathPlanRecord)=>item.latestUpdateAt !== "-" ? Object.assign(item,{"latestUpdateAt":parseToISO(item.latestUpdateAt)}): item)
        enhancedData = mergeDuplicateAuthgearID(enhancedData);
        enhancedData = mergeDuplicateLifePlanningType(enhancedData);
        
        return {
        data: enhancedData,
        total: res.data.total,
        meta:res.data.meta
        };
      }else if(resource === 'admin/user_life_overview_chart_table'){
        enhancedData = res.data.results.map((item: LifeSummaryRecord, index: number) => ({
        ...item,
        id:index + 1,
        }));
        enhancedData = enhancedData.map((item:LifeSummaryRecord)=>item.latestUpdateAt !== "-" ? Object.assign(item,{"latestUpdateAt":parseToISO(item.latestUpdateAt)}): item)
        enhancedData = mergeDuplicateAuthgearID(enhancedData);
        return {
        data: enhancedData,
        total: res.data.total,
        meta:res.data.meta
        };
      }else{
        enhancedData = res.data.results.map((item: StorageUsageRecord, index: number) => ({
        ...item,
        id:index + 1,
        }));
        return {
        data: enhancedData,
        total: res.data.total,
        meta:res.data.meta
        };
      }
      
    }
    
  },
  getOne: async <RecordType extends RaRecord = any>(
    resource: string,
    params: GetOneParams<RecordType>
  ): Promise<GetOneResult<RecordType>> => {
    const res = await makeGet<Response>(`/${resource}/${params.id}`);
    console.log('getOne',res.data)
    return { data: res.data[0] };
  },
  // other methods can remain as in simpleRestProvider or be implemented as needed
};




export default dataProvider;