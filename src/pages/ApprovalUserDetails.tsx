import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDataProvider, useNotify } from 'react-admin';
import { Controller, useForm, ControllerRenderProps } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Paper, Typography, TextField, Grid } from '@mui/material';

import { useLoadingStore } from '../stores/useLoadingStore';
import { handleApprovalUser } from '../api/approvalUser/approvalUserService';
import { approvalFormSchema, approvalFormState, ApprovalStatusType } from '../viewModels/approvalEditFormModel';
import { LoadingIndicator } from '../components/LoadingIndicator';

const getApprovalFormDefaultValues = () => ({
  approval_comments: '',
  approved_at: '',
});

const getApprovalFormYupResolver = () => yupResolver(approvalFormSchema);

const ApprovalUserDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dataProvider = useDataProvider();
  const notify = useNotify();
  const { isLoading, setLoading } = useLoadingStore();
  const [approvalDetails, setApprovalDetails] = useState<any>(null);

  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<approvalFormState>({
    resolver: getApprovalFormYupResolver(),
    defaultValues: getApprovalFormDefaultValues(),
  });

  useEffect(() => {
    const fetchApprovalDetails = async () => {
      try {
        setLoading(true);
        const response = await dataProvider.getOne('admin/get_approval_user', { id: id! });
        setApprovalDetails(response.data);
        setLoading(false);
      } catch (error) {
        console.error('獲取詳情失敗：', error);
        notify('獲取審批詳情失敗', { type: 'error' });
        setLoading(false);
      }
    };
    if (id) {
      fetchApprovalDetails();
    }
  }, [id, dataProvider, notify, setLoading]);

  const onSubmit = async () => {
    try {
      await handleApprovalUser(getValues('id'),{
        approval_status: getValues('approval_status'),
        approval_comments: getValues('approval_comments'),
        approved_at: getValues('approved_at'),
      });
      notify('審批提交成功', { type: 'success' });
      navigate('/admin/get_approval_user_table');
    } catch (error) {
      console.error('提交失敗：', error);
      notify('提交審批失敗', { type: 'error' });
    }
  };

  if (!approvalDetails) {
    return isLoading ? <LoadingIndicator /> : <Typography>無數據</Typography>;
  }

  return (
    <Paper sx={{ p: 4, maxWidth: 800, mx: 'auto', mt: 4 }}>
      {isLoading && <LoadingIndicator />}
      <Typography variant="h4" gutterBottom>
        審批詳情
      </Typography>
      <Grid container spacing={2}>
        <Grid size={{xs:12}}>
          <Typography variant="body1">
            <strong>審批狀態:</strong> {approvalDetails.approval_status}
          </Typography>
        </Grid>
        <Grid size={{xs:12}}>
          <Typography variant="body1">
            <strong>用戶ID:</strong> {approvalDetails.user_id}
          </Typography>
        </Grid>
        <Grid size={{xs:12}}>
          <Typography variant="body1">
            <strong>死亡時間:</strong> {approvalDetails.death_time}
          </Typography>
        </Grid>
        <Grid size={{xs:12}}>
          <Typography variant="body1">
            <strong>死亡證明:</strong>
            <img src={approvalDetails.death_certificate} alt="死亡證明" style={{ maxWidth: '100%', height: 'auto' }} />
          </Typography>
        </Grid>
        <Grid size={{xs:12}}>
          <Typography variant="body1">
            <strong>身份證副本:</strong>
            <img src={approvalDetails.id_card_copy} alt="身份證副本" style={{ maxWidth: '100%', height: 'auto' }} />
          </Typography>
        </Grid>
        <Grid size={{xs:12}}>
          <Typography variant="body1">
            <strong>繼承人身份證明:</strong>
            <img src={approvalDetails.inheritor_id_proof} alt="繼承人身份證明" style={{ maxWidth: '100%', height: 'auto' }} />
          </Typography>
        </Grid>
        <Grid size={{xs:12}}>
          <Typography variant="body1">
            <strong>關係證明:</strong>
            <img src={approvalDetails.relationship_proof} alt="關係證明" style={{ maxWidth: '100%', height: 'auto' }} />
          </Typography>
        </Grid>
        <Grid size={{xs:12}}>
          <Typography variant="body1">
            <strong>產品ID:</strong> {approvalDetails.product_id}
          </Typography>
        </Grid>
        <Grid size={{xs:12}}>
          <Typography variant="body1">
            <strong>付款狀態:</strong> {approvalDetails.payment_status}
          </Typography>
        </Grid>
        <Grid size={{xs:12}}>
          <Controller
            name="approval_comments"
            control={control}
            render={({ field }: { field: ControllerRenderProps<approvalFormState, "approval_comments"> }) => (
              <TextField
                label="審批備註"
                fullWidth
                value={field.value}
                onChange={field.onChange}
                error={!!errors.approval_comments}
                helperText={errors.approval_comments?.message}
                multiline
                rows={4}
              />
            )}
          />
        </Grid>
        <Grid size={{xs:12}} sx={{ mt: 2 }}>
          <Button
            onClick={() => {
              setValue('id', approvalDetails.id);
              setValue('approval_status', ApprovalStatusType.APPROVAL);
              setValue('approved_at', new Date().toISOString());
              void handleSubmit(onSubmit)();
            }}
            variant="contained"
            color="primary"
            sx={{ mr: 1 }}
          >
            批准
          </Button>
          <Button
            onClick={() => {
              setValue('id', approvalDetails.id);
              setValue('approval_status', ApprovalStatusType.REJECT);
              setValue('approved_at', new Date().toISOString());
              void handleSubmit(onSubmit)();
            }}
            variant="contained"
            color="error"
            sx={{ mr: 1 }}
          >
            拒絕
          </Button>
          <Button
            onClick={() => navigate('/admin/get_approval_user_table')}
            variant="outlined"
            color="secondary"
          >
            返回
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default ApprovalUserDetails;