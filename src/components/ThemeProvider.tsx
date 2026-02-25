'use client'

import { CssBaseline, ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material'

const theme = createTheme({
    colorSchemes: { dark: true }
  })

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
    return (
        <MuiThemeProvider theme={theme} defaultMode='system'>
            <CssBaseline />
            {children}
        </MuiThemeProvider>
    )
}
