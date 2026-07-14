import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import FolderIcon from '@mui/icons-material/Folder'
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile'
import {
  Box,
  Collapse,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material'
import { useState } from 'react'
import { getFileHandler } from '../handlers'
import type { FileTreeNode } from '../types/fileSystem'

interface FileTreeProps {
  nodes: FileTreeNode[]
  selectedPath: string | null
  onSelectFile: (node: FileTreeNode) => void
}

interface TreeNodeProps {
  node: FileTreeNode
  depth: number
  selectedPath: string | null
  onSelectFile: (node: FileTreeNode) => void
}

function TreeNode({ node, depth, selectedPath, onSelectFile }: TreeNodeProps) {
  const [expanded, setExpanded] = useState(depth < 2)
  const isDirectory = node.kind === 'directory'
  const isSelected = selectedPath === node.path
  const isSupported = isDirectory || Boolean(getFileHandler(node.name))

  const handleClick = () => {
    if (isDirectory) {
      setExpanded((value: boolean) => !value)
      return
    }
    onSelectFile(node)
  }

  return (
    <>
      <ListItemButton
        selected={isSelected}
        onClick={handleClick}
        sx={{
          pl: 2 + depth * 2,
          opacity: isSupported ? 1 : 0.5,
        }}
      >
        <ListItemIcon sx={{ minWidth: 32 }}>
          {isDirectory ? (
            expanded ? <ExpandMoreIcon fontSize="small" /> : <ChevronRightIcon fontSize="small" />
          ) : (
            <InsertDriveFileIcon fontSize="small" color={isSupported ? 'primary' : 'disabled'} />
          )}
        </ListItemIcon>
        <ListItemIcon sx={{ minWidth: 32 }}>
          {isDirectory ? <FolderIcon fontSize="small" /> : null}
        </ListItemIcon>
        <ListItemText
          primary={node.name}
          slotProps={{
            primary: {
              noWrap: true,
              variant: 'body2',
            },
          }}
        />
      </ListItemButton>

      {isDirectory && node.children ? (
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <List disablePadding>
            {node.children.map((child) => (
              <TreeNode
                key={child.id}
                node={child}
                depth={depth + 1}
                selectedPath={selectedPath}
                onSelectFile={onSelectFile}
              />
            ))}
          </List>
        </Collapse>
      ) : null}
    </>
  )
}

export function FileTree({ nodes, selectedPath, onSelectFile }: FileTreeProps) {
  if (nodes.length === 0) {
    return (
      <Box sx={{ p: 2 }}>
        <Typography variant="body2" color="text.secondary">
          文件夹为空
        </Typography>
      </Box>
    )
  }

  return (
    <List dense disablePadding>
      {nodes.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          depth={0}
          selectedPath={selectedPath}
          onSelectFile={onSelectFile}
        />
      ))}
    </List>
  )
}
