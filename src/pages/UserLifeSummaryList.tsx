import { List, Datagrid,TextField, useListContext } from 'react-admin';
import type { ListProps } from 'react-admin';
import CustomPagination from '../components/CustomPagination';
import UserLifeSummaryFilters from '../components/UserLifeSummaryFilters';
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
const UserLifeSummaryListActions = () => {
  const { showFilter } = useListContext();
    useEffect(()=>{
        showFilter('userlifesummary','')
    },[])
  return (
    <></>
  );
};
const UserLifeSummaryList = (props: ListProps) => {
    
    return (
        <>
        <List {...props} 
        sort={{ field: 'authgearID', order: 'ASC' }}
        perPage={10}
        pagination={<CustomPagination />}                                  
        filters={<UserLifeSummaryFilters />}   
        // actions={false}
        actions={<UserLifeSummaryListActions />}
        >
            <Datagrid bulkActionButtons={false} rowSx={rowStyle}>
                      <TextField source="authgearID" label="Authgear ID" />
                      <TextField source="lifeSummaryType" label="Life Summary Type" />
                      <TextField source="NumberOfDid" label="Number Of Did" />
                      <TextField source="latestUpdateAt" label="Latest Update At"/>
            </Datagrid>
        </List>
        </>
    )
}

export default UserLifeSummaryList