import { useForm, FormProvider } from 'react-hook-form';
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


const UserLifeMomentFilters = () => {
  const [postSubTypeChoices] = useState([
  { id: 'SMALL_HAPPINESS', name: '小確幸' },
  { id: 'GRATITUDE', name: '好感恩' },
  { id: 'SAVING_HAPPINESS', name: '儲蓄快樂' },
  { id: 'PROUD_MOMENTS', name: '驕傲事：學業/工作/興趣' },
  { id: 'HEALING_SADNESS', name: '憂傷療癒間' },
  { id: 'REGRETS', name: '遺憾事' },
  { id: 'I_WANT_TO_RANT', name: '我要鬧人' },
  { id: 'RANDOM_NOTES', name: '隨心留' },
  { id: 'SPECIAL_JOURNAL', name: '特別日誌' },
  { id: 'CHERISHED_ANNIVERSARIES', name: '珍重紀念日' },
  { id: 'TRAVEL_SNAPSHOTS', name: '旅遊剪影' },
  { id: 'GOURMET_LIFE', name: '美食人生' },
  { id: 'PETS_AND_ME', name: '竉物與我' },
  { id: 'CUSTOM', name: '自訂類別' },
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
  const numberOfPostSubTypeFrom = watch('numberOfPostSubTypeFrom');
  const numberOfPostSubTypeTo = watch('numberOfPostSubTypeTo');
  const numberOfAIFeedBackSubTypeFrom = watch('numberOfAIFeedBackSubTypeFrom');
  const numberOfAIFeedBackSubTypeTo = watch('numberOfAIFeedBackSubTypeTo');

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

  if (!displayedFilters.userlifemoment) return null;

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
              <Typography variant="h6">User Life Moment 篩選條件, 符合條件的用戶總數 = {total_user}</Typography>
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
                <NumberInput
                  source="numberOfPostSubTypeFrom"
                  label="numberOfPostSubType ≥"
                  min={0}
                  max={numberOfPostSubTypeTo != null ? Number(numberOfPostSubTypeTo) : undefined}
                  parse={v => v === '' ? null : Number(v)}
                  format={v => v == null ? '' : String(v)}
                  placeholder="0"
                
                  helperText={false}
                />

                <NumberInput
                  source="numberOfPostSubTypeTo"
                  label="numberOfPostSubType ≤"
                  min={numberOfPostSubTypeFrom != null ? Number(numberOfPostSubTypeFrom) : 0}
                  parse={v => v === '' ? null : Number(v)}
                  format={v => v == null ? '' : String(v)}
                  placeholder="99999"
                  
                  helperText={false}
                />

                <NumberInput
                  source="numberOfAIFeedBackSubTypeFrom"
                  label="numberOfAIFeedBackSubType ≥"
                  min={0}
                  max={numberOfAIFeedBackSubTypeTo != null ? Number(numberOfAIFeedBackSubTypeTo) : undefined}
                  parse={v => v === '' ? null : Number(v)}
                  format={v => v == null ? '' : String(v)}
                  placeholder="0"
                  
                  helperText={false}
                />

                <NumberInput
                  source="numberOfAIFeedBackSubTypeTo"
                  label="numberOfAIFeedBackSubType ≤"
                  min={numberOfAIFeedBackSubTypeFrom != null ? Number(numberOfAIFeedBackSubTypeFrom) : 0}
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

export default UserLifeMomentFilters;