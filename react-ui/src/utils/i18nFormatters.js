import moment from 'moment'

// Custom formats used by the translation files, e.g. "{{date, intlDate}}".
// i18next 26 removed the single `interpolation.format` callback, so each format is registered by name.
const formatDate = pattern => value => (value && moment(value).isValid() ? moment(value).format(pattern) : '')

const formatNumber = options => (value, lng) => new Intl.NumberFormat(lng, options).format(value)

const withRange = formatRange => value =>
  value && moment(value.start).isValid() ? formatRange(moment(value.start), moment(value.end)) : ''

export const formatters = {
  uppercase: value => value.toUpperCase(),
  intlDate: formatDate('L'),
  intlLongDate: formatDate('LLLL'),
  intlTimeFromX: withRange((start, end) => end.from(start, true)),
  intlHoursFromX: withRange((start, end) => {
    const span = moment.duration(end - start)
    return `${parseInt(span.asHours(), 10)}h ${parseInt(span.asMinutes() % 60, 10)}m`
  }),
  intlNumber: formatNumber(),
  intlDecimal: formatNumber({ minimumFractionDigits: 2 }),
  intlDecimal2: formatNumber({ minimumFractionDigits: 2, maximumFractionDigits: 2 }),
  // Explicit pattern: t('DATE_FORMAT', { date: { value, format: 'DD-MM-YYYY' } }). Anything else is shown as is.
  format: value => {
    if (!value?.format) return value
    return value.value && moment(value).isValid() ? moment(value.value).format(value.format) : ''
  }
}

export const registerFormatters = i18n =>
  Object.entries(formatters).forEach(([name, formatter]) => i18n.services.formatter.add(name, formatter))
