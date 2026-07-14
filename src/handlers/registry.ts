import type { FileHandler } from '../types/fileHandler'

const handlers: FileHandler[] = []

export function registerFileHandler(handler: FileHandler): void {
  const exists = handlers.some((item) => item.id === handler.id)
  if (exists) {
    throw new Error(`File handler "${handler.id}" is already registered`)
  }
  handlers.push(handler)
}

export function getFileHandler(fileName: string): FileHandler | undefined {
  return handlers.find((handler) => handler.canHandle(fileName))
}

export function getRegisteredHandlers(): FileHandler[] {
  return [...handlers]
}

export function getSupportedExtensions(): string[] {
  return handlers.flatMap((handler) => handler.extensions)
}
