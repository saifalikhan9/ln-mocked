import CenterFeed from '@/src/components/CenterFeed'
import Header from '@/src/components/Header'
import LeftSidebar from '@/src/components/LeftSidebar'
import RightSidebar from '@/src/components/RightSidebar'
import { Box, Container, Grid } from '@mui/material'

export default function Home() {
  return (
    <Box sx={{ minHeight: '100vh' }}>

      <Header />

      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 3 }}>
            <Box sx={{ position: 'sticky', top: 80 }}>
              <LeftSidebar />
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <CenterFeed />
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <Box sx={{ position: 'sticky', top: 80 }}>
              <RightSidebar />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}