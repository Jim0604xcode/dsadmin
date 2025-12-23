import { useListContext, Datagrid, TextField, FunctionField } from 'react-admin';
import { useEffect, useState } from 'react';
import { Checkbox } from '@mui/material';
import { PushNotiRecord } from '../dataProvider';

export const PushUsersListData: React.FC<{setRowIds:(ids:number[])=>void}> = ({setRowIds}) => {
  const { data, total, isLoading } = useListContext();
  const [rowList, setRowList] = useState<{id:number,checked:boolean}[]>([]);  
  useEffect(() => {
    if (data && !isLoading) {
        setRowList(()=>{
            const newIds = data.map(o=>{return {id:o.id,checked:false}})
            return newIds
        })
    }
  }, [data, isLoading, total]);
  useEffect(()=>{
    let ids = []
    for (const row of rowList){
        if(row.checked){
            ids.push(row.id)
        }
    }
    setRowIds(ids)
  },[rowList])
  

  return (
    <Datagrid bulkActionButtons={false}>
      <TextField source="rowIndex" label="行號" />
      <TextField source="user_id" label="User ID" />
      <TextField source="authgear_id" label="Authgear ID" />
      <TextField source="token" label="Token" />
      <FunctionField
        label="操作"
        render={(record: PushNotiRecord) => {
            const currentChecked = rowList.find(item => item.id === record.id)?.checked || false;
      return (
        <Checkbox
            checked={currentChecked}
            onChange={(e) => {
                const isChecked = e.target.checked;
                setRowList(prev =>
                  prev.map(obj =>
                    obj.id === record.id ? { ...obj, checked: isChecked } : obj
                  )
                );
              }}
        />
            );
            }}
      />
    </Datagrid>
  );
};