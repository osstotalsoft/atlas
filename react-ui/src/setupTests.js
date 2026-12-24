import { TextDecoder, TextEncoder } from 'util'

// react-router 7 needs these at import time and jsdom does not provide them.
Object.assign(global, { TextDecoder, TextEncoder })
