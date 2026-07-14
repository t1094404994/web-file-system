import type { FileHandler } from '../types/fileHandler'
import { getExtension } from '../utils/fileName'

export const txtHandler: FileHandler = {
  id: 'txt',
  label: '文本',
  editorType: 'text',
  extensions: ['.txt'],
  canHandle: (fileName) => getExtension(fileName) === '.txt',
  read: async (handle) => {
    const file = await handle.getFile()
    return file.text()
  },
  write: async (handle, content) => {
    const writable = await handle.createWritable()
    await writable.write(content as string)
    await writable.close()
  },
  isDirty: (content, originalContent) => content !== originalContent,
  afterSave: (content) => content,
}
