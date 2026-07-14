import type { EditorType } from './fileHandler'

export type FileNodeKind = 'file' | 'directory'

export interface FileTreeNode {
  id: string
  name: string
  kind: FileNodeKind
  path: string
  handle: FileSystemFileHandle | FileSystemDirectoryHandle
  children?: FileTreeNode[]
}

export interface OpenFileState {
  handle: FileSystemFileHandle
  path: string
  name: string
  content: unknown
  originalContent: unknown
  handlerId: string
  editorType: EditorType
}
