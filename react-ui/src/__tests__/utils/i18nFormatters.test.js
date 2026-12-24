import i18next from 'i18next'
import { registerFormatters } from 'utils/i18nFormatters'
import en from '../../../public/static/locales/en/translations.json'

describe('i18n formatters', () => {
  const i18n = i18next.createInstance()
  const start = new Date(2024, 2, 5, 14, 30, 15)
  const end = new Date(2024, 2, 6, 16, 45, 15)

  beforeAll(async () => {
    await i18n.init({ lng: 'en', resources: { en: { translations: en } }, defaultNS: 'translations', interpolation: { escapeValue: false } })
    registerFormatters(i18n)
  })

  it.each([
    ['DATE', { date: start }, '03/05/2024'],
    ['DATE', { date: null }, ''],
    ['LONG_DATE', { date: start }, 'Tuesday, March 5, 2024 2:30 PM'],
    ['DATE_FORMAT', { date: { value: start, format: 'DD-MM-YYYY HH:mm:ss' } }, '05-03-2024 14:30:15'],
    ['DATE_FORMAT', { date: { value: undefined, format: 'DD-MM-YYYY' } }, ''],
    ['DATE_FORMAT', { date: '-' }, '-'],
    ['TIME_FROM_X', { date: { start, end } }, 'a day'],
    ['H_FROM_X', { date: { start, end } }, '26h 15m'],
    ['NUMBER', { number: 1234567.891 }, '1,234,567.891'],
    ['DECIMAL', { number: 1234.5 }, '1,234.50'],
    ['DECIMAL2', { number: 1234.567 }, '1,234.57']
  ])('should format %s with %j', (key, options, expected) => {
    expect(i18n.t(key, options)).toBe(expected)
  })
})
