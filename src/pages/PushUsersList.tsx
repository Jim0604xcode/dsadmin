import { List, Button,TopToolbar,ExportButton,SimpleForm, TextInput } from 'react-admin';
import { useCallback, useState } from 'react';
import { Controller, ControllerRenderProps } from "react-hook-form"
import { useForm } from "react-hook-form"
import { handleSendALLPushNotification,handleSendSpecificPushNotification } from '../api/pushNoti/pushNotiService';
import { styled } from '@mui/material/styles';
import {
  sendPushNotiFormState,
  getSendPushNotiDefaultValues,
  getSendPushNotiFormYupResolver
} from '../viewModels/sendPushNotificationFormModel'

import type { ListProps } from 'react-admin';

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import { PushUsersListData } from '../components/PushUserListData';
import { useMediaQuery } from '@mui/material';

const ResponsiveForm = styled('div')(({ theme }) => ({
  width: '100%',
  '& .MuiTextField-root': {            
    width: '90%',                      
    marginBottom: theme.spacing(2),
  },
}));


const FormFieldWrapper = styled('div')({
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
});





const PushUsersList = (props: ListProps) => {
  const [rowIds, setRowIds] = useState<number[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const [formAct,setFormAct] = useState<'ToAll'|'ToSpecific'>('ToAll')
  const { control, handleSubmit, getValues, setValue, formState: { errors } } = useForm<sendPushNotiFormState>({
    resolver: getSendPushNotiFormYupResolver(),
    defaultValues: getSendPushNotiDefaultValues(),
  });

  const handleOpenSendPushNotiForm = () => setOpenModal(true);
  const handleCloseModal = () => setOpenModal(false);
  
  const handleSetRowID = useCallback((ids:number[])=>{
    setRowIds(()=>{      
      const newData = ids
      return newData
    })
    
  },[setRowIds])

  const onSubmit = useCallback(() => {
  const currentValues = getValues();
  if (formAct === 'ToAll') {
    handleSendALLPushNotification({
      sound: currentValues.sound || 'default',
      en_title: currentValues.en_title,
      en_body: currentValues.en_body,
      zh_hans_title: currentValues.zh_hans_title,
      zh_hans_body: currentValues.zh_hans_body,
      zh_hk_title: currentValues.zh_hk_title,
      zh_hk_body: currentValues.zh_hk_body,
    });
    handleCloseModal();
  } else if (formAct === 'ToSpecific') {
    console.log('最新 rowIds:', rowIds); // 這裡是最新值
    if (rowIds.length === 0) {
      alert('請選擇至少一位用戶');
      return;
    }
    handleSendSpecificPushNotification(
      {
        sound: currentValues.sound || 'default',
        en_title: currentValues.en_title,
        en_body: currentValues.en_body,
        zh_hans_title: currentValues.zh_hans_title,
        zh_hans_body: currentValues.zh_hans_body,
        zh_hk_title: currentValues.zh_hk_title,
        zh_hk_body: currentValues.zh_hk_body,
      },
      rowIds
    );
    handleCloseModal();
  }
}, [formAct, rowIds, getValues, handleCloseModal]);
  
  return (
  <List
    {...props}
    actions={
      <TopToolbar>
      <Button
        label="向所有人發送推送通知"
        onClick={()=>{
          handleOpenSendPushNotiForm()
          setFormAct('ToAll')
        }}
        variant="contained"
        color="primary"
      />
      <Button
        label="向特定用戶發送推送通知"
        onClick={()=>{
          handleOpenSendPushNotiForm()
          setFormAct('ToSpecific')
        }
        }
        variant="contained"
        color="primary"
      />
      <ExportButton />
    </TopToolbar>
    }
  >

    
    <PushUsersListData setRowIds={handleSetRowID} />

    <Dialog
  open={openModal}
  onClose={handleCloseModal}
  maxWidth={false}
  PaperProps={{
    sx: (theme) => {
      const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
      return {
        width: isMobile ? '100%' : '90%',
        maxWidth: isMobile ? '100%' : '90%',
        margin: isMobile ? 0 : theme.spacing(4),
        height: isMobile ? '100%' : 'auto',
        borderRadius: isMobile ? 0 : theme.shape.borderRadius,
      };
    },
  }}
>
      <DialogTitle>{formAct === 'ToAll' && "向所有人發送推播"}{formAct === 'ToSpecific' && "向特定用戶發送推播"}</DialogTitle>
        <DialogContent dividers>
          <ResponsiveForm>
          <SimpleForm
            toolbar={false}
            onSubmit={onSubmit}
            >
              <FormFieldWrapper>
              <Controller
                    name="en_title"
                    control={control}
                    render={({ field }: { field: ControllerRenderProps<sendPushNotiFormState, "en_title"> }) => (
                      <TextInput
                        source="en_title"
                        label="標題(英)"
                        fullWidth
                        value={field.value}
                        onChange={field.onChange}
                        error={!!errors.en_title}
                        helperText={errors.en_title?.message}
                      />
                    )}
                  />
              </FormFieldWrapper>    
              <FormFieldWrapper>
              <Controller
                    name="en_body"
                    control={control}
                    render={({ field }: { field: ControllerRenderProps<sendPushNotiFormState, "en_body"> }) => (
                      <TextInput
                        source="en_body"
                        label="內容(英)"
                        multiline           
                        rows={4}            
                        minRows={1}         
                        maxRows={10}        
                        fullWidth
                        value={field.value}
                        onChange={field.onChange}
                        error={!!errors.en_body}
                        helperText={errors.en_body?.message}
                      />
                    )}
                  />            
              </FormFieldWrapper>      
              <FormFieldWrapper>
              <Controller
                    name="zh_hans_title"
                    control={control}
                    render={({ field }: { field: ControllerRenderProps<sendPushNotiFormState, "zh_hans_title"> }) => (
                      <TextInput
                        source="zh_hans_title"
                        label="標題(简体)"
                        fullWidth
                        value={field.value}
                        onChange={field.onChange}
                        error={!!errors.zh_hans_title}
                        helperText={errors.zh_hans_title?.message}
                      />
                    )}
                  />
              </FormFieldWrapper>
              <FormFieldWrapper>    
              <Controller
                    name="zh_hans_body"
                    control={control}
                    render={({ field }: { field: ControllerRenderProps<sendPushNotiFormState, "zh_hans_body"> }) => (
                      <TextInput
                        source="zh_hans_body"
                        label="內容(简体)"
                        multiline           
                        rows={4}            
                        minRows={1}         
                        maxRows={10}        
                        fullWidth
                        value={field.value}
                        onChange={field.onChange}
                        error={!!errors.zh_hans_body}
                        helperText={errors.zh_hans_body?.message}
                      />
                    )}
                  />                  
                </FormFieldWrapper>
                <FormFieldWrapper>  
                  <Controller
                    name="zh_hk_title"
                    control={control}
                    render={({ field }: { field: ControllerRenderProps<sendPushNotiFormState, "zh_hk_title"> }) => (
                      <TextInput
                        source="zh_hk_title"
                        label="標題(繁體)"
                        fullWidth
                        value={field.value}
                        onChange={field.onChange}
                        error={!!errors.zh_hk_title}
                        helperText={errors.zh_hk_title?.message}
                      />
                    )}
                  />
                </FormFieldWrapper>
                <FormFieldWrapper>  
              <Controller
                    name="zh_hk_body"
                    control={control}
                    render={({ field }: { field: ControllerRenderProps<sendPushNotiFormState, "zh_hk_body"> }) => (
                      <TextInput
                        source="zh_hk_body"
                        label="內容(繁體)"
                        multiline           
                        rows={4}            
                        minRows={1}         
                        maxRows={10}        
                        fullWidth
                        value={field.value}
                        onChange={field.onChange}
                        error={!!errors.zh_hk_body}
                        helperText={errors.zh_hk_body?.message}
                      />
                    )}
                  />                      
                </FormFieldWrapper>
            </SimpleForm>
            </ResponsiveForm>
        </DialogContent>
        
        <DialogActions>
          <Button 
          onClick={()=>{                                
            setValue('sound','default')
            void handleSubmit(onSubmit)();
          }} 
          variant="contained" color="secondary">
            傳送
          </Button>
          
          <Button onClick={handleCloseModal} variant="contained" color="secondary">
            關閉
          </Button>

        </DialogActions>
    </Dialog>
  </List>
);

}
export default PushUsersList