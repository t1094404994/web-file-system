import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { FileExplorer } from './components/FileExplorer'
import { UnsupportedBrowser } from './components/UnsupportedBrowser'
import { isFileSystemAccessSupported } from './utils/fileSystemAccess'
import './handlers'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
  },
})

function App() {
  if (!isFileSystemAccessSupported()) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <UnsupportedBrowser />
      </ThemeProvider>
    )
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <FileExplorer />
    </ThemeProvider>
  )
}

export default App
