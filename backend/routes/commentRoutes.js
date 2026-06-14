import express from 'express'
import Comment from '../models/Comment.js'
import Post from '../models/Post.js'
import protect from '../middleware/authMiddleware.js'
 
const router = express.Router()
 
const sanitize = (comment, requestingUserId) => {
  const obj = comment.toObject ? comment.toObject() : { ...comment }
  const isOwn = String(obj.author?._id || obj.author) === String(requestingUserId)
  if (obj.isAnonymous && !isOwn) {
    obj.author = { username: 'Anonymous', _id: null }
  }
  delete obj.upvotedBy
  return obj
}
 
// GET /api/comments/:postId — all comments for a post
router.get('/:postId', async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .sort({ createdAt: 1 })
      .populate('author', 'username')
 
    const userId = req.headers.authorization
      ? (await import('jsonwebtoken')).default.decode(
          req.headers.authorization.split(' ')[1]
        )?.id
      : null
 
    res.json({ comments: comments.map(c => sanitize(c, userId)) })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})
 
// POST /api/comments/:postId — add a comment
router.post('/:postId', protect, async (req, res) => {
  try {
    const { body, isAnonymous } = req.body
    if (!body?.trim()) return res.status(400).json({ message: 'Comment body is required.' })
 
    const post = await Post.findById(req.params.postId)
    if (!post) return res.status(404).json({ message: 'Post not found.' })
 
    const comment = await Comment.create({
      post: req.params.postId,
      author: req.user._id,
      body: body.trim(),
      isAnonymous: Boolean(isAnonymous)
    })
 
    // Increment post comment count
    post.commentCount += 1
    await post.save()
 
    await comment.populate('author', 'username')
    res.status(201).json({ comment: sanitize(comment, req.user._id) })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})
 
// POST /api/comments/:id/upvote
router.post('/:id/upvote', protect, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id)
    if (!comment) return res.status(404).json({ message: 'Comment not found.' })
 
    const alreadyVoted = comment.upvotedBy.includes(req.user._id)
    if (alreadyVoted) {
      comment.upvotedBy.pull(req.user._id)
      comment.upvotes = Math.max(0, comment.upvotes - 1)
    } else {
      comment.upvotedBy.push(req.user._id)
      comment.upvotes += 1
    }
 
    await comment.save()
    res.json({ upvotes: comment.upvotes, voted: !alreadyVoted })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})
 
// DELETE /api/comments/:id
router.delete('/:id', protect, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id)
    if (!comment) return res.status(404).json({ message: 'Comment not found.' })
    if (String(comment.author) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Not authorised.' })
    }
 
    // Decrement post comment count
    await Post.findByIdAndUpdate(comment.post, { $inc: { commentCount: -1 } })
    await comment.deleteOne()
    res.json({ message: 'Comment deleted.' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})
 
export default router

