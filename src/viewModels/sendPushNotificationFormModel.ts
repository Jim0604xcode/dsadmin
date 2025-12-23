import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

export const sendPushNotiFormSchema = yup
  .object({
    sound: yup.string().required(),
    en_title:yup.string().required(),
    en_body:yup.string().required(),
    zh_hans_title:yup.string().required(),
    zh_hans_body:yup.string().required(),
    zh_hk_title:yup.string().required(),
    zh_hk_body:yup.string().required(),
  })
  .required();
export type sendPushNotiFormState = yup.InferType<typeof sendPushNotiFormSchema>;


export const getSendPushNotiFormYupResolver = () => yupResolver(sendPushNotiFormSchema);


export const getSendPushNotiDefaultValues = () => {
  return {
    sound:'',
    en_title: '',
    en_body:'',
    zh_hans_title: '',
    zh_hans_body:'',
    zh_hk_title: '',
    zh_hk_body:'',
  };
};
