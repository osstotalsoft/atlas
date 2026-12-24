import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import Backend from 'i18next-http-backend'
import LanguageDetector from 'i18next-browser-languagedetector'
import moment from 'moment'
import { registerFormatters } from './i18nFormatters'

import 'moment/locale/ro.js'

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init(
    {
      fallbackLng: 'en',

      // have a common namespace used around the full app
      ns: ['translations'],
      defaultNS: 'translations',

      debug: false,

      react: {
        useSuspense: true,
        usePureComponent: true
      },

      backend: {
        loadPath: '/static/locales/{{lng}}/{{ns}}.json'
      }
    },
    () => {
      let currentLang = i18n.language
      if (!currentLang || !currentLang.startsWith('ro')) {
        i18n.changeLanguage('en')
      } else {
        i18n.changeLanguage('ro')
      }
    }
  )

registerFormatters(i18n)

i18n.on('languageChanged', function (lng) {
  moment.locale(lng)
})

export default i18n
