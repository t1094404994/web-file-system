import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import { Box, TextField } from '@mui/material'
import { EditorToolbar } from './EditorToolbar'

interface TxtEditorProps {
  fileName: string
  content: string
  isDirty: boolean
  saving: boolean
  onChange: (content: string) => void
  onSave: () => void
}

export function TxtEditor({
  fileName,
  content,
  isDirty,
  saving,
  onChange,
  onSave,
}: TxtEditorProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <EditorToolbar
        fileName={fileName}
        icon={<DescriptionOutlinedIcon color="primary" fontSize="small" />}
        isDirty={isDirty}
        saving={saving}
        onSave={onSave}
      />
      <TextField
        multiline
        fullWidth
        value={content}
        onChange={(event) => onChange(event.target.value)}
        placeholder="在此编辑文本内容..."
        sx={{
          flex: 1,
          '& .MuiInputBase-root': {
            height: '100%',
            alignItems: 'stretch',
            borderRadius: 0,
          },
          '& .MuiInputBase-input': {
            height: '100% !important',
            overflow: 'auto !important',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
            fontSize: 14,
            lineHeight: 1.6,
          },
          '& fieldset': {
            border: 'none',
          },
        }}
      />
    </Box>
  )
}
