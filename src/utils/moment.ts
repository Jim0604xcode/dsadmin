import moment from 'moment';
import 'moment/locale/zh-hk';



export const parseToISO = (input: string) => {
  const parsedDate = moment(input);
  const formattedDate = parsedDate.format('YYYY-MM-DD HH:mm:ss');

  return formattedDate;
};
export const parseToISOWithoutTime = (input: string) => {
  const parsedDate = moment(input);
  const formattedDate = parsedDate.format('YYYY-MM-DD');

  return formattedDate;
};