import { List, Datagrid,TextField, useListContext } from 'react-admin';
import type { ListProps } from 'react-admin';
import CustomPagination from '../components/CustomPagination';
import { useEffect } from 'react';
import UserPreDeathPlanListFilters from '../components/UserPreDeathPlanListFilters';

const UserPreDeathPlanListActions = () => {
  const { showFilter } = useListContext();
    useEffect(()=>{
        showFilter('userpredeathplan','')
    },[])
  return (
    <></>
  );
};
const UserPreDeathPlanList = (props: ListProps) => {
    
    return (
        <>
        <List {...props} 
        sort={{ field: 'authgearID', order: 'ASC' }}
        perPage={21}
        pagination={<CustomPagination />}                                  
        filters={<UserPreDeathPlanListFilters />}   
        // actions={false}
        actions={<UserPreDeathPlanListActions />}
        >
            <Datagrid bulkActionButtons={false}>
                      <TextField source="authgearID" label="Authgear ID" />
                      <TextField source="lifePlanningType" label="Life Planning Type" />
                      <TextField source="lifePlanningSubType" label="Life Planning Sub Type" />
                      <TextField source="didArrange" label="Did Arrange" />
                      <TextField source="latestUpdateAt" label="Latest Updated At" />
                      
                      
                      
            </Datagrid>
        </List>
        </>
    )
}

export default UserPreDeathPlanList