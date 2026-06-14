import express from 'express'
import Post from '../models/Post.js'
import protect from '../middleware/authMiddleware.js'
 
const router = express.Router()
 
// Helper: strip author info if anonymous
const sanitize = (post, requestingUserId) => {
  const obj = post.toObject ? post.toObject() : { ...post }
  const isOwn = String(obj.author?._id || obj.author) === String(requestingUserId)
 
  if (obj.isAnonymous && !isOwn) {
    obj.author = { username: 'Anonymous', _id: null }
  }
  // Never expose who upvoted
  delete obj.upvotedBy
  return obj
}
 
// GET /api/posts — list all posts (newest first)
router.get('/', async (req, res) => {
  try {
    const { category, sort = 'new' } = req.query
    const filter = category ? { category } : {}
    const sortField = sort === 'top' ? { upvotes: -1 } : { createdAt: -1 }
 
    const posts = await Post.find(filter)
      .sort(sortField)
      .limit(50)
      .populate('author', 'username')
 
    const userId = req.headers.authorization
      ? (await import('jsonwebtoken')).default.decode(
          req.headers.authorization.split(' ')[1]
        )?.id
      : null
 
    res.json({ posts: posts.map(p => sanitize(p, userId)) })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})
 
// GET /api/posts/:id — single post
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'username')
    if (!post) return res.status(404).json({ message: 'Post not found.' })
 
    const userId = req.headers.authorization
      ? (await import('jsonwebtoken')).default.decode(
          req.headers.authorization.split(' ')[1]
        )?.id
      : null
 
    res.json({ post: sanitize(post, userId) })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})
 
// POST /api/posts — create post (auth required)
router.post('/', protect, async (req, res) => {
  try {
    const { title, body, category, isAnonymous } = req.body
 
    if (!title?.trim() || !body?.trim()) {
      return res.status(400).json({ message: 'Title and body are required.' })
    }
 
    const post = await Post.create({
      author: req.user._id,
      title: title.trim(),
      body: body.trim(),
      category: category || 'general',
      isAnonymous: Boolean(isAnonymous)
    })
 
    await post.populate('author', 'username')
    res.status(201).json({ post: sanitize(post, req.user._id) })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})
 
// POST /api/posts/:id/upvote — toggle upvote (auth required)
router.post('/:id/upvote', protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
    if (!post) return res.status(404).json({ message: 'Post not found.' })
 
    const alreadyVoted = post.upvotedBy.includes(req.user._id)
 
    if (alreadyVoted) {
      // Remove upvote
      post.upvotedBy.pull(req.user._id)
      post.upvotes = Math.max(0, post.upvotes - 1)
    } else {
      // Add upvote
      post.upvotedBy.push(req.user._id)
      post.upvotes += 1
    }
 
    await post.save()
    res.json({ upvotes: post.upvotes, voted: !alreadyVoted })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})
 
// DELETE /api/posts/:id — delete own post
router.delete('/:id', protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
    if (!post) return res.status(404).json({ message: 'Post not found.' })
    if (String(post.author) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Not authorised.' })
    }
    await post.deleteOne()
    res.json({ message: 'Post deleted.' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})
 
export default router
