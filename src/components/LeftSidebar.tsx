'use client'

import {
  Box,
  Card,
  Avatar,
  Typography,
  Button,
  Divider,
  List,
  ListItemButton,
  Stack,
} from '@mui/material'
import ViewWeekIcon from '@mui/icons-material/ViewWeek'

export default function LeftSidebar() {
  return (
    <Stack spacing={2}>
      {/* Profile Card */}
      <Card>
        <Box sx={{ p: 3, textAlign: 'center' }}>
          <Avatar sx={{ mx: 'auto', mb: 2 }}>
            JD
          </Avatar>

          <Typography variant="h6">
            John Doe
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={2}>
            Product Designer at Tech Co
          </Typography>

          <Button variant="contained" fullWidth>
            View Profile
          </Button>
        </Box>
      </Card>

      {/* Stats Card */}
      <Card>
        <List disablePadding>
          <ListItemButton>
            <ViewWeekIcon sx={{ mr: 1 }} />
            <Typography variant="body2" sx={{ flex: 1 }}>
              Connections
            </Typography>
            <Typography variant="body2">
              847
            </Typography>
          </ListItemButton>

          <Divider />

          <ListItemButton>
            <ViewWeekIcon sx={{ mr: 1 }} />
            <Typography variant="body2" sx={{ flex: 1 }}>
              Profile Views
            </Typography>
            <Typography variant="body2">
              2,430
            </Typography>
          </ListItemButton>
        </List>
      </Card>

      {/* Navigation Card */}
      <Card>
        <List disablePadding>
          <ListItemButton>
            <Typography variant="body2">Bookmarks</Typography>
          </ListItemButton>
          <ListItemButton>
            <Typography variant="body2">My Items</Typography>
          </ListItemButton>
          <ListItemButton>
            <Typography variant="body2">Drafts</Typography>
          </ListItemButton>
        </List>
      </Card>
    </Stack>
  )
}