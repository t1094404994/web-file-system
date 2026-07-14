export type EditorType = 'text' | 'json' | 'image'

export interface FileHandler {
  id: string
  label: string
  editorType: EditorType
  extensions: string[]
  canHandle: (fileName: string) => boolean
  read: (handle: FileSystemFileHandle) => Promise<unknown>
  write: (handle: FileSystemFileHandle, content: unknown) => Promise<void>
  isDirty: (content: unknown, originalContent: unknown) => boolean
  afterSave: (content: unknown) => unknown
}
