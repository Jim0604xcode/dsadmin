import { List, Datagrid,TextField, useListContext } from 'react-admin';
import type { ListProps } from 'react-admin';
import CustomPagination from '../components/CustomPagination';
import UserMessageToYouFilters from '../components/UserMessageToYouFilters';
import { useEffect } from 'react';
import { userMessageToYouRecord } from '../dataProvider';
const rowStyle = (record: userMessageToYouRecord) => {
  const isSummaryRow =
    record.numberOfPostUser != null;

  return {
    backgroundColor: isSummaryRow ? '#fff8b3' : 'inherit', // light yellow
  };
};
const UserMessafeToYouListActions = () => {
  const { showFilter } = useListContext();
    useEffect(()=>{
        showFilter('usermessagetoyou','')
    },[])
  return (
    <></>
  );
};
const UserMessageToYouList = (props: ListProps) => {
    
    return (
        <>
        <List {...props} 
        sort={{ field: 'authgearID', order: 'ASC' }}   // 預設排序：authgearID 升冪
        perPage={10} // 每頁 10 筆
        pagination={<CustomPagination />}                                  
        filters={<UserMessageToYouFilters />}   
        // actions={false}
        actions={<UserMessafeToYouListActions />}
        >
            <Datagrid bulkActionButtons={false} rowSx={rowStyle}>
                                              <TextField source="authgearID" label="Authgear ID" />
                                              <TextField source="postSubType" label="Post Sub Type" />
                                              <TextField source="numberOfPostSubType" label="Number Of Post Sub Type" />
                                              <TextField source="numberOfPostUser" label="Total of Post" emptyText='-' sortable={false} />
                                              {/* <TextField source="numberOfAIFeedBackSubType" label="Number Of AI FeedBack For Sub Type" />
                                              <TextField source="numberOfAIFeedBackUser" label="Total of AI FeedBack" emptyText='-' sortable={false} /> */}
                                              
          </Datagrid>
        </List>
        </>
    )
}

export default UserMessageToYouList