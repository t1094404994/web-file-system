import type { FileHandler } from '../types/fileHandler'
import {
  createImageContent,
  isImageContent,
  normalizeImageContent,
} from '../utils/imageContent'
import { getExtension } from '../utils/fileName'

const IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp']

export const imageHandler: FileHandler = {
  id: 'image',
  label: '图片',
  editorType: 'image',
  extensions: IMAGE_EXTENSIONS,
  canHandle: (fileName) => IMAGE_EXTENSIONS.includes(getExtension(fileName)),
  read: async (handle) => {
    const file = await handle.getFile()
    return createImageContent(file)
  },
  write: async (handle, content) => {
    if (!isImageContent(content)) {
      throw new Error('无效的图片内容')
    }
    const blob = content.editedBlob ?? content.blob
    const writable = await handle.createWritable()
    await writable.write(blob)
    await writable.close()
  },
  isDirty: (content) => isImageContent(content) && content.editedBlob !== null,
  afterSave: (content) => {
    if (!isImageContent(content)) {
      return content
    }
    return normalizeImageContent(content)
  },
}
