// 定义原始记录的接口
interface RecordByUser {
  authgearID: string;
  numberOfPostSubType: number;
  numberOfAIFeedBackSubType?: number;
  [key: string]: any; // 保留原始记录中的其他字段（包括 null）
}

// 用户累计统计
interface UserTotalByUser {
  posts: number;
  feedbacks: number;
}

// 用户汇总输出格式
interface SummaryByUser {
  numberOfPostUser: number;
  numberOfAIFeedBackUser: number;
}

// 主处理函数
export function processByUserRecords(resultList: RecordByUser[]): (RecordByUser | SummaryByUser)[] {
  const output: (RecordByUser | SummaryByUser)[] = [];
  const userTotals = new Map<string, UserTotalByUser>(); // 替代 Python 的 defaultdict
  let currentUser: string | null = null;

  for (const rec of resultList) {
    const uid = rec.authgearID;

    // 当用户切换时，插入上一个用户的汇总
    if (currentUser !== null && currentUser !== uid) {
      const prevTotals = userTotals.get(currentUser)!;
      output.push({
        numberOfPostUser: prevTotals.posts,
        numberOfAIFeedBackUser: prevTotals.feedbacks,
      });

      // 为新用户初始化累计
      userTotals.set(uid, { posts: 0, feedbacks: 0 });
    }

    // 复制原始记录（保留所有字段，包括 null）
    output.push({ ...rec });

    // 如果是第一次遇到这个用户，先初始化
    if (!userTotals.has(uid)) {
      userTotals.set(uid, { posts: 0, feedbacks: 0 });
    }

    // 累计当前用户的 posts 和 feedbacks
    const totals = userTotals.get(uid)!;
    totals.posts += rec.numberOfPostSubType;
    
    totals.feedbacks += rec.numberOfAIFeedBackSubType || 0; 
    
    

    // 更新当前用户
    currentUser = uid;
  }

  // 处理最后一个用户的汇总
  if (currentUser !== null) {
    const lastTotals = userTotals.get(currentUser)!;
    output.push({
      numberOfPostUser: lastTotals.posts,
      numberOfAIFeedBackUser: lastTotals.feedbacks,
    });
  }

  return output;
}









// 定义原始记录的接口
interface RecordByPost {
  authgearID: string;
  numberOfRecipients: number;
  [key: string]: any; // 保留原始记录中的其他字段（包括 null）
}

// 用户累计统计
interface UserTotalByPost {
  reciptients: number;
}

// 用户汇总输出格式
interface SummaryByPost {
  numberOfRecipientsUser: number;
}

// 主处理函数
export function processByPostRecords(resultList: RecordByPost[]): (RecordByPost | SummaryByPost)[] {
  const output: (RecordByPost | SummaryByPost)[] = [];
  const userTotals = new Map<string, UserTotalByPost>(); // 替代 Python 的 defaultdict
  let currentUser: string | null = null;

  for (const rec of resultList) {
    const uid = rec.authgearID;

    // 当用户切换时，插入上一个用户的汇总
    if (currentUser !== null && currentUser !== uid) {
      const prevTotals = userTotals.get(currentUser)!;
      output.push({
        numberOfRecipientsUser: prevTotals.reciptients,
      });

      // 为新用户初始化累计
      userTotals.set(uid, { reciptients: 0 });
    }

    // 复制原始记录（保留所有字段，包括 null）
    output.push({ ...rec });

    // 如果是第一次遇到这个用户，先初始化
    if (!userTotals.has(uid)) {
      userTotals.set(uid, { reciptients: 0});
    }

    // 累计当前用户的 posts 和 feedbacks
    const totals = userTotals.get(uid)!;
    totals.reciptients += rec.numberOfRecipients;
    

    // 更新当前用户
    currentUser = uid;
  }

  // 处理最后一个用户的汇总
  if (currentUser !== null) {
    const lastTotals = userTotals.get(currentUser)!;
    output.push({
      numberOfRecipientsUser: lastTotals.reciptients,
    });
  }

  return output;
}

export function mergeDuplicateAuthgearID(arr: (RecordByUser | SummaryByUser)[]): (RecordByUser | SummaryByUser)[] {
  const result: (RecordByUser | SummaryByUser)[] = [];
  let prevID: string | undefined = undefined;

  for (const item of arr) {
    
    if ('authgearID' in item && item.authgearID !== undefined) {
      if (item.authgearID === prevID) {
        
        result.push({ ...item, authgearID: '-' });
      } else {
        
        result.push(item);
        prevID = item.authgearID;
      }
    } else {
      
      result.push(item);
      
      prevID = undefined;
    }
  }

  return result;
}

export function mergeDuplicateLifePlanningType(arr: (RecordByUser | SummaryByUser)[]): (RecordByUser | SummaryByUser)[] {
  const result: (RecordByUser | SummaryByUser)[] = [];
  let prevLifePlanningType: string | undefined = undefined;

  for (const item of arr) {
    
    if ('lifePlanningType' in item && item.lifePlanningType !== undefined) {
      if (item.lifePlanningType === prevLifePlanningType) {
        
        result.push({ ...item, lifePlanningType: '-' });
      } else {
        
        result.push(item);
        prevLifePlanningType = item.lifePlanningType;
      }
    } else {
      
      result.push(item);
      
      prevLifePlanningType = undefined;
    }
  }

  return result;
}