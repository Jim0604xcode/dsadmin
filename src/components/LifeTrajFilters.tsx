import { useForm, FormProvider } from 'react-hook-form';
import {
  useListContext,
  TextInput,
  SelectArrayInput,
  DateInput,
  NumberInput,
} from 'react-admin';
import {
  Box,
  Button,
  InputAdornment,
  Typography,
  Paper,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useCallback, useEffect, useMemo, useState } from 'react';

const LifeTrajFilters = () => {
      const [postSubTypeChoices] = useState([
        { id: 'INFANCY', name: '初生' },
        { id: 'PRIMARY_SCHOOL', name: '小學' },
        { id: 'SECONDARY_SCHOOL', name: '中學' },
        { id: 'UNIVERSITY', name: '大學' },
        { id: 'WORK', name: '工作' },
        { id: 'MARRIAGE', name: '婚姻' },
        { id: 'CHILDREN', name: '子女' },
        { id: 'RETIREMENT', name: '退休' },
        { id: 'CUSTOM', name: '自訂類別' }
        ])

  const { displayedFilters, filterValues, setFilters,meta } = useListContext();
  const total_user = useMemo(()=>{
        if(meta && meta.hasOwnProperty('total_user')){
          return meta.total_user
        }else{
          return ""
        }
      },[meta])
    const form = useForm();
    const { watch,reset,setValue } = form;
    useEffect(()=>{
        if(!Array.isArray(filterValues) && filterValues !== null && typeof filterValues === 'object'){
          Object.keys(filterValues).forEach((k)=>{
            setValue(k,filterValues[`${k}`])  
          })
        } 
      },[setValue,filterValues])    
    const numberOfRecipientsFrom = watch('numberOfRecipientsFrom');
    const numberOfRecipientsTo = watch('numberOfRecipientsTo');
  
    const onSubmit = (values: any) => {
      const cleaned = Object.fromEntries(
        Object.entries(values).filter(([_, v]) => v != null && v !== '' && v !== false)
      );
      
      if(JSON.stringify(cleaned)!=="{}"){
        setFilters(cleaned);
      }
      
    };
  
    const onReset = useCallback(()=>{
        setFilters({filter:{}});
        reset({})
    },[setFilters, reset])
  
    if (!displayedFilters.lifetraj) return null;      
    
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 'none',        
        minWidth: '600px',       
        p: 3,
      }}
    >
      <Paper elevation={2} sx={{ p: 3 }}>
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h6">Life Traj 篩選條件, 符合條件的用戶總數 = {total_user}</Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              
              <Box sx={{ display: 'flex', gap: 2 }}>
            
              <TextInput
                source="searchAuthgearID"
                label="Authgear ID"
                placeholder="Enter Authgear ID"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon color="disabled" />
                    </InputAdornment>
                  ),
                }}
              />

              
              <SelectArrayInput
                source="postSubType"
                label="Post Type"
                choices={postSubTypeChoices}
                sx={{ flex: '1 1 100%' }}
              />
              </Box>
              
              <Box sx={{ display: 'flex', gap: 2 }}>

              
              <DateInput source="createAtStartDate" label="建立日期（開始）" />
              <DateInput source="createAtEndDate" label="建立日期（結束）" />

              <DateInput source="eventAtStartDate" label="活動開始日期（開始）" />
              <DateInput source="eventAtEndDate" label="活動開始日期（結束）" />
              
              </Box>
            

            
              <Box sx={{ display: 'flex',alignItems:'center', gap: 2 }}>
                <NumberInput
                  source="numberOfRecipientsFrom"
                  label="可查看人數 ≥"
                  min={0}
                  max={numberOfRecipientsTo != null ? Number(numberOfRecipientsTo) : undefined}
                  parse={v => v === '' ? null : Number(v)}
                  format={v => v == null ? '' : String(v)}
                  placeholder="0"
                  style={{width:"260px"}}
                  helperText={false}
                />

                <NumberInput
                  source="numberOfRecipientsTo"
                  label="可查看人數 ≤"
                  min={numberOfRecipientsFrom != null ? Number(numberOfRecipientsFrom) : 0}
                  parse={v => v === '' ? null : Number(v)}
                  format={v => v == null ? '' : String(v)}
                  placeholder="99999"
                  style={{width:"250px"}}
                  helperText={false}
                />
                <Box sx={{ marginLeft:'auto'}}>
                  <Button variant="outlined" onClick={onReset} style={{width:"200px",height:"48px",marginRight:"15px"}}>
                  Reset
                  </Button>
                  <Button variant="contained" color="primary" style={{width:"200px",height:"48px"}} type="submit">
                    Apply Filter
                  </Button>
                </Box>
                
              </Box>
            </Box>
          </form>
        </FormProvider>
      </Paper>
    </Box>
  );
};

export default LifeTrajFilters;