'use client'

import {
  AppBar,
  Toolbar,
  TextField,
  IconButton,
  Avatar,
  Box,
  InputAdornment,
  Typography,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import NotificationsIcon from '@mui/icons-material/Notifications'
import MessageIcon from '@mui/icons-material/Message'
import { useColorScheme } from '@mui/material/styles'
import { DarkMode, LightMode } from '@mui/icons-material'

export default function Header() {
    const { mode, setMode } = useColorScheme()
  return (
    <AppBar position="sticky" elevation={0}>
      <Toolbar sx={{ gap: 2 }}>
        {/* Logo */}
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          in
        </Typography>

        {/* Search */}
        <TextField
          placeholder="Search"
          size="small"
          fullWidth
          sx={{ maxWidth: 300 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
            htmlInput: {
              'aria-label': 'Search',
            },
          }}
        />

        {/* Right */}
        <Box sx={{ display: 'flex', gap: 1, ml: 'auto' }}>
        <IconButton
      aria-label="Toggle theme"
      onClick={() =>
        setMode(mode === 'light' ? 'dark' : 'light')
      }
    >
      {mode === 'light'
        ? <DarkMode />
        : <LightMode />}
    </IconButton>
          <IconButton size="small" aria-label="Notifications">
            <NotificationsIcon fontSize="small" />
          </IconButton>

          <IconButton size="small" aria-label="Messages">
            <MessageIcon fontSize="small" />
          </IconButton>

          <Avatar sx={{ width: 32, height: 32 }}>
            JD
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  )
}