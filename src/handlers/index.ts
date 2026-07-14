import { registerFileHandler } from './registry'
import { imageHandler } from './imageHandler'
import { jsonHandler } from './jsonHandler'
import { txtHandler } from './txtHandler'

registerFileHandler(txtHandler)
registerFileHandler(jsonHandler)
registerFileHandler(imageHandler)

export { getFileHandler, getRegisteredHandlers, getSupportedExtensions } from './registry'
export { imageHandler } from './imageHandler'
export { jsonHandler } from './jsonHandler'
export { txtHandler } from './txtHandler'
