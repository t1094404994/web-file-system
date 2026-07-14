import { useCallback, useEffect, useState } from 'react'
import { getFileHandler } from '../handlers'
import type { FileTreeNode, OpenFileState } from '../types/fileSystem'
import { buildDirectoryTree } from '../utils/directoryTree'
import { cleanupFileContent } from '../utils/fileContent'
import { openDirectory, verifyPermission } from '../utils/fileSystemAccess'

export function useFileEditor() {
  const [rootHandle, setRootHandle] = useState<FileSystemDirectoryHandle | null>(null)
  const [tree, setTree] = useState<FileTreeNode[]>([])
  const [openFile, setOpenFile] = useState<OpenFileState | null>(null)
  const [selectedPath, setSelectedPath] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    return () => {
      if (openFile) {
        cleanupFileContent(openFile.content)
      }
    }
  }, [openFile])

  const loadDirectory = useCallback(async (dirHandle: FileSystemDirectoryHandle) => {
    setLoading(true)
    setError(null)

    try {
      const hasPermission = await verifyPermission(dirHandle, 'readwrite')
      if (!hasPermission) {
        setError('未获得文件夹访问权限')
        return
      }

      const nextTree = await buildDirectoryTree(dirHandle)
      setRootHandle(dirHandle)
      setTree(nextTree)
      setOpenFile((current) => {
        if (current) {
          cleanupFileContent(current.content)
        }
        return null
      })
      setSelectedPath(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载文件夹失败')
    } finally {
      setLoading(false)
    }
  }, [])

  const handleOpenDirectory = useCallback(async () => {
    setError(null)
    const dirHandle = await openDirectory()
    if (!dirHandle) {
      return
    }
    await loadDirectory(dirHandle)
  }, [loadDirectory])

  const handleOpenFile = useCallback(async (node: FileTreeNode) => {
    if (node.kind !== 'file') {
      return
    }

    const handler = getFileHandler(node.name)
    if (!handler) {
      setSelectedPath(node.path)
      setOpenFile((current) => {
        if (current) {
          cleanupFileContent(current.content)
        }
        return null
      })
      setError(`暂不支持编辑此文件类型：${node.name}`)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const fileHandle = node.handle as FileSystemFileHandle
      const hasPermission = await verifyPermission(fileHandle, 'readwrite')
      if (!hasPermission) {
        setError('未获得文件访问权限')
        return
      }

      const content = await handler.read(fileHandle)
      setOpenFile((current) => {
        if (current) {
          cleanupFileContent(current.content)
        }
        return {
          handle: fileHandle,
          path: node.path,
          name: node.name,
          content,
          originalContent: content,
          handlerId: handler.id,
          editorType: handler.editorType,
        }
      })
      setSelectedPath(node.path)
    } catch (err) {
      setError(err instanceof Error ? err.message : '打开文件失败')
    } finally {
      setLoading(false)
    }
  }, [])

  const handleContentChange = useCallback((content: unknown) => {
    setOpenFile((current: OpenFileState | null) =>
      current ? { ...current, content } : current,
    )
  }, [])

  const handleSave = useCallback(async () => {
    if (!openFile) {
      return
    }

    const handler = getFileHandler(openFile.name)
    if (!handler) {
      setError('找不到对应的文件处理器')
      return
    }

    setSaving(true)
    setError(null)

    try {
      const hasPermission = await verifyPermission(openFile.handle, 'readwrite')
      if (!hasPermission) {
        setError('未获得文件写入权限')
        return
      }

      await handler.write(openFile.handle, openFile.content)
      const savedContent = handler.afterSave(openFile.content)
      setOpenFile((current: OpenFileState | null) =>
        current
          ? {
              ...current,
              content: savedContent,
              originalContent: savedContent,
            }
          : current,
      )
    } catch (err) {
      if (err instanceof SyntaxError) {
        setError('JSON 格式无效，请修正后再保存')
        return
      }
      setError(err instanceof Error ? err.message : '保存文件失败')
    } finally {
      setSaving(false)
    }
  }, [openFile])

  const handler = openFile ? getFileHandler(openFile.name) : undefined
  const isDirty = handler
    ? handler.isDirty(openFile!.content, openFile!.originalContent)
    : false

  return {
    rootHandle,
    tree,
    openFile,
    selectedPath,
    loading,
    saving,
    error,
    isDirty,
    setError,
    handleOpenDirectory,
    handleOpenFile,
    handleContentChange,
    handleSave,
  }
}
