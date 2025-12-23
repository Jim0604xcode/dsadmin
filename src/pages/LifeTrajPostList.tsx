import { List, Datagrid,TextField, useListContext } from 'react-admin';
import type { ListProps } from 'react-admin';
import CustomPagination from '../components/CustomPagination';
import LifeTrajFilters from '../components/LifeTrajFilters';
import { useEffect } from 'react';
import { LifeTrajRecord } from '../dataProvider';
const rowStyle = (record: LifeTrajRecord) => {
  const isSummaryRow =
    record.numberOfRecipientsUser != null;

  return {
    backgroundColor: isSummaryRow ? '#fff8b3' : 'inherit', // light yellow
  };
};
const LifeTrajListActions = () => {
  const { showFilter } = useListContext();
    useEffect(()=>{
        showFilter('lifetraj','')
    },[])
  return (
    <></>
  );
};
const LifeTrajPostList = (props: ListProps) => {
    return (
        <>
        <List {...props} 
        sort={{ field: 'createdAt', order: 'ASC' }}   // 預設排序：createdAt 升冪
        perPage={10}  
        pagination={<CustomPagination />}                                  
        filters={<LifeTrajFilters />}                                // 每頁 10 筆
        actions={<LifeTrajListActions />}
        // actions={
        //     <TopToolbar>
        //       <ExportButton />
        //     </TopToolbar>
        //     }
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

export default LifeTrajPostList