import SaveIcon from '@mui/icons-material/Save'
import { Box, Button, CircularProgress, Typography } from '@mui/material'
import type { ReactNode } from 'react'

interface EditorToolbarProps {
  fileName: string
  icon: ReactNode
  isDirty: boolean
  saving: boolean
  onSave: () => void
  hint?: string
}

export function EditorToolbar({
  fileName,
  icon,
  isDirty,
  saving,
  onSave,
  hint,
}: EditorToolbarProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: 2,
        py: 1.5,
        borderBottom: 1,
        borderColor: 'divider',
        flexShrink: 0,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
        {icon}
        <Typography variant="subtitle1" noWrap>
          {fileName}
        </Typography>
        {isDirty ? (
          <Typography variant="caption" color="warning.main">
            未保存
          </Typography>
        ) : null}
        {hint ? (
          <Typography variant="caption" color="text.secondary" noWrap>
            {hint}
          </Typography>
        ) : null}
      </Box>
      <Button
        variant="contained"
        size="small"
        startIcon={saving ? <CircularProgress size={16} color="inherit" /> : <SaveIcon />}
        disabled={!isDirty || saving}
        onClick={onSave}
      >
        保存
      </Button>
    </Box>
  )
}
