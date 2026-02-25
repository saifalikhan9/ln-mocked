'use client'

import {
  Box,
  Card,
  Typography,
  Button,
  List,
  ListItem,
  Avatar,
  Chip,
  CardContent,
  Stack,
  ListItemText,
} from '@mui/material'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'

interface NewsItem {
  id: string
  title: string
  category: string
  time: string
}

const TRENDING_NEWS: NewsItem[] = [
  { id: '1', title: 'Web3 Development is Trending', category: 'Technology', time: '2 hours ago' },
  { id: '2', title: 'UX Design Best Practices', category: 'Design', time: '4 hours ago' },
  { id: '3', title: 'Remote Work Culture Evolution', category: 'Business', time: '6 hours ago' },
  { id: '4', title: 'Artificial Intelligence in 2024', category: 'Technology', time: '8 hours ago' },
]

interface SuggestionItem {
  id: string
  name: string
  role: string
  avatar: string
  isMutual?: number
}

const SUGGESTIONS: SuggestionItem[] = [
  { id: '1', name: 'Alex Rivera', role: 'Backend Engineer', avatar: 'AR', isMutual: 12 },
  { id: '2', name: 'Jordan Lee', role: 'Product Designer', avatar: 'JL', isMutual: 8 },
  { id: '3', name: 'Taylor Brown', role: 'Data Scientist', avatar: 'TB', isMutual: 15 },
]

export default function RightSidebar() {
  return (
    <Stack spacing={2}>
      {/* Trending */}
      <Card>
        <CardContent>
          <Stack direction="row" spacing={1} alignItems="center" mb={2}>
            <TrendingUpIcon />
            <Typography variant="subtitle2">
              Trending Now
            </Typography>
          </Stack>

          <List disablePadding>
            {TRENDING_NEWS.map((item) => (
              <ListItem key={item.id} divider>
                <ListItemText
                  primary={
                    <Typography variant="body2">
                      {item.title}
                    </Typography>
                  }
                  secondary={
                    <>
                      <Typography variant="caption" component="span">
                        {item.category}
                      </Typography>
                      {' • '}
                      <Typography variant="caption" component="span">
                        {item.time}
                      </Typography>
                    </>
                  }
                />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      {/* Suggestions */}
      <Card>
        <CardContent>
          <Typography variant="subtitle2" mb={2}>
            People You May Know
          </Typography>

          <List disablePadding>
            {SUGGESTIONS.map((person) => (
              <ListItem key={person.id} divider>
                <Stack spacing={1} width="100%">
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Avatar>{person.avatar}</Avatar>

                    <Box>
                      <Typography variant="body2">
                        {person.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {person.role}
                      </Typography>
                    </Box>
                  </Stack>

                  {person.isMutual && (
                    <Chip
                      label={`${person.isMutual} mutual connections`}
                      size="small"
                    />
                  )}

                  <Stack direction="row" spacing={1}>
                    <Button variant="outlined" size="small" fullWidth>
                      Connect
                    </Button>
                    <Button size="small" fullWidth>
                      Dismiss
                    </Button>
                  </Stack>
                </Stack>
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      {/* Footer */}
      <Card>
        <CardContent>
          <Stack
            direction="row"
            flexWrap="wrap"
            spacing={1}
            justifyContent="center"
          >
            {[
              'About',
              'Accessibility',
              'Help Center',
              'Privacy & Terms',
              'Ad Choices',
              'Advertising',
              'Business Services',
            ].map((link) => (
              <Typography key={link} variant="caption">
                {link}
              </Typography>
            ))}
          </Stack>

          <Typography
            variant="caption"
            display="block"
            textAlign="center"
            mt={2}
          >
            © 2024 LinkedIn Clone. All rights reserved.
          </Typography>
        </CardContent>
      </Card>
    </Stack>
  )
}