'use client'

import {
  Box,
  Card,
  Avatar,
  TextField,
  Button,
  Typography,
  IconButton,
  Divider,
  CardContent,
  Stack,
} from '@mui/material'
import ImageIcon from '@mui/icons-material/Image'
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import FavoriteIcon from '@mui/icons-material/Favorite'
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline'
import ShareIcon from '@mui/icons-material/Share'
import { useState } from 'react'

interface Post {
  id: string
  author: string
  role: string
  avatar: string
  timestamp: string
  content: string
  likes: number
  liked?: boolean
}

const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    author: 'Sarah Anderson',
    role: 'UX Designer at Creative Studio',
    avatar: 'SA',
    timestamp: '2 hours ago',
    content:
      'Just launched our new design system! Excited to share what our team has been working on for the past few months.',
    likes: 234,
    liked: false,
  },
  {
    id: '2',
    author: 'Mike Chen',
    role: 'Software Engineer at Tech Corp',
    avatar: 'MC',
    timestamp: '4 hours ago',
    content:
      'Had an amazing conversation about the future of AI in software development. The possibilities are endless!',
    likes: 567,
    liked: false,
  },
  {
    id: '3',
    author: 'Emma Wilson',
    role: 'Product Manager at StartUp Inc',
    avatar: 'EW',
    timestamp: '6 hours ago',
    content:
      "Celebrating our product launch today! Thank you to the entire team who made this possible. Here's to new beginnings!",
    likes: 892,
    liked: true,
  },
]

export default function CenterFeed() {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS)

  const toggleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              liked: !p.liked,
              likes: p.liked ? p.likes - 1 : p.likes + 1,
            }
          : p
      )
    )
  }

  return (
    <Stack spacing={2}>
      {/* Create Post */}
      <Card>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar>JD</Avatar>
            <TextField
              fullWidth
              placeholder="Start a post, try writing with AI"
              size="small"
            />
          </Stack>

          <Divider sx={{ my: 2 }} />

          <Stack direction="row" justifyContent="space-around">
            <Button startIcon={<ImageIcon />}>Image</Button>
            <Button startIcon={<EmojiEmotionsIcon />}>Idea</Button>
            <Button startIcon={<ShareIcon />}>Document</Button>
          </Stack>
        </CardContent>
      </Card>

      {/* Posts */}
      {posts.map((post) => (
        <Card key={post.id}>
          <CardContent>
            <Stack direction="row" spacing={2} mb={2}>
              <Avatar>{post.avatar}</Avatar>

              <Box>
                <Typography variant="subtitle2">{post.author}</Typography>
                <Typography variant="caption" display="block">
                  {post.role}
                </Typography>
                <Typography variant="caption">{post.timestamp}</Typography>
              </Box>
            </Stack>

            <Typography variant="body2" mb={2}>
              {post.content}
            </Typography>

            <Divider />

            <Stack
              direction="row"
              justifyContent="space-between"
              py={1}
            >
              <Typography variant="caption">
                {post.likes} likes
              </Typography>
              <Stack direction="row" spacing={2}>
                <Typography variant="caption">23 comments</Typography>
                <Typography variant="caption">5 shares</Typography>
              </Stack>
            </Stack>

            <Divider />

            <Stack direction="row" justifyContent="space-around">
              <IconButton
                size="small"
                onClick={() => toggleLike(post.id)}
                aria-label="Like"
              >
                {post.liked ? (
                  <FavoriteIcon fontSize="small" />
                ) : (
                  <FavoriteBorderIcon fontSize="small" />
                )}
              </IconButton>

              <IconButton size="small" aria-label="Comment">
                <ChatBubbleOutlineIcon fontSize="small" />
              </IconButton>

              <IconButton size="small" aria-label="Share">
                <ShareIcon fontSize="small" />
              </IconButton>
            </Stack>
          </CardContent>
        </Card>
      ))}
    </Stack>
  )
}