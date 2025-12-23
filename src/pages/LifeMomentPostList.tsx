import { List, Datagrid,TextField, useListContext } from 'react-admin';
import type { ListProps } from 'react-admin';
import CustomPagination from '../components/CustomPagination';
import LifeMomentFilters from '../components/LifeMomentFilters';
import { useEffect } from 'react';
import { LifeMomentRecord } from '../dataProvider';
const rowStyle = (record: LifeMomentRecord) => {
  const isSummaryRow = record.numberOfRecipientsUser != null;
  return {
    backgroundColor: isSummaryRow ? '#fff8b3' : 'inherit', // light yellow
  };
};
const LifeMomentListActions = () => {
  const { showFilter } = useListContext();
    useEffect(()=>{
        showFilter('lifemoment','')
    },[])
  return (
    <></>
  );
};
const LifeMomentPostList = (props: ListProps) => {
    
    return (
        <>
        <List {...props} 
        sort={{ field: 'createdAt', order: 'ASC' }}   // 預設排序：createdAt 升冪
        perPage={10} // 每頁 10 筆
        pagination={<CustomPagination />}                                  
        filters={<LifeMomentFilters />}   
        // actions={false}
        actions={<LifeMomentListActions />}
        >
            <Datagrid bulkActionButtons={false} rowSx={rowStyle}>
                      <TextField source="authgearID" label="Authgear ID" />
                      <TextField source="createdAt" label="Create At" />
                      <TextField source="eventStartDate" label="Event Start Date" />
                      <TextField source="postSubType" label="Post Type" />
                      <TextField source="numberOfRecipients" label="Num Of Viewable Users" />
                      <TextField source="numberOfRecipientsUser" label="Num Of Viewable Users For User" emptyText='-' sortable={false} />
                      
            </Datagrid>
        </List>
        </>
    )
}

export default LifeMomentPostList