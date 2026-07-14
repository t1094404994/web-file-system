import DataObjectOutlinedIcon from '@mui/icons-material/DataObjectOutlined'
import { Box, CircularProgress } from '@mui/material'
import { lazy, Suspense } from 'react'
import { EditorToolbar } from './EditorToolbar'

const MonacoEditor = lazy(() => import('@monaco-editor/react'))

interface JsonEditorProps {
  fileName: string
  content: string
  isDirty: boolean
  saving: boolean
  onChange: (content: string) => void
  onSave: () => void
}

export function JsonEditor({
  fileName,
  content,
  isDirty,
  saving,
  onChange,
  onSave,
}: JsonEditorProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <EditorToolbar
        fileName={fileName}
        icon={<DataObjectOutlinedIcon color="primary" fontSize="small" />}
        isDirty={isDirty}
        saving={saving}
        onSave={onSave}
        hint="JSON"
      />
      <Box sx={{ flex: 1, minHeight: 0 }}>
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
          <MonacoEditor
            language="json"
            value={content}
            theme="vs-light"
            onChange={(value) => onChange(value ?? '')}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 2,
              formatOnPaste: true,
              formatOnType: true,
            }}
          />
        </Suspense>
      </Box>
    </Box>
  )
}
