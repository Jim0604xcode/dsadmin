import { useForm, FormProvider } from 'react-hook-form';
import {
  useListContext,
  TextInput,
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
import { useCallback, useEffect, useMemo } from 'react';


const UserStorageUsageFilters = () => {
  
  const { displayedFilters,filterValues, setFilters, meta } = useListContext();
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
  const textGigaBytesFrom = watch('textGigaBytesFrom');
  const textGigaBytesTo = watch('textGigaBytesTo');
  
  const onSubmit = (values: any) => {
    const cleaned = Object.fromEntries(
      Object.entries(values).filter(([_, v]) => v != null && v !== '' && v !== false)
    );
    // if(cleaned.hasOwnProperty('textBytesFrom') && typeof cleaned.textBytesFrom === "number"){
    //   cleaned.textBytesFrom = cleaned.textBytesFrom * 1024 * 1024 * 1024
    // }
    // if(cleaned.hasOwnProperty('textBytesTo') && typeof cleaned.textBytesTo === "number"){
    //   cleaned.textBytesTo = cleaned.textBytesTo * 1024 * 1024 * 1024
    // }
    if(JSON.stringify(cleaned)!=="{}"){
      setFilters(cleaned);
    }
    
  };
  const onReset = useCallback(()=>{
    setFilters({filter:{}});
    reset({})
  },[setFilters, reset])

  if (!displayedFilters.userstorageusage) return null;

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
              <Typography variant="h6">User Storage Usage 篩選條件, 符合條件的用戶總數 = {total_user}</Typography>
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
              
        
            
              
              
              </Box>
              
              <Box sx={{ display: 'flex', gap: 2 }}>
                <NumberInput
                  source="textGigaBytesFrom"
                  label="textGigaBytesFrom ≥"
                  min={0}
                  max={textGigaBytesTo != null ? Number(textGigaBytesTo) : undefined}
                  parse={v => v === '' ? null : Number(v)}
                  format={v => v == null ? '' : String(v)}
                  placeholder="0"
                
                  helperText={false}
                />

                <NumberInput
                  source="textGigaBytesTo"
                  label="textGigaBytesTo ≤"
                  min={textGigaBytesFrom != null ? Number(textGigaBytesFrom) : 0}
                  parse={v => v === '' ? null : Number(v)}
                  format={v => v == null ? '' : String(v)}
                  placeholder="99999"
                  
                  helperText={false}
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

export default UserStorageUsageFilters;