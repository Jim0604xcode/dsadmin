import * as yup from 'yup';
export enum ApprovalStatusType {
  ACTIVE = 'ACTIVE',
  DEAD = 'DEAD',
  VERIFY = 'VERIFY',
  APPROVAL = 'APPROVAL',
  REJECT = 'REJECT',
  
}

export const approvalFormSchema = yup
  .object({
    id: yup.number().required(),
    approval_status:yup
      .mixed<ApprovalStatusType>()
      .oneOf(Object.values(ApprovalStatusType)).required(),
    approval_comments: yup.string().required(),
    approved_at:yup.string().required(),
    
  })
  .required();
export type approvalFormState = yup.InferType<typeof approvalFormSchema>;


