import { useForm, FormProvider, Controller } from 'react-hook-form';
import {
    useListContext,
    TextInput,
    SelectArrayInput,
} from 'react-admin';
import {
    Box,
    Button,
    InputAdornment,
    Typography,
    Paper,
    FormControl,
    FormControlLabel,
    Checkbox,
    FormGroup,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import {parseToISO} from '../utils/moment'

const UserPreDeathPlanListFilters = () => {
    const [lifePlanningSubType] = useState([
        {
            parent: 'final_chapter',
            name: '最終章 Final Chapter',
            children: [
                { id: 'ashes', name: '骨灰處理 Ashes',existUpdateAtInDB:true },
                { id: 'ceremony_preference', name: '葬禮儀式 Ceremony Preference',existUpdateAtInDB:true },
                { id: 'coffin', name: '棺木 Coffin',existUpdateAtInDB:true },
                { id: 'enduring_power_of_attorney', name: '訂立持久授權書 Enduring Power of Attorney',existUpdateAtInDB:true },
                { id: 'funeral', name: '殯葬方式 Funeral',existUpdateAtInDB:true },
                { id: 'medical_preference', name: '預設醫療指示 Medical Preference',existUpdateAtInDB:true },
                { id: 'palliative_care', name: '安寧照護 Palliative Care',existUpdateAtInDB:true },
            ],
        },
        {
            parent: 'message_to_you',
            name: '有話同佢講 Message To You',
            children: [
                { id: 'grateful_for_you', name: '感恩有你 Grateful For You',existUpdateAtInDB:true },
                { id: 'have_something_to_tell_you', name: '有話跟你說 Have Something To Tell You',existUpdateAtInDB:true },
                { id: 'sorry', name: '對不起 Sorry',existUpdateAtInDB:true },
                { id: 'thanks_to_you', name: '好在有你 Thanks To You',existUpdateAtInDB:true },
            ],
        },
        {
            parent: 'secret_base',
            name: '秘密基地 Secret Base',
            children: [
                    { id: 'secret_base', name: '秘密基地 Secret Base',existUpdateAtInDB:true },
            ],
        },
        {
            parent: 'share_love',
            name: 'Share Love 遺愛人間',
            children: [
                { id: 'beneficiary_insurance', name: '保單受益人 Insurance Beneficiary',existUpdateAtInDB:true },
                { id: 'beneficiary_phone', name: '手機受益人 Phone Beneficiary',existUpdateAtInDB:true },
                { id: 'family_office', name: '家族辦公室 Family Office',existUpdateAtInDB:true },
                { id: 'goods_donor', name: '捐贈機構 Donation of Belongings',existUpdateAtInDB:true },
                { id: 'inheritor', name: '我的紀念帳號傳承人 Inheritors',existUpdateAtInDB:true },
                { id: 'love_left_in_the_world', name: '遺愛人間記事 Love to the World',existUpdateAtInDB:true },
                { id: 'organs_donor', name: '器官捐贈 Organ Donation',existUpdateAtInDB:true },
                { id: 'testament', name: '訂立遺囑 Testament',existUpdateAtInDB:true },
                { id: 'trust', name: '信託 Trust',existUpdateAtInDB:true },
            ],
        },
    ])
    const [didArrange] = useState([
        { id: true, name: 'Yes' },
        { id: false, name: 'No' },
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
    const { reset, setValue, watch } = form;
    const selectedTypes: string[] = watch('lifePlanningSubType') || [];
    useEffect(() => {
        if (!Array.isArray(filterValues) && filterValues !== null && typeof filterValues === 'object') {
            Object.keys(filterValues).forEach((k) => {
                setValue(k, filterValues[`${k}`])
            })
        }
    }, [setValue, filterValues])

    const onSubmit = (values: any) => {
        const cleaned = Object.fromEntries(
            Object.entries(values).filter(([_, v]) => v != null && v !== '' && v !== false && (typeof v !== 'string' || v.trim() !== ''))
        );
        if(cleaned.hasOwnProperty('latestUpdateAtFrom')){
            cleaned.latestUpdateAtFrom = parseToISO(cleaned.latestUpdateAtFrom as string)
        }
        if(cleaned.hasOwnProperty('latestUpdateAtTo')){
            cleaned.latestUpdateAtTo = parseToISO(cleaned.latestUpdateAtTo as string)
        }

        if (JSON.stringify(cleaned) !== "{}") {
            setFilters(cleaned);
        }

    };
    const onReset = useCallback(() => {
        setFilters({ filter: {} });
        reset({})
    }, [setFilters, reset])


    const handleParentChange = (childrenIds: string[], checked: boolean) => {
        let newSelected = [...selectedTypes];

        if (checked) {
            newSelected = [...new Set([...newSelected, ...childrenIds])];
        } else {
            newSelected = newSelected.filter(id => !childrenIds.includes(id));
        }

        setValue('lifePlanningSubType', newSelected);
    };

    
    const handleChildChange = (childId: string, checked: boolean) => {
        if (checked) {
            setValue('lifePlanningSubType', [...selectedTypes, childId]);
        } else {
            setValue('lifePlanningSubType', selectedTypes.filter(id => id !== childId));
        }
    };

    
    const getParentState = (childrenIds: string[]) => {
        const selectedCount = childrenIds.filter(id => selectedTypes.includes(id)).length;
        const total = childrenIds.length;

        if (selectedCount === 0) return { checked: false, indeterminate: false };
        if (selectedCount === total) return { checked: true, indeterminate: false };
        return { checked: true, indeterminate: true };
    };

    if (!displayedFilters.userpredeathplan) return null;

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
                            <Typography variant="h6">User Life Planning 篩選條件, 符合條件的用戶總數 = {total_user}</Typography>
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
                                    source="didArrange"
                                    label="Did Arraynge"
                                    choices={didArrange}
                                    sx={{ flex: '1 1 100%' }}
                                />
                                
                            </Box>

                            <Box sx={{ gap: 2 }}>
                                <FormControl component="fieldset">
                                    {/* add title for lifePlanningSubType filter */}
                                    {/* <Typography variant="subtitle1" gutterBottom sx={{ background:"lightyellow", width:"fit-content"}}>
                                        黃色表示資料庫中不存在 Latest Updated At 值。
                                    </Typography>   */}
                                    <Box
                                        sx={{
                                            maxHeight: '200px',
                                            overflowY: 'auto',
                                            border: '1px solid #e0e0e0',
                                            borderRadius: 1,
                                            p: 2,
                                            bgcolor: '#fafafa',
                                            display: 'flex',
                                        }}
                                    >

                                        {lifePlanningSubType.map(group => {
                                            const { checked, indeterminate } = getParentState(group.children.map(c => c.id));

                                            return (
                                                <Box key={group.parent} sx={{mb: 3, pl: 1, borderLeft: '3px solid #1976d2', borderRadius: 1 }}>
                                                    {/* Parent */}
                                                    <FormControlLabel
                                                        label={<Typography fontWeight="bold">{group.name}</Typography>}
                                                        control={
                                                            <Checkbox
                                                                checked={checked}
                                                                indeterminate={indeterminate}
                                                                onChange={e =>
                                                                    handleParentChange(group.children.map(c => c.id), e.target.checked)
                                                                }
                                                            />
                                                        }
                                                    />

                                                    {/* Child */}
                                                    <FormGroup sx={{ pl: 4 }}>
                                                        {group.children.map(child => (
                                                            <FormControlLabel
                                                                key={child.id}
                                                                sx={{ background: child.existUpdateAtInDB ? 'transparent' : 'lightyellow' }}
                                                                label={child.name}
                                                                control={
                                                                    <Checkbox
                                                                        checked={selectedTypes.includes(child.id)}
                                                                        onChange={e => handleChildChange(child.id, e.target.checked)}
                                                                    />
                                                                }
                                                            />
                                                        ))}
                                                    </FormGroup>
                                                </Box>
                                            );
                                        })}
                                    </Box>
                                </FormControl>

                                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>

                                    {/* add latestUpdateAt filter logic  */}
                                    <Box sx={{ display: 'flex',gap: 2, marginRight: 'auto' }}>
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
                                    <Button variant="outlined" onClick={onReset} style={{ width: "200px", height: "48px", marginRight: "15px" }}>
                                        Reset
                                    </Button>
                                    <Button variant="contained" color="primary" style={{ width: "200px", height: "48px" }} type="submit">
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

export default UserPreDeathPlanListFilters;