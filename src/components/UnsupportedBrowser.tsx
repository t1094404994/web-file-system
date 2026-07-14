import BlockIcon from '@mui/icons-material/Block'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import { Alert, Container, Paper, Typography } from '@mui/material'

export function UnsupportedBrowser() {
  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper elevation={2} sx={{ p: 4, textAlign: 'center' }}>
        <BlockIcon color="error" sx={{ fontSize: 64, mb: 2 }} />
        <Typography variant="h5" gutterBottom>
          浏览器不支持
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          当前浏览器不支持 File System Access API，无法打开本地文件夹进行编辑。
        </Typography>
        <Alert severity="info" icon={<InfoOutlinedIcon />} sx={{ textAlign: 'left' }}>
          请使用 Chrome、Edge 或其他基于 Chromium 的浏览器，并确保通过 HTTPS 或 localhost 访问。
        </Alert>
      </Paper>
    </Container>
  )
}
