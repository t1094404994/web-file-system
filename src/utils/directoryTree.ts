import type { FileTreeNode } from '../types/fileSystem'

export async function buildDirectoryTree(
  dirHandle: FileSystemDirectoryHandle,
  parentPath = '',
): Promise<FileTreeNode[]> {
  const nodes: FileTreeNode[] = []

  for await (const [name, handle] of dirHandle.entries()) {
    const path = parentPath ? `${parentPath}/${name}` : name

    if (handle.kind === 'directory') {
      const children = await buildDirectoryTree(handle, path)
      nodes.push({
        id: path,
        name,
        kind: 'directory',
        path,
        handle,
        children,
      })
    } else {
      nodes.push({
        id: path,
        name,
        kind: 'file',
        path,
        handle,
      })
    }
  }

  return nodes.sort((a, b) => {
    if (a.kind !== b.kind) {
      return a.kind === 'directory' ? -1 : 1
    }
    return a.name.localeCompare(b.name, 'zh-CN')
  })
}
