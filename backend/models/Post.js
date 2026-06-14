import mongoose from 'mongoose'
 
const postSchema = new mongoose.Schema({
  // The actual user who wrote the post (always stored for moderation)
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // If true, author info is hidden from other users in responses
  isAnonymous: {
    type: Boolean,
    default: false
  },
  // Category / tag for the post
  category: {
    type: String,
    enum: ['anxiety', 'depression', 'grief', 'relationships', 'stress', 'general', 'crisis'],
    default: 'general'
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  body: {
    type: String,
    required: true,
    trim: true,
    maxlength: 5000
  },
  // Upvote count (support reactions)
  upvotes: {
    type: Number,
    default: 0
  },
  // Array of user IDs who upvoted (to prevent double voting)
  upvotedBy: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  commentCount: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
})
 
// Update updatedAt on save
postSchema.pre('save', function () {
  this.updatedAt = Date.now()
})
export default mongoose.model('Post', postSchema)
