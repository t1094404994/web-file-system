import type { FileHandler } from '../types/fileHandler'
import { getExtension } from '../utils/fileName'

export const jsonHandler: FileHandler = {
  id: 'json',
  label: 'JSON',
  editorType: 'json',
  extensions: ['.json'],
  canHandle: (fileName) => getExtension(fileName) === '.json',
  read: async (handle) => {
    const file = await handle.getFile()
    const text = await file.text()
    try {
      return JSON.stringify(JSON.parse(text), null, 2)
    } catch {
      return text
    }
  },
  write: async (handle, content) => {
    const text = content as string
    JSON.parse(text)
    const writable = await handle.createWritable()
    await writable.write(text)
    await writable.close()
  },
  isDirty: (content, originalContent) => content !== originalContent,
  afterSave: (content) => content,
}
