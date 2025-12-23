import { List, Datagrid,TextField, useListContext } from 'react-admin';
import type { ListProps } from 'react-admin';
import CustomPagination from '../components/CustomPagination';
import UserStorageUsageFilters from '../components/UserStorageUsageFilters';
import { useEffect } from 'react';


const UserStorageUsageListActions = () => {
  const { showFilter } = useListContext();
    useEffect(()=>{
        showFilter('userstorageusage','')
    },[])
  return (
    <></>
  );
};
const UserStorageUsageList = (props: ListProps) => {
    
    return (
        <>
        <List {...props} 
        sort={{ field: 'authgearID', order: 'ASC' }}   
        perPage={10}
        pagination={<CustomPagination />}                                  
        filters={<UserStorageUsageFilters />}   
        // actions={false}
        actions={<UserStorageUsageListActions />}
        >
            <Datagrid bulkActionButtons={false}>
                      <TextField source="authgearID" label="Authgear ID" />
                      <TextField source="textGigaBytes" label="Text Gigabytes (GB)" />
                      <TextField source="imageGigaBytes" label="Image Gigabytes (GB)" />
                      <TextField source="totalBGigaytes" label="Total Gigabytes (GB)" />                      
            </Datagrid>
        </List>
        </>
    )
}

export default UserStorageUsageList