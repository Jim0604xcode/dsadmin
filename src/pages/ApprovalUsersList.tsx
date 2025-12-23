import { List, Datagrid, TextField, FunctionField, Button, useNotify } from 'react-admin';
import { useNavigate } from 'react-router-dom';
import { useLoadingStore } from '../stores/useLoadingStore';
import { LoadingIndicator } from '../components/LoadingIndicator';
import type { ListProps } from 'react-admin';

const ApprovalUsersList = (props: ListProps) => {
  const { isLoading, setLoading } = useLoadingStore();
  const notify = useNotify();
  const navigate = useNavigate();


  const handleGetApprovalUserDetails = async (record: { id: string; authgear_id: string; approval_status: string; phone_number: string }) => {
    try {
      setLoading(true);
      // Navigate to the details page with the record ID
      navigate(`/admin/get_approval_user_details/${record.id}`);
      setLoading(false);
    } catch (error) {
      console.error('導航失敗：', error);
      notify('導航到審批詳情失敗', { type: 'error' });
      setLoading(false);
    }
  };

  return (
    <>
      {isLoading && <LoadingIndicator />}
      <List {...props}>
        <Datagrid bulkActionButtons={false}>
          <TextField source="rowIndex" label="行號" />
          <TextField source="user_id" label="User ID" />
          <TextField source="authgear_id" label="Authgear ID" />
          <TextField source="approval_status" label="Approval Status" />
          <TextField source="phone_number" label="Phone Number" />
          <FunctionField
            label="操作"
            render={(record) => (
              <Button
                label="查看詳情"
                onClick={() => handleGetApprovalUserDetails(record)}                
                variant="contained"
                color="primary"
              />
            )}
          />
        </Datagrid>
      </List>
    </>
  );
};

export default ApprovalUsersList;