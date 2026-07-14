import FolderOpenIcon from '@mui/icons-material/FolderOpen'
import { Alert, Box, CircularProgress, Paper, Typography } from '@mui/material'
import { lazy, Suspense } from 'react'
import type { OpenFileState } from '../types/fileSystem'
import { isImageContent } from '../utils/imageContent'
import { LazyImageEditor } from './LazyImageEditor'
import { TxtEditor } from './TxtEditor'

const JsonEditor = lazy(() =>
  import('./JsonEditor').then((module) => ({ default: module.JsonEditor })),
)

interface EditorPanelProps {
  openFile: OpenFileState | null
  isDirty: boolean
  saving: boolean
  supportedExtensions: string[]
  onChange: (content: unknown) => void
  onSave: () => void
}

export function EditorPanel({
  openFile,
  isDirty,
  saving,
  supportedExtensions,
  onChange,
  onSave,
}: EditorPanelProps) {
  if (!openFile) {
    return (
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: 2,
          color: 'text.secondary',
          p: 4,
        }}
      >
        <FolderOpenIcon sx={{ fontSize: 64, opacity: 0.4 }} />
        <Typography variant="h6">选择一个文件开始编辑</Typography>
        <Typography variant="body2" align="center">
          当前支持：{supportedExtensions.join('、')}
        </Typography>
        <Alert severity="info" sx={{ maxWidth: 420 }}>
          后续可通过注册新的 FileHandler 扩展更多文件类型。
        </Alert>
      </Box>
    )
  }

  const renderEditor = () => {
    switch (openFile.editorType) {
      case 'json':
        return (
          <Suspense
            fallback={
              <Box
                sx={{
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <CircularProgress />
              </Box>
            }
          >
            <JsonEditor
              fileName={openFile.name}
              content={openFile.content as string}
              isDirty={isDirty}
              saving={saving}
              onChange={onChange}
              onSave={onSave}
            />
          </Suspense>
        )
      case 'image':
        if (!isImageContent(openFile.content)) {
          return <Alert severity="error">图片内容加载失败</Alert>
        }
        return (
          <LazyImageEditor
            fileName={openFile.name}
            content={openFile.content}
            isDirty={isDirty}
            saving={saving}
            onChange={onChange}
            onSave={onSave}
          />
        )
      case 'text':
      default:
        return (
          <TxtEditor
            fileName={openFile.name}
            content={openFile.content as string}
            isDirty={isDirty}
            saving={saving}
            onChange={onChange}
            onSave={onSave}
          />
        )
    }
  }

  return (
    <Paper
      variant="outlined"
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {renderEditor()}
    </Paper>
  )
}
