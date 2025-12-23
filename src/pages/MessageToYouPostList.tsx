import { List, Datagrid,TextField, useListContext } from 'react-admin';
import type { ListProps } from 'react-admin';
import MessageToYouFilters from '../components/MessageToYouFilters';
import CustomPagination from '../components/CustomPagination';
import { useEffect } from 'react';
import { MessageToYouRecord } from '../dataProvider';
const rowStyle = (record: MessageToYouRecord) => {
  const isSummaryRow =
    record.numberOfRecipientsUser != null;

  return {
    backgroundColor: isSummaryRow ? '#fff8b3' : 'inherit', // light yellow
  };
};
const MessageToYouListActions = () => {
  const { showFilter } = useListContext();
    useEffect(()=>{
        showFilter('messagetoyou','')        
    },[])
    return (
    <></>
  );
}    
const MessageToYouPostList = (props: ListProps) => {
    
    return (
        <>
        <List {...props} 
        sort={{ field: 'createdAt', order: 'ASC' }}   // 預設排序：createdAt 升冪
        perPage={10}    // 每頁 10 筆
        pagination={<CustomPagination />}                                  
        filters={<MessageToYouFilters />}   
        actions={<MessageToYouListActions />}
        // actions={
        //     <TopToolbar>
        //       <ExportButton />
        //     </TopToolbar>
        //     }
        >
            
            <Datagrid bulkActionButtons={false} rowSx={rowStyle}>
                      <TextField source="authgearID" label="Authgear ID" />
                      <TextField source="createdAt" label="Create At" />
                      <TextField source="postSubType" label="Post Type" />
                      <TextField source="numberOfRecipients" label="Num Of Viewable Users" />
                      <TextField source="numberOfRecipientsUser" label="Num Of Viewable Users For User" emptyText='-' sortable={false} />
            </Datagrid>
        </List>
        </>
    )
}

export default MessageToYouPostList