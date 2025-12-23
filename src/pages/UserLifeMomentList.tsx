import { List, Datagrid,TextField, useListContext } from 'react-admin';
import type { ListProps } from 'react-admin';
import CustomPagination from '../components/CustomPagination';
import UserLifeMomentFilters from '../components/UserLifeMomentFilters';
import { useEffect } from 'react';
import { userLifeMomentRecord } from '../dataProvider';

// Row style: yellow background for summary rows
const rowStyle = (record: userLifeMomentRecord) => {
  const isSummaryRow =
    record.numberOfPostUser != null || record.numberOfAIFeedBackUser != null;

  return {
    backgroundColor: isSummaryRow ? '#fff8b3' : 'inherit', // light yellow
  };
};
const UserLifeMomentListActions = () => {
  const { showFilter } = useListContext();
    useEffect(()=>{
        showFilter('userlifemoment','')
    },[])
  return (
    <></>
  );
};
const UserLifeMomentPostList = (props: ListProps) => {
    
    return (
        <>
        <List {...props} 
        sort={{ field: 'authgearID', order: 'ASC' }}   // 預設排序：authgearID 升冪
        perPage={10} // 每頁 10 筆
        pagination={<CustomPagination />}                                  
        filters={<UserLifeMomentFilters />}   
        // actions={false}
        actions={<UserLifeMomentListActions />}
        >
            <Datagrid bulkActionButtons={false} rowSx={rowStyle}>
                      <TextField source="authgearID" label="Authgear ID" />
                      <TextField source="postSubType" label="Post Sub Type" />
                      <TextField source="numberOfPostSubType" label="Number Of Post Sub Type" />
                      <TextField source="numberOfPostUser" label="Total of Post" emptyText='-' sortable={false} />
                      <TextField source="numberOfAIFeedBackSubType" label="Number Of AI FeedBack For Sub Type" />
                      <TextField source="numberOfAIFeedBackUser" label="Total of AI FeedBack" emptyText='-' sortable={false} />
                      
            </Datagrid>
        </List>
        </>
    )
}

export default UserLifeMomentPostList