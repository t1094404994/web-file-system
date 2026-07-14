import { isImageContent, revokeImageContent } from './imageContent'

export function cleanupFileContent(content: unknown): void {
  if (isImageContent(content)) {
    revokeImageContent(content)
  }
}
