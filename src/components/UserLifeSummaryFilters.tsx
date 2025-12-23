import { useForm, FormProvider, Controller } from 'react-hook-form';
import {
  useListContext,
  TextInput,
  SelectArrayInput,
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
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { parseToISO } from '../utils/moment';


const UserLifeSummaryFilters = () => {
  const [lifeSummaryTypeChoices] = useState([
  { id: 'describe_yourself_ten_sentences', name: '十句形容自己的話' },
  { id: 'value_of_life', name: '我的生命價值' },
  { id: 'life_insights', name: '人生感悟' },
  { id: 'epitaph', name: '我的墓誌銘' },
  { id: 'favorite_headshot', name: '我最愛的大頭貼' },
])
  const { displayedFilters,filterValues, setFilters,meta } = useListContext();
  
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
  const numberOfDidFrom = watch('numberOfDidFrom');
  const numberOfDidTo = watch('numberOfDidTo');
  
  const onSubmit = (values: any) => {
    const cleaned = Object.fromEntries(
      Object.entries(values).filter(([_, v]) => v != null && v !== '' && v !== false)
    );
    if(cleaned.hasOwnProperty('latestUpdateAtFrom')){
        cleaned.latestUpdateAtFrom = parseToISO(cleaned.latestUpdateAtFrom as string)
    }
    if(cleaned.hasOwnProperty('latestUpdateAtTo')){
        cleaned.latestUpdateAtTo = parseToISO(cleaned.latestUpdateAtTo as string)
    }
    if(JSON.stringify(cleaned)!=="{}"){
      setFilters(cleaned);
    }
    
  };
  const onReset = useCallback(()=>{
    setFilters({filter:{}});
    reset({})
  },[setFilters, reset])

  if (!displayedFilters.userlifesummary) return null;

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
              <Typography variant="h6">User Life Summary 篩選條件, 符合條件的用戶總數 = {total_user}</Typography>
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
                source="lifeSummaryType"
                label="Life Summary Type"
                choices={lifeSummaryTypeChoices}
                sx={{ flex: '1 1 100%' }}
              />
        
              
              
              </Box>
              
              <Box sx={{ display: 'flex', gap: 2 }}>
                <NumberInput
                  source="numberOfDidFrom"
                  label="numberOfDidFrom ≥"
                  min={0}
                  max={numberOfDidTo != null ? Number(numberOfDidTo) : undefined}
                  parse={v => v === '' ? null : Number(v)}
                  format={v => v == null ? '' : String(v)}
                  placeholder="0"
                
                  helperText={false}
                />

                <NumberInput
                  source="numberOfDidTo"
                  label="numberOfDidTo ≤"
                  min={numberOfDidFrom != null ? Number(numberOfDidFrom) : 0}
                  parse={v => v === '' ? null : Number(v)}
                  format={v => v == null ? '' : String(v)}
                  placeholder="99999"
                  
                  helperText={false}
                />

                <Controller
    name="latestUpdateAtFrom"
    control={form.control}
    defaultValue={null}
    render={({ field }) => (
      <DateTimePicker
        label="Latest Updated From"
        value={field.value ? new Date(field.value) : null}
        onChange={(date) => {
          field.onChange(date ? date.toISOString() : null);
        }}
        slotProps={{
          textField: {
            fullWidth: true,
            size: 'small',
          },
        }}
      />
    )}
  />

  <Controller
    name="latestUpdateAtTo"
    control={form.control}
    defaultValue={null}
    render={({ field }) => (
      <DateTimePicker
        label="Latest Updated To"
        value={field.value ? new Date(field.value) : null}
        onChange={(date) => {
          field.onChange(date ? date.toISOString() : null);
        }}
        slotProps={{
          textField: {
            fullWidth: true,
            size: 'small',
          },
        }}
      />
    )}
  />
              
              </Box>
            

            
              <Box sx={{ display: 'flex',alignItems:'center', gap: 2 }}>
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

export default UserLifeSummaryFilters;