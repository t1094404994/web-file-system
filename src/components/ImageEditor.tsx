import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined'
import { Box } from '@mui/material'
import FilerobotImageEditor, { TABS } from 'react-filerobot-image-editor'
import type { ImageFileContent } from '../utils/imageContent'
import { base64ToBlob } from '../utils/imageContent'
import { EditorToolbar } from './EditorToolbar'

interface ImageEditorProps {
  fileName: string
  content: ImageFileContent
  isDirty: boolean
  saving: boolean
  onChange: (content: ImageFileContent) => void
  onSave: () => void
}

export function ImageEditor({
  fileName,
  content,
  isDirty,
  saving,
  onChange,
  onSave,
}: ImageEditorProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <EditorToolbar
        fileName={fileName}
        icon={<ImageOutlinedIcon color="primary" fontSize="small" />}
        isDirty={isDirty}
        saving={saving}
        onSave={onSave}
        hint="在编辑器中完成修改后，点击保存写入本地文件"
      />
      <Box sx={{ flex: 1, minHeight: 0, position: 'relative' }}>
        <FilerobotImageEditor
          source={content.previewUrl}
          annotationsCommon={{ fill: '#1976d2' }}
          tabsIds={[
            TABS.ADJUST,
            TABS.FINETUNE,
            TABS.FILTERS,
            TABS.ANNOTATE,
            TABS.RESIZE,
            TABS.WATERMARK,
          ]}
          defaultTabId={TABS.ADJUST}
          savingPixelRatio={1}
          previewPixelRatio={1}
          onSave={(editedImageObject) => {
            if (!editedImageObject.imageBase64) {
              return
            }
            const blob = base64ToBlob(
              editedImageObject.imageBase64,
              editedImageObject.mimeType || content.mimeType,
            )
            onChange({
              ...content,
              editedBlob: blob,
              mimeType: editedImageObject.mimeType || content.mimeType,
            })
          }}
          onBeforeSave={() => false}
          closeAfterSave={false}
          useBackendTranslations={false}
          translations={{
            save: '应用修改',
            saveAs: '另存为',
          }}
        />
      </Box>
    </Box>
  )
}
