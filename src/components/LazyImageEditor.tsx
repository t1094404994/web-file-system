import { Box, CircularProgress } from '@mui/material'
import { lazy, Suspense } from 'react'
import type { ImageFileContent } from '../utils/imageContent'

const ImageEditor = lazy(() =>
  import('./ImageEditor').then((module) => ({ default: module.ImageEditor })),
)

interface LazyImageEditorProps {
  fileName: string
  content: ImageFileContent
  isDirty: boolean
  saving: boolean
  onChange: (content: ImageFileContent) => void
  onSave: () => void
}

export function LazyImageEditor(props: LazyImageEditorProps) {
  return (
    <Suspense
      fallback={
        <Box
          sx={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          <CircularProgress />
          <Box component="span" sx={{ color: 'text.secondary', fontSize: 14 }}>
            正在加载图片编辑器...
          </Box>
        </Box>
      }
    >
      <ImageEditor {...props} />
    </Suspense>
  )
}
