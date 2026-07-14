import FolderOpenIcon from '@mui/icons-material/FolderOpen'
import {
  Alert,
  AppBar,
  Box,
  Button,
  CircularProgress,
  Snackbar,
  Toolbar,
  Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { getSupportedExtensions } from '../handlers'
import { useFileEditor } from '../hooks/useFileEditor'
import { EditorPanel } from './EditorPanel'
import { FileTree } from './FileTree'

export function FileExplorer() {
  const {
    rootHandle,
    tree,
    openFile,
    selectedPath,
    loading,
    saving,
    error,
    isDirty,
    setError,
    handleOpenDirectory,
    handleOpenFile,
    handleContentChange,
    handleSave,
  } = useFileEditor()

  const [showError, setShowError] = useState(false)

  useEffect(() => {
    setShowError(Boolean(error))
  }, [error])

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <AppBar position="static" elevation={1}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            本地文件编辑器
          </Typography>
          <Button
            color="inherit"
            startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <FolderOpenIcon />}
            onClick={handleOpenDirectory}
            disabled={loading}
          >
            {rootHandle ? '切换文件夹' : '打开文件夹'}
          </Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Box
          sx={{
            width: 300,
            borderRight: 1,
            borderColor: 'divider',
            display: 'flex',
            flexDirection: 'column',
            bgcolor: 'background.paper',
          }}
        >
          <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
            <Typography variant="subtitle2" color="text.secondary">
              {rootHandle ? rootHandle.name : '未选择文件夹'}
            </Typography>
          </Box>

          <Box sx={{ flex: 1, overflow: 'auto' }}>
            {rootHandle ? (
              <FileTree
                nodes={tree}
                selectedPath={selectedPath}
                onSelectFile={handleOpenFile}
              />
            ) : (
              <Box sx={{ p: 2 }}>
                <Alert severity="info">点击右上角「打开文件夹」选择本地目录。</Alert>
              </Box>
            )}
          </Box>
        </Box>

        <Box sx={{ flex: 1, overflow: 'hidden', p: 2 }}>
          <EditorPanel
            openFile={openFile}
            isDirty={isDirty}
            saving={saving}
            supportedExtensions={getSupportedExtensions()}
            onChange={handleContentChange}
            onSave={handleSave}
          />
        </Box>
      </Box>

      <Snackbar
        open={showError}
        autoHideDuration={5000}
        onClose={() => {
          setShowError(false)
          setError(null)
        }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity="warning"
          onClose={() => {
            setShowError(false)
            setError(null)
          }}
          sx={{ width: '100%' }}
        >
          {error}
        </Alert>
      </Snackbar>
    </Box>
  )
}
