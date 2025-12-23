import { List, Datagrid,TextField, useListContext } from 'react-admin';
import type { ListProps } from 'react-admin';
import CustomPagination from '../components/CustomPagination';
import UserLifeTrajFilters from '../components/UserLifeTrajFilters';
import { useEffect } from 'react';
import { userLifeTrajRecord } from '../dataProvider';
const rowStyle = (record: userLifeTrajRecord) => {
  const isSummaryRow =
    record.numberOfPostUser != null;

  return {
    backgroundColor: isSummaryRow ? '#fff8b3' : 'inherit', // light yellow
  };
};
const UserLifeTrajListActions = () => {
  const { showFilter } = useListContext();
    useEffect(()=>{
        showFilter('userlifetraj','')
    },[])
  return (
    <></>
  );
};
const UserLifeTrajList = (props: ListProps) => {
    
    return (
        <>
        <List {...props} 
        sort={{ field: 'authgearID', order: 'ASC' }}   // 預設排序：authgearID 升冪
        perPage={10} // 每頁 10 筆
        pagination={<CustomPagination />}                                  
        filters={<UserLifeTrajFilters />}   
        // actions={false}
        actions={<UserLifeTrajListActions />}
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

export default UserLifeTrajList