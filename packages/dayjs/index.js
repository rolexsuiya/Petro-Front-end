/* eslint-disable no-unused-vars */
import moment from 'moment';

export function getDateFormat(date, format) {
  return moment(date).format(format ?? 'YYYY-MM-DD');
}

export function getDateFormatToString(date, format) {
  return moment(date)
    .format(format ?? 'lll')
    .toString();
}

export function getMomentWithOutDate() {
  return moment();
}

export function getDate(date) {
  return moment(date);
}

export function getStartOfWeek(type) {
  return type === 'last'
    ? moment().subtract(1, 'week').startOf('week').format('YYYY-MM-DD')
    : moment().startOf('week').format('YYYY-MM-DD');
}

export function getEndOfWeek(type) {
  return type === 'last'
    ? moment().subtract(1, 'week').endOf('week').format('YYYY-MM-DD')
    : moment().endOf('week').format('YYYY-MM-DD');
}

export function getStartOfMonth(type) {
  return type === 'last'
    ? moment().subtract(1, 'months').startOf('month').format('YYYY-MM-DD')
    : moment().startOf('month').format('YYYY-MM-DD');
}

export function getEndOfMonth(type) {
  return type === 'last'
    ? moment().subtract(1, 'months').endOf('month').format('YYYY-MM-DD')
    : moment().endOf('month').format('YYYY-MM-DD');
}

export function getStartOfYear(type) {
  return type === 'last'
    ? moment().subtract(1, 'year').startOf('year').format('YYYY-MM-DD')
    : moment().startOf('year').format('YYYY-MM-DD');
}

export function getEndOfYear(type) {
  return type === 'last'
    ? moment().subtract(1, 'year').endOf('year').format('YYYY-MM-DD')
    : moment().endOf('year').format('YYYY-MM-DD');
}
