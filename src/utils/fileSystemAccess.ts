export function isFileSystemAccessSupported(): boolean {
  return (
    typeof window.showDirectoryPicker === 'function' &&
    typeof window.showOpenFilePicker === 'function'
  )
}

export async function verifyPermission(
  handle: FileSystemHandle,
  mode: FileSystemPermissionMode = 'readwrite',
): Promise<boolean> {
  const options: FileSystemHandlePermissionDescriptor = { mode }

  if ((await handle.queryPermission(options)) === 'granted') {
    return true
  }

  return (await handle.requestPermission(options)) === 'granted'
}

export async function openDirectory(): Promise<FileSystemDirectoryHandle | null> {
  try {
    return await window.showDirectoryPicker({ mode: 'readwrite' })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      return null
    }
    throw error
  }
}
