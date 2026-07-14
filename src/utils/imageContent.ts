export interface ImageFileContent {
  kind: 'image'
  blob: Blob
  previewUrl: string
  mimeType: string
  editedBlob: Blob | null
}

export function createImageContent(file: File): ImageFileContent {
  return {
    kind: 'image',
    blob: file,
    previewUrl: URL.createObjectURL(file),
    mimeType: file.type || 'application/octet-stream',
    editedBlob: null,
  }
}

export function revokeImageContent(content: ImageFileContent): void {
  URL.revokeObjectURL(content.previewUrl)
}

export function isImageContent(content: unknown): content is ImageFileContent {
  return (
    typeof content === 'object' &&
    content !== null &&
    'kind' in content &&
    (content as ImageFileContent).kind === 'image'
  )
}

export function normalizeImageContent(content: ImageFileContent): ImageFileContent {
  const savedBlob = content.editedBlob ?? content.blob
  revokeImageContent(content)
  return {
    kind: 'image',
    blob: savedBlob,
    previewUrl: URL.createObjectURL(savedBlob),
    mimeType: content.mimeType,
    editedBlob: null,
  }
}

export function base64ToBlob(base64: string, mimeType: string): Blob {
  const data = base64.includes(',') ? base64.split(',')[1]! : base64
  const bytes = atob(data)
  const buffer = new Uint8Array(bytes.length)
  for (let index = 0; index < bytes.length; index += 1) {
    buffer[index] = bytes.charCodeAt(index)
  }
  return new Blob([buffer], { type: mimeType })
}
